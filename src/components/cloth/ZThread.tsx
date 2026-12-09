import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'
import {
  ALL_PIECES,
  logoPointToXY,
  smoothstep,
  type LogoPiece,
  type PieceId,
} from '../../prototype/zGeometry'
import {
  CAM_EASE_DURATION,
  CAM_GOAL,
  CAM_START,
  computeLogoLayout,
} from './clothCamera'
import { pointerBump, type PointerStore } from './clothMath'
import { cutLogoT, scrollState } from './scrollState'

const DEG = Math.PI / 180

type ZThreadProps = {
  pointerRef: RefObject<PointerStore>
  onComplete: () => void
}

const ANIM_START = 0.8
const STITCH_DURATION = 5
const FILL_FADE = 0.6
const DASH_LEN = 0.22
const GAP = 0.1
const STITCH_PERIOD = DASH_LEN + GAP
const EDGE_MARGIN = 0.15
const THREAD_INSET = 0.1
const FILL_Z = 0.12
const DASH_Z = 0.14
const SHADOW_Z = 0.1
const PIECE_ORDER: PieceId[] = [
  'RED_MAIN',
  'RED_BLADE',
  'BLUE_MAIN',
  'BLUE_SHARD',
]

/** Per-piece spread along cut normal / tangent so four pattern pieces read separately. */
const PIECE_CUT_BIAS: Record<PieceId, { n: number; tan: number }> = {
  RED_MAIN: { n: -0.09, tan: -0.05 },
  RED_BLADE: { n: 0.11, tan: 0.04 },
  BLUE_MAIN: { n: -0.1, tan: 0.05 },
  BLUE_SHARD: { n: 0.12, tan: -0.04 },
}

const FILL_RED = '#B51224'
const FILL_BLUE = '#123D80'
const THREAD_RED = '#F2B6BD'
const THREAD_BLUE = '#A8C1EB'

function createFillMaterial(hex: string): THREE.MeshBasicMaterial {
  const mat = new THREE.MeshBasicMaterial({
    color: hex,
    transparent: true,
    opacity: 0,
    depthWrite: true,
    toneMapped: false,
  })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      'void main() {',
      `varying vec2 vFillXY;
void main() {`,
    )
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vFillXY = position.xy;`,
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      'void main() {',
      `varying vec2 vFillXY;
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
void main() {`,
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      vec2 uv = vFillXY;
      float w1 = sin(uv.x * 260.0) * sin(uv.y * 150.0);
      float w2 = step(0.5, fract(uv.x * 130.0)) * step(0.5, fract(uv.y * 75.0));
      float weave = mix(w1, w2, 0.55);
      float n = hash(floor(uv * vec2(260.0, 150.0))) * 0.04;
      weave = weave * 0.12 + n * 2.0;
      float weave01 = clamp(weave * 0.15 + 0.5, 0.0, 1.0);
      diffuseColor.rgb *= mix(0.95, 1.0, weave01);`,
    )
  }
  return mat
}

type Vec2 = { x: number; y: number }

type DashData = {
  x: number
  y: number
  angle: number
  color: 'red' | 'blue'
  pieceId: PieceId
}

function logoBounds(): { width: number; height: number; cx: number; cy: number } {
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const piece of ALL_PIECES) {
    for (const [lx, ly] of piece.points) {
      const v = logoPointToXY(lx, ly)
      minX = Math.min(minX, v.x)
      maxX = Math.max(maxX, v.x)
      minY = Math.min(minY, v.y)
      maxY = Math.max(maxY, v.y)
    }
  }
  return {
    width: maxX - minX,
    height: maxY - minY,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
  }
}

function signedArea2D(pts: Vec2[]): number {
  let sum = 0
  const n = pts.length
  for (let i = 0; i < n; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % n]
    sum += a.x * b.y - b.x * a.y
  }
  return sum * 0.5
}

function ensureCounterClockwise(pts: Vec2[]): Vec2[] {
  if (signedArea2D(pts) < 0) return [...pts].reverse()
  return pts
}

function pointInPolygon(x: number, y: number, poly: Vec2[]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x
    const yi = poly[i].y
    const xj = poly[j].x
    const yj = poly[j].y
    const hit = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi
    if (hit) inside = !inside
  }
  return inside
}

function pieceToWorld(
  piece: LogoPiece,
  scale: number,
  offsetX: number,
  offsetY: number,
): Vec2[] {
  return piece.points.map(([lx, ly]) => {
    const v = logoPointToXY(lx, ly)
    return { x: v.x * scale + offsetX, y: v.y * scale + offsetY }
  })
}

function walkEdgeDashes(
  pieces: readonly LogoPiece[],
  scale: number,
  offsetX: number,
  offsetY: number,
): DashData[] {
  const worldPolys: { piece: LogoPiece; poly: Vec2[] }[] = pieces.map((piece) => ({
    piece,
    poly: ensureCounterClockwise(pieceToWorld(piece, scale, offsetX, offsetY)),
  }))

  const halfLen = DASH_LEN * 0.5
  const out: DashData[] = []
  for (let pi = 0; pi < worldPolys.length; pi++) {
    const { piece, poly } = worldPolys[pi]
    const color: 'red' | 'blue' =
      piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE' ? 'red' : 'blue'
    const n = poly.length
    for (let i = 0; i < n; i++) {
      const a = poly[i]
      const b = poly[(i + 1) % n]
      const dx = b.x - a.x
      const dy = b.y - a.y
      const len = Math.hypot(dx, dy)
      if (len < EDGE_MARGIN * 2 + DASH_LEN * 0.5) continue
      const ux = dx / len
      const uy = dy / len
      const nx = -uy
      const ny = ux
      const spanStart = EDGE_MARGIN + DASH_LEN * 0.5
      const spanEnd = len - EDGE_MARGIN - DASH_LEN * 0.5
      const angle = Math.atan2(dy, dx)
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      let dist = spanStart
      while (dist <= spanEnd) {
        const ex = a.x + ux * dist
        const ey = a.y + uy * dist
        const cx = ex + nx * THREAD_INSET
        const cy = ey + ny * THREAD_INSET
        const x0 = cx - cos * halfLen
        const y0 = cy - sin * halfLen
        const x1 = cx + cos * halfLen
        const y1 = cy + sin * halfLen
        const ownOk =
          pointInPolygon(cx, cy, poly) &&
          pointInPolygon(x0, y0, poly) &&
          pointInPolygon(x1, y1, poly)
        if (!ownOk) {
          dist += STITCH_PERIOD
          continue
        }
        let underOther = false
        for (let oj = pi + 1; oj < worldPolys.length; oj++) {
          if (pointInPolygon(cx, cy, worldPolys[oj].poly)) {
            underOther = true
            break
          }
        }
        if (!underOther) {
          out.push({ x: cx, y: cy, angle, color, pieceId: piece.id })
        }
        dist += STITCH_PERIOD
      }
    }
  }
  return out
}

function useLogoLayout(camForLayout: THREE.Vector3) {
  const { camera, size } = useThree()
  return useMemo(() => {
    const bounds = logoBounds()
    const persp = camera as THREE.PerspectiveCamera
    return computeLogoLayout(
      camForLayout,
      persp.fov,
      size.width,
      size.height,
      bounds,
    )
  }, [camForLayout.x, camForLayout.y, camForLayout.z, camera, size.height, size.width])
}

function useLayoutExtents() {
  const { camera, size } = useThree()
  return useMemo(() => {
    const bounds = logoBounds()
    const persp = camera as THREE.PerspectiveCamera
    return {
      start: computeLogoLayout(CAM_START, persp.fov, size.width, size.height, bounds),
      goal: computeLogoLayout(CAM_GOAL, persp.fov, size.width, size.height, bounds),
    }
  }, [camera, size.height, size.width])
}

export function ZThread({ pointerRef, onComplete }: ZThreadProps) {
  const [layoutCam, setLayoutCam] = useState(() => CAM_START.clone())
  const layoutExtents = useLayoutExtents()
  const camEaseProgress = useRef(0)
  const goalLayoutActive = useRef(false)
  const layout = useLogoLayout(layoutCam)
  const completedRef = useRef(false)
  const tempMat = useMemo(() => new THREE.Matrix4(), [])
  const tempPos = useMemo(() => new THREE.Vector3(), [])
  const tempQuat = useMemo(() => new THREE.Quaternion(), [])
  const tempScale = useMemo(() => new THREE.Vector3(1, 1, 1), [])
  const tempEuler = useMemo(() => new THREE.Euler(), [])
  const lastVisible = useRef(0)
  const fillStartRef = useRef<Partial<Record<PieceId, number>>>({})
  const logoGroupRef = useRef<THREE.Group>(null)
  const pieceGroupRefs = useRef<Partial<Record<PieceId, THREE.Group>>>({})
  const chalkLineRef = useRef<THREE.Line>(null)
  const needleGroupRef = useRef<THREE.Group>(null)
  const needleShadowRef = useRef<THREE.Group>(null)
  const tailLineRef = useRef<THREE.Line>(null)
  const exitNeedleAt = useRef<number | null>(null)
  const [showNeedle, setShowNeedle] = useState(true)
  const tailPositions = useMemo(() => new Float32Array(12 * 3), [])
  const tailVec3 = useMemo(() => new THREE.Vector3(), [])
  const eyeVec = useMemo(() => new THREE.Vector3(), [])
  const endVec = useMemo(() => new THREE.Vector3(), [])

  const orderedPieces = useMemo(
    () =>
      PIECE_ORDER.map((id) => ALL_PIECES.find((p) => p.id === id)!).filter(Boolean),
    [],
  )

  const dashes = useMemo(
    () =>
      walkEdgeDashes(
        orderedPieces,
        layout.scale,
        layout.offsetX,
        layout.offsetY,
      ),
    [orderedPieces, layout.offsetX, layout.offsetY, layout.scale],
  )

  const pieceLastDash = useMemo(() => {
    const last = new Map<PieceId, number>()
    dashes.forEach((d, i) => last.set(d.pieceId, i))
    return last
  }, [dashes])

  const slotsByPiece = useMemo(() => {
    const record: Partial<Record<PieceId, { dash: DashData; global: number }[]>> = {}
    for (const id of PIECE_ORDER) record[id] = []
    dashes.forEach((d, i) => {
      record[d.pieceId]?.push({ dash: d, global: i })
    })
    return record
  }, [dashes])

  const { redGeo, blueGeo, redMat, blueMat } = useMemo(() => {
    const box = new THREE.BoxGeometry(0.22, 0.035, 0.02)
    const redC = new THREE.Color(THREAD_RED)
    const blueC = new THREE.Color(THREAD_BLUE)
    const redMat = new THREE.MeshStandardMaterial({
      color: THREAD_RED,
      emissive: redC,
      emissiveIntensity: 0.15,
      roughness: 0.55,
      toneMapped: false,
      transparent: true,
      opacity: 1,
    })
    const blueMat = new THREE.MeshStandardMaterial({
      color: THREAD_BLUE,
      emissive: blueC,
      emissiveIntensity: 0.15,
      roughness: 0.55,
      toneMapped: false,
      transparent: true,
      opacity: 1,
    })
    return {
      redGeo: box,
      blueGeo: box.clone(),
      redMat,
      blueMat,
    }
  }, [])

  const shadowMaterials = useMemo(() => {
    const record: Partial<Record<PieceId, THREE.MeshBasicMaterial>> = {}
    for (const piece of orderedPieces) {
      record[piece.id] = new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    }
    return record
  }, [orderedPieces])

  const fillGeometries = useMemo(() => {
    const record: Partial<Record<PieceId, THREE.ShapeGeometry>> = {}
    for (const piece of orderedPieces) {
      const shape = new THREE.Shape()
      piece.points.forEach(([lx, ly], i) => {
        const v = logoPointToXY(lx, ly)
        const x = v.x * layout.scale + layout.offsetX
        const y = v.y * layout.scale + layout.offsetY
        if (i === 0) shape.moveTo(x, y)
        else shape.lineTo(x, y)
      })
      shape.closePath()
      record[piece.id] = new THREE.ShapeGeometry(shape)
    }
    return record
  }, [orderedPieces, layout.offsetX, layout.offsetY, layout.scale])

  const cutAxis = useMemo(() => {
    const tr = logoPointToXY(98.3, 8.1)
    const bl = logoPointToXY(40.3, 54.7)
    const ax = tr.x * layout.scale + layout.offsetX
    const ay = tr.y * layout.scale + layout.offsetY
    const bx = bl.x * layout.scale + layout.offsetX
    const by = bl.y * layout.scale + layout.offsetY
    const dx = bx - ax
    const dy = by - ay
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len
    const ny = dx / len
    return { ax, ay, bx, by, nx, ny, len }
  }, [layout.offsetX, layout.offsetY, layout.scale])

  const { chalkGeo, chalkMat, outlineGeos, outlineMat } = useMemo(() => {
    const segments = 48
    const pos = new Float32Array(segments * 3)
    for (let i = 0; i < segments; i++) {
      const t = i / (segments - 1)
      pos[i * 3] = cutAxis.ax + (cutAxis.bx - cutAxis.ax) * t
      pos[i * 3 + 1] = cutAxis.ay + (cutAxis.by - cutAxis.ay) * t
      pos[i * 3 + 2] = 0.168
    }
    const chalkGeo = new THREE.BufferGeometry()
    chalkGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    chalkGeo.computeBoundingSphere()
    const chalkMat = new THREE.LineBasicMaterial({
      color: '#5c564c',
      transparent: true,
      opacity: 0,
      toneMapped: false,
    })
    const outlineMat = new THREE.LineBasicMaterial({
      color: '#2a2d33',
      transparent: true,
      opacity: 0,
      toneMapped: false,
    })
    const outlineGeos: Partial<Record<PieceId, THREE.BufferGeometry>> = {}
    for (const piece of orderedPieces) {
      const pts = pieceToWorld(piece, layout.scale, layout.offsetX, layout.offsetY)
      const verts = new Float32Array(pts.length * 3)
      pts.forEach((p, i) => {
        verts[i * 3] = p.x
        verts[i * 3 + 1] = p.y
        verts[i * 3 + 2] = 0.155
      })
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(verts, 3))
      outlineGeos[piece.id] = g
    }
    return { chalkGeo, chalkMat, outlineGeos, outlineMat }
  }, [cutAxis, layout.offsetX, layout.offsetY, layout.scale, orderedPieces])

  const fillMaterials = useMemo(() => {
    const record: Partial<Record<PieceId, THREE.MeshBasicMaterial>> = {}
    for (const piece of orderedPieces) {
      record[piece.id] = createFillMaterial(
        piece.id.startsWith('RED') ? FILL_RED : FILL_BLUE,
      )
    }
    return record
  }, [orderedPieces])

  const pieceDashRefs = useRef<Partial<Record<PieceId, THREE.InstancedMesh>>>({})
  const fillRefs = useRef<Partial<Record<PieceId, THREE.Mesh>>>({})
  const shadowRefs = useRef<Partial<Record<PieceId, THREE.Mesh>>>({})

  useEffect(() => {
    return () => {
      redGeo.dispose()
      blueGeo.dispose()
      redMat.dispose()
      blueMat.dispose()
      Object.values(fillGeometries).forEach((g) => g?.dispose())
      Object.values(fillMaterials).forEach((m) => m?.dispose())
      Object.values(shadowMaterials).forEach((m) => m?.dispose())
      chalkGeo.dispose()
      chalkMat.dispose()
      outlineMat.dispose()
      Object.values(outlineGeos).forEach((g) => g?.dispose())
    }
  }, [
    redGeo,
    blueGeo,
    redMat,
    blueMat,
    fillGeometries,
    fillMaterials,
    shadowMaterials,
    chalkGeo,
    chalkMat,
    outlineGeos,
    outlineMat,
  ])

  const {
    needleGeo,
    needleMat,
    eyeGeo,
    needleShadowGeo,
    needleShadowMat,
    tailGeo,
    tailMatRed,
  } = useMemo(() => {
    const needleGeo = new THREE.CylinderGeometry(0.022, 0.004, 1.1, 8)
    const emissive = new THREE.Color('#9aa0a8')
    const needleMat = new THREE.MeshStandardMaterial({
      color: '#d5d9df',
      metalness: 0.2,
      roughness: 0.35,
      emissive,
      emissiveIntensity: 0.5,
      toneMapped: false,
    })
    const eyeGeo = new THREE.TorusGeometry(0.02, 0.005, 8, 12)
    const needleShadowGeo = new THREE.CylinderGeometry(0.022, 0.004, 1.1, 8)
    needleShadowGeo.scale(1, 1, 0.06)
    const needleShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      toneMapped: false,
    })
    const tailGeo = new THREE.BufferGeometry()
    tailGeo.setAttribute('position', new THREE.BufferAttribute(tailPositions, 3))
    const tailMatRed = new THREE.LineBasicMaterial({
      color: THREAD_RED,
      toneMapped: false,
    })
    return {
      needleGeo,
      needleMat,
      eyeGeo,
      needleShadowGeo,
      needleShadowMat,
      tailGeo,
      tailMatRed,
    }
  }, [tailPositions])

  useEffect(() => {
    return () => {
      needleGeo.dispose()
      needleMat.dispose()
      eyeGeo.dispose()
      needleShadowGeo.dispose()
      needleShadowMat.dispose()
      tailGeo.dispose()
      tailMatRed.dispose()
    }
  }, [needleGeo, needleMat, eyeGeo, needleShadowGeo, needleShadowMat, tailGeo, tailMatRed])

  const writeInstance = (
    mesh: THREE.InstancedMesh,
    slot: number,
    dash: DashData,
    ptr: PointerStore,
  ) => {
    const z = DASH_Z + pointerBump(dash.x, dash.y, ptr.x, ptr.y, ptr.strength)
    tempPos.set(dash.x, dash.y, z)
    tempEuler.set(0, 0, dash.angle)
    tempQuat.setFromEuler(tempEuler)
    tempMat.compose(tempPos, tempQuat, tempScale)
    mesh.setMatrixAt(slot, tempMat)
  }

  const syncMeshes = (visible: number, ptr: PointerStore, bumping: boolean) => {
    const needsRefresh = bumping || visible !== lastVisible.current
    for (const piece of orderedPieces) {
      const mesh = pieceDashRefs.current[piece.id]
      const slots = slotsByPiece[piece.id] ?? []
      if (!mesh) continue
      let c = 0
      for (const slot of slots) {
        if (slot.global >= visible) break
        writeInstance(mesh, c, slot.dash, ptr)
        c++
      }
      mesh.count = c
      if (needsRefresh) mesh.instanceMatrix.needsUpdate = true
    }
    lastVisible.current = visible
  }

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const cut = scrollState.cut
    const logoCut = cutLogoT(cut)
    const introDone = completedRef.current

    let stitchProgress = 0
    if (t >= ANIM_START) {
      stitchProgress = Math.min(1, (t - ANIM_START) / STITCH_DURATION)
    }
    let visible = Math.floor(stitchProgress * dashes.length)
    if (introDone) visible = dashes.length

    if (t >= ANIM_START + STITCH_DURATION && !completedRef.current) {
      completedRef.current = true
      onComplete()
    }

    if (introDone && !goalLayoutActive.current) {
      camEaseProgress.current = Math.min(
        1,
        camEaseProgress.current + delta / CAM_EASE_DURATION,
      )
      const ease =
        camEaseProgress.current *
        camEaseProgress.current *
        (3 - 2 * camEaseProgress.current)
      const { start, goal } = layoutExtents
      const logoGroupComp = logoGroupRef.current
      if (logoGroupComp) {
        logoGroupComp.position.set(
          (goal.offsetX - start.offsetX) * ease,
          (goal.offsetY - start.offsetY) * ease,
          0,
        )
        const s = THREE.MathUtils.lerp(1, goal.scale / start.scale, ease)
        logoGroupComp.scale.set(s, s, s)
      }
      if (ease >= 1) {
        goalLayoutActive.current = true
        setLayoutCam(CAM_GOAL.clone())
        if (logoGroupComp) {
          logoGroupComp.position.set(0, 0, 0)
          logoGroupComp.scale.set(1, 1, 1)
        }
      }
    }

    const fillFade = 1 - smoothstep(0.34, 0.62, logoCut)
    const threadHide = smoothstep(0.06, 0.16, logoCut)
    const dashFade = introDone ? fillFade * (1 - threadHide) : 1
    redMat.opacity = dashFade
    blueMat.opacity = dashFade

    const tx = cutAxis.bx - cutAxis.ax
    const ty = cutAxis.by - cutAxis.ay
    const tlen = Math.hypot(tx, ty) || 1
    const tangX = tx / tlen
    const tangY = ty / tlen

    const chalkReveal = smoothstep(0.02, 0.26, logoCut)
    const chalkHold = 1 - smoothstep(0.76, 0.96, logoCut)
    const sepSplit = smoothstep(0.28, 0.52, logoCut)
    const sepExit = smoothstep(0.56, 0.9, logoCut)
    const splitAmt = sepSplit * 0.46
    const exitAmt = sepExit * 2.15
    const rotBase = sepSplit * 1.8 * DEG
    const rotExit = sepExit * 3.2 * DEG

    for (const piece of orderedPieces) {
      const g = pieceGroupRefs.current[piece.id]
      if (!g) continue
      const isRed = piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE'
      const sign = isRed ? -1 : 1
      const nx = cutAxis.nx * sign
      const ny = cutAxis.ny * sign
      const bias = PIECE_CUT_BIAS[piece.id]
      const splitN = splitAmt + sepSplit * bias.n
      const tangBias = sepSplit * bias.tan
      const ulX = isRed ? -(Math.abs(tangX) * 0.42 + 0.32) : Math.abs(tangX) * 0.42 + 0.32
      const ulY = isRed ? Math.abs(tangY) * 0.36 + 0.36 : -(Math.abs(tangY) * 0.36 + 0.36)
      g.position.set(
        nx * splitN + tangX * tangBias + ulX * exitAmt,
        ny * splitN + tangY * tangBias + ulY * exitAmt,
        sign * exitAmt * 0.1,
      )
      g.rotation.z = sign * (rotBase + rotExit)
    }

    const chalkLine = chalkLineRef.current
    if (chalkLine) {
      const chalkOn = chalkReveal > 0.004 && logoCut < 0.995
      chalkLine.visible = chalkOn
      chalkMat.opacity = 0.94 * chalkReveal * chalkHold
      const total = chalkGeo.getAttribute('position').count
      chalkGeo.setDrawRange(0, Math.max(2, Math.floor(chalkReveal * total)))
    }

    const outlineIn = smoothstep(0.32, 0.46, logoCut)
    const outlineHold = 1 - smoothstep(0.58, 0.66, logoCut) * 0.15
    const outlineOut = 1 - smoothstep(0.72, 0.93, logoCut)
    const outlineWithFill = smoothstep(0.3, 0.45, 1 - fillFade)
    outlineMat.opacity = 0.64 * outlineIn * outlineHold * outlineOut * outlineWithFill

    const logoGroup = logoGroupRef.current
    if (logoGroup) {
      const holdAssembled = !introDone && cut < 0.002
      const cutPlaying = cut > 0.001 && cut < 0.5
      const finishing = cut >= 0.495 && logoCut < 0.999
      logoGroup.visible = holdAssembled || cutPlaying || finishing || (introDone && cut < 0.5 && logoCut < 0.999)
    }

    for (const piece of orderedPieces) {
      const mat = fillMaterials[piece.id]
      if (!mat) continue
      let fillAlpha = 0
      if (!introDone) {
        const last = pieceLastDash.get(piece.id) ?? -1
        if (visible > last && fillStartRef.current[piece.id] === undefined) {
          fillStartRef.current[piece.id] = t
        }
        const fillStart = fillStartRef.current[piece.id]
        if (fillStart !== undefined) {
          fillAlpha = smoothstep(fillStart, fillStart + FILL_FADE, t) * 0.92
        }
      } else {
        fillAlpha = 0.92 * fillFade
      }
      mat.opacity = fillAlpha
      const fillMesh = fillRefs.current[piece.id]
      if (fillMesh) fillMesh.visible = fillAlpha > 0.001

      const shadowMesh = shadowRefs.current[piece.id]
      const shadowMat = shadowMaterials[piece.id]
      if (shadowMesh && shadowMat) {
        shadowMesh.visible = fillAlpha > 0.001
        shadowMat.opacity = fillAlpha * 0.1
      }
    }

    const ptr = pointerRef.current ?? { x: 0, y: 0, strength: 0 }
    const bumping = ptr.strength > 0.01
    const introVisible = introDone ? dashes.length : visible
    if (bumping || introVisible !== lastVisible.current) {
      syncMeshes(introVisible, ptr, bumping)
    }

    const needleGroup = needleGroupRef.current
    const needleShadow = needleShadowRef.current
    const stitchActive =
      !introDone && t >= ANIM_START && visible > 0 && logoCut < 0.04 && cut < 0.02

    if (completedRef.current && exitNeedleAt.current === null) {
      exitNeedleAt.current = t
    }

    let needleScale = 1
    let needleLift = 0
    if (exitNeedleAt.current !== null) {
      const eu = Math.min(1, (t - exitNeedleAt.current) / 0.6)
      needleScale = 1 - eu
      needleLift = eu * 0.8
      if (eu >= 1 && showNeedle) setShowNeedle(false)
    }

    if (showNeedle && needleGroup && (stitchActive || exitNeedleAt.current !== null)) {
      const head = dashes[Math.min(Math.max(visible - 1, 0), dashes.length - 1)]
      const cycle =
        stitchProgress * dashes.length - Math.floor(stitchProgress * dashes.length)
      const pierce = 0.08 * (1 - cycle)
      const lift = cycle * 0.25
      const baseZ =
        DASH_Z +
        pointerBump(head.x, head.y, ptr.x, ptr.y, ptr.strength) +
        lift -
        pierce +
        needleLift
      needleGroup.position.set(head.x, head.y, baseZ)
      needleGroup.rotation.set(0.61, 0.35, head.angle + Math.PI / 2)
      needleGroup.scale.setScalar(needleScale)
      needleGroup.visible = needleScale > 0.001

      if (needleShadow) {
        needleShadow.position.set(head.x + 0.06, head.y - 0.08, 0.11)
        needleShadow.rotation.copy(needleGroup.rotation)
        needleShadow.scale.set(needleScale, needleScale, needleScale)
        needleShadow.visible = needleGroup.visible
      }

      const tailLine = tailLineRef.current
      if (tailLine) {
        const tmat = tailLine.material as THREE.LineBasicMaterial
        tmat.color.set(head.color === 'red' ? THREAD_RED : THREAD_BLUE)
      }

      const attr = tailGeo.getAttribute('position') as THREE.BufferAttribute
      const angle = head.angle + Math.PI / 2
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      eyeVec.set(head.x + sin * 0.55, head.y + cos * 0.55, baseZ + 0.55)
      if (visible > 1) {
        const prev = dashes[visible - 2]
        endVec.set(
          prev.x,
          prev.y,
          DASH_Z + pointerBump(prev.x, prev.y, ptr.x, ptr.y, ptr.strength),
        )
      } else {
        endVec.set(head.x, head.y, baseZ - 0.05)
      }
      for (let i = 0; i < 12; i++) {
        const u = i / 11
        const drop = Math.sin(u * Math.PI) * 0.06
        tailVec3.lerpVectors(eyeVec, endVec, u)
        tailVec3.y -= drop
        const j = i * 3
        tailPositions[j] = tailVec3.x
        tailPositions[j + 1] = tailVec3.y
        tailPositions[j + 2] = tailVec3.z
      }
      attr.needsUpdate = true
      tailGeo.computeBoundingSphere()
      if (tailLine) tailLine.visible = true
    } else if (needleGroup) {
      needleGroup.visible = false
      if (needleShadow) needleShadow.visible = false
      if (tailLineRef.current) tailLineRef.current.visible = false
    }
  })

  return (
    <group ref={logoGroupRef}>
      <threeLine
        ref={chalkLineRef}
        geometry={chalkGeo}
        material={chalkMat}
        renderOrder={3}
      />
      {orderedPieces.map((piece) => {
        const geo = fillGeometries[piece.id]
        const mat = fillMaterials[piece.id]
        const shadowMat = shadowMaterials[piece.id]
        const outlineGeo = outlineGeos[piece.id]
        if (!geo || !mat || !shadowMat) return null
        return (
          <group
            key={piece.id}
            ref={(el) => {
              pieceGroupRefs.current[piece.id] = el ?? undefined
            }}
          >
            {outlineGeo && (
              <lineLoop geometry={outlineGeo} material={outlineMat} renderOrder={2} />
            )}
            <mesh
              ref={(el) => {
                shadowRefs.current[piece.id] = el ?? undefined
              }}
              geometry={geo}
              material={shadowMat}
              position={[0.05, -0.07, SHADOW_Z]}
              renderOrder={0}
            />
            <mesh
              ref={(el) => {
                fillRefs.current[piece.id] = el ?? undefined
              }}
              geometry={geo}
              material={mat}
              position={[0, 0, FILL_Z]}
              renderOrder={1}
            />
            <instancedMesh
              ref={(el) => {
                pieceDashRefs.current[piece.id] = el ?? undefined
              }}
              args={[
                piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE' ? redGeo : blueGeo,
                piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE' ? redMat : blueMat,
                Math.max(1, slotsByPiece[piece.id]?.length ?? 1),
              ]}
              frustumCulled={false}
              renderOrder={2}
            />
          </group>
        )
      })}
      {showNeedle && (
        <>
          <group ref={needleShadowRef} renderOrder={1}>
            <mesh geometry={needleShadowGeo} material={needleShadowMat} position={[0, 0.55, 0]} />
          </group>
          <group ref={needleGroupRef} renderOrder={3}>
            <mesh geometry={needleGeo} material={needleMat} position={[0, 0.55, 0]} />
            <mesh
              geometry={eyeGeo}
              material={needleMat}
              position={[0, 1.1, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          </group>
          <threeLine ref={tailLineRef} geometry={tailGeo} material={tailMatRed} renderOrder={3} />
        </>
      )}
    </group>
  )
}