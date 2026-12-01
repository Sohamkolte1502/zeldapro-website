import * as THREE from 'three'

/**
 * Logo piece polygons traced from a low-resolution PNG — coordinates are approximate.
 * Source space: x,y in 0–100 with y pointing DOWN (108×104 px symbol, aspect 1.038:1).
 */

export const GEOMETRY_K = 0.06
export const GEOMETRY_Y_ASPECT = 0.963

export type PieceId =
  | 'RED_MAIN'
  | 'RED_BLADE'
  | 'BLUE_MAIN'
  | 'BLUE_SHARD'

export type LogoPiece = {
  id: PieceId
  color: string
  /** Points in 0–100 logo space (y down). */
  points: ReadonlyArray<readonly [number, number]>
}

export const RED_MAIN: LogoPiece = {
  id: 'RED_MAIN',
  color: '#C8202F',
  points: [
    [87.3, 7.9],
    [14.8, 9.5],
    [0.6, 28.0],
    [13.9, 44.2],
    [30.8, 25.4],
    [51.9, 26.0],
    [3.5, 76.4],
  ],
}

export const RED_BLADE: LogoPiece = {
  id: 'RED_BLADE',
  color: '#C8202F',
  points: [
    [98.3, 8.1],
    [40.3, 54.7],
    [48.3, 58.3],
    [53.2, 56.2],
  ],
}

export const BLUE_MAIN: LogoPiece = {
  id: 'BLUE_MAIN',
  color: '#1F55A8',
  points: [
    [2.4, 91.1],
    [74.8, 95.2],
    [94.4, 70.6],
    [30.4, 79.7],
    [47.1, 61.2],
    [34.8, 57.6],
    [9.3, 77.0],
  ],
}

export const BLUE_SHARD: LogoPiece = {
  id: 'BLUE_SHARD',
  color: '#1F55A8',
  points: [
    [83.9, 30.6],
    [51.0, 61.8],
    [52.4, 68.9],
    [71.2, 68.0],
    [77.5, 54.6],
    [77.4, 45.4],
    [83.2, 39.7],
  ],
}

export const ALL_PIECES: readonly LogoPiece[] = [
  RED_MAIN,
  RED_BLADE,
  BLUE_MAIN,
  BLUE_SHARD,
]

export const PLATE_DEPTH = 0.14
export const PLATE_BEVEL_SIZE = 0.02
export const PLATE_BEVEL_THICKNESS = 0.02
export const PLATE_BEVEL_SEGMENTS = 3

export const SPACING_A = PLATE_DEPTH
export const SPACING_B = 0.9

const EXTRUDE_SETTINGS: THREE.ExtrudeGeometryOptions = {
  depth: PLATE_DEPTH,
  bevelEnabled: true,
  bevelSize: PLATE_BEVEL_SIZE,
  bevelThickness: PLATE_BEVEL_THICKNESS,
  bevelSegments: PLATE_BEVEL_SEGMENTS,
  curveSegments: 1,
}

/** Convert logo coordinates to XY in the extrusion plane (y up). */
export function logoPointToXY(x: number, y: number): THREE.Vector2 {
  const x3 = (x - 50) * GEOMETRY_K
  const y3 = -(y - 50) * GEOMETRY_K * GEOMETRY_Y_ASPECT
  return new THREE.Vector2(x3, y3)
}

function signedArea2D(pts: THREE.Vector2[]): number {
  let sum = 0
  const n = pts.length
  for (let i = 0; i < n; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % n]
    sum += a.x * b.y - b.x * a.y
  }
  return sum * 0.5
}

function ensureCounterClockwise(pts: THREE.Vector2[]): THREE.Vector2[] {
  if (signedArea2D(pts) < 0) {
    return [...pts].reverse()
  }
  return pts
}

const GRADIENT_KEYS: [number, number][] = [
  [0, 0.55],
  [0.35, 1.25],
  [0.7, 0.8],
  [1, 1.1],
]

function brightnessAt(t: number): number {
  const u = Math.max(0, Math.min(1, t))
  for (let i = 1; i < GRADIENT_KEYS.length; i++) {
    const [t0, b0] = GRADIENT_KEYS[i - 1]
    const [t1, b1] = GRADIENT_KEYS[i]
    if (u <= t1) {
      const f = t1 > t0 ? (u - t0) / (t1 - t0) : 0
      const smooth = f * f * (3 - 2 * f)
      return b0 + (b1 - b0) * smooth
    }
  }
  return GRADIENT_KEYS[GRADIENT_KEYS.length - 1][1]
}

function axisEndpoints(
  id: PieceId,
  piece: LogoPiece,
): { start: THREE.Vector2; end: THREE.Vector2 } {
  if (id === 'RED_MAIN' || id === 'RED_BLADE') {
    return {
      start: logoPointToXY(87.3, 7.9),
      end: logoPointToXY(3.5, 76.4),
    }
  }
  if (id === 'BLUE_MAIN') {
    return {
      start: logoPointToXY(2.4, 91.1),
      end: logoPointToXY(74.8, 95.2),
    }
  }
  const a = piece.points[0]
  const b = piece.points[piece.points.length - 1]
  return {
    start: logoPointToXY(a[0], a[1]),
    end: logoPointToXY(b[0], b[1]),
  }
}

function projectT(
  x: number,
  y: number,
  start: THREE.Vector2,
  end: THREE.Vector2,
): number {
  const dx = end.x - start.x
  const dy = end.y - start.y
  const lenSq = dx * dx + dy * dy
  if (lenSq < 1e-10) return 0
  const t = ((x - start.x) * dx + (y - start.y) * dy) / lenSq
  return Math.max(0, Math.min(1, t))
}

function applyMetalVertexColors(
  geometry: THREE.ExtrudeGeometry,
  piece: LogoPiece,
): void {
  const base = new THREE.Color(piece.color)
  const { start, end } = axisEndpoints(piece.id, piece)
  const pos = geometry.attributes.position
  const colors = new Float32Array(pos.count * 3)

  const tmp = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const t = projectT(x, y, start, end)
    const mult = brightnessAt(t)
    tmp.copy(base).multiplyScalar(mult)
    tmp.r = Math.min(1, tmp.r)
    tmp.g = Math.min(1, tmp.g)
    tmp.b = Math.min(1, tmp.b)
    colors[i * 3] = tmp.r
    colors[i * 3 + 1] = tmp.g
    colors[i * 3 + 2] = tmp.b
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
}

export function buildExtrudeGeometry(piece: LogoPiece): THREE.ExtrudeGeometry {
  let pts = piece.points.map(([x, y]) => logoPointToXY(x, y))
  pts = ensureCounterClockwise(pts)

  const shape = new THREE.Shape()
  pts.forEach((p, i) => {
    if (i === 0) shape.moveTo(p.x, p.y)
    else shape.lineTo(p.x, p.y)
  })
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, EXTRUDE_SETTINGS)
  geo.computeVertexNormals()
  applyMetalVertexColors(geo, piece)
  return geo
}

/** Prebuilt extrude geometries — single source for all plates of each piece. */
export const PIECE_GEOMETRIES: Record<PieceId, THREE.ExtrudeGeometry> = {
  RED_MAIN: buildExtrudeGeometry(RED_MAIN),
  RED_BLADE: buildExtrudeGeometry(RED_BLADE),
  BLUE_MAIN: buildExtrudeGeometry(BLUE_MAIN),
  BLUE_SHARD: buildExtrudeGeometry(BLUE_SHARD),
}

export function piecePlateCount(id: PieceId, reducedQuality: boolean): number {
  if (id === 'RED_BLADE' || id === 'BLUE_SHARD') return 2
  return reducedQuality ? 3 : 4
}

/** Column anchor vertices (logo space) for main slabs. */
export const COLUMN_ANCHORS: Record<'RED_MAIN' | 'BLUE_MAIN', [number, number][]> = {
  RED_MAIN: [
    [87.3, 7.9],
    [0.6, 28.0],
    [3.5, 76.4],
  ],
  BLUE_MAIN: [
    [94.4, 70.6],
    [2.4, 91.1],
    [47.1, 61.2],
  ],
}

export function diagonalSlideVector(piece: LogoPiece): THREE.Vector3 {
  const a = piece.points[0]
  const b = piece.points[piece.points.length - 1]
  const va = logoPointToXY(a[0], a[1])
  const vb = logoPointToXY(b[0], b[1])
  const dir = new THREE.Vector3(vb.x - va.x, vb.y - va.y, 0)
  if (dir.lengthSq() < 1e-8) dir.set(1, 1, 0)
  return dir.normalize()
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}