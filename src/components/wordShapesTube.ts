import * as THREE from 'three'

export const WS_STRANDS = 16
export const WS_POINTS = 300
export const WS_MORPH_MS = 600
export const WS_IDLE_MS = 5000
export const WS_BREATH_MS = 15000
export const WS_MAX_RADIUS = 0.12

const TAU = Math.PI * 2

export type TubeShapeGeom = {
  centers: THREE.Vector3[]
  frames: {
    tangents: THREE.Vector3[]
    normals: THREE.Vector3[]
    binormals: THREE.Vector3[]
  }
  closed: boolean
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

export function breathRadius(timeMs: number, reduced: boolean) {
  if (reduced) return WS_MAX_RADIUS * 0.85
  const s = Math.sin((TAU * timeMs) / WS_BREATH_MS)
  return WS_MAX_RADIUS * smoothstep(-0.3, 1, s)
}

function normalizeCenters(centers: THREE.Vector3[]) {
  const min = new THREE.Vector3(Infinity, Infinity, Infinity)
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity)
  for (const v of centers) {
    min.min(v)
    max.max(v)
  }
  const center = min.clone().add(max).multiplyScalar(0.5)
  const span = max.clone().sub(min)
  const scale = 1 / Math.max(span.x, span.y, span.z, 1e-6)
  for (const v of centers) {
    v.sub(center).multiplyScalar(scale)
  }
}

function sampleCurve(
  fn: (t: number) => THREE.Vector3,
  tMin: number,
  tMax: number,
  closed: boolean,
): TubeShapeGeom {
  const centers: THREE.Vector3[] = []
  for (let i = 0; i < WS_POINTS; i++) {
    const u = i / (WS_POINTS - 1)
    const t = tMin + u * (tMax - tMin)
    centers.push(fn(t))
  }
  normalizeCenters(centers)
  const curve = new THREE.CatmullRomCurve3(centers, closed)
  const frames = curve.computeFrenetFrames(WS_POINTS - 1, closed)
  return { centers, frames, closed }
}

function trefoil(t: number) {
  return new THREE.Vector3(
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  )
}

function coil(t: number) {
  return new THREE.Vector3(
    0.5 * t - 1.2 * Math.sin(t) - 1.5 * Math.PI,
    -1.2 * Math.cos(t),
    0.6 * Math.sin(t),
  )
}

function figureEight(t: number) {
  return new THREE.Vector3(
    (2 + Math.cos(2 * t)) * Math.cos(3 * t),
    (2 + Math.cos(2 * t)) * Math.sin(3 * t),
    Math.sin(4 * t),
  )
}

export const TUBE_SHAPES: TubeShapeGeom[] = [
  sampleCurve(trefoil, 0, TAU, true),
  sampleCurve(coil, 0, 6 * Math.PI, false),
  sampleCurve(figureEight, 0, TAU, true),
]

/** Strand-major: index (k * WS_POINTS + i) * 3 + axis */
export function computeStrandPositions(
  geom: TubeShapeGeom,
  radius: number,
  rotY: number,
  out?: Float32Array,
): Float32Array {
  const buf = out && out.length === WS_STRANDS * WS_POINTS * 3 ? out : new Float32Array(WS_STRANDS * WS_POINTS * 3)
  const cos = Math.cos(rotY)
  const sin = Math.sin(rotY)

  for (let i = 0; i < WS_POINTS; i++) {
    const c = geom.centers[i]
    const n = geom.frames.normals[i]
    const b = geom.frames.binormals[i]
    for (let k = 0; k < WS_STRANDS; k++) {
      const a = (TAU * k) / WS_STRANDS
      const ox = Math.cos(a) * n.x + Math.sin(a) * b.x
      const oy = Math.cos(a) * n.y + Math.sin(a) * b.y
      const oz = Math.cos(a) * n.z + Math.sin(a) * b.z
      let x = c.x + radius * ox
      let y = c.y + radius * oy
      let z = c.z + radius * oz
      const rx = x * cos - z * sin
      const rz = x * sin + z * cos
      const idx = (k * WS_POINTS + i) * 3
      buf[idx] = rx
      buf[idx + 1] = y
      buf[idx + 2] = rz
    }
  }
  return buf
}

export function lerpPositions(
  a: Float32Array,
  b: Float32Array,
  t: number,
  out: Float32Array,
) {
  const n = a.length
  for (let i = 0; i < n; i++) {
    out[i] = a[i] + (b[i] - a[i]) * t
  }
}

export function lerpRgb(
  from: [number, number, number],
  to: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
  ]
}

export function projectPoint(
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
): [number, number] {
  const focal = 3.8
  const p = focal / (focal + z)
  const scale = Math.min(width, height) * 0.44
  return [width / 2 + x * scale * p, height / 2 - y * scale * p]
}