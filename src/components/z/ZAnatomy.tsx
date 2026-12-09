import {
  Environment,
  Html,
  Lightformer,
  Line,
  PerspectiveCamera,
} from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from 'react'
import * as THREE from 'three'
import type { Line2, LineSegments2 } from 'three-stdlib'
import { ZSoftGroundShadow } from './ZSoftGroundShadow'
import {
  ALL_PIECES,
  diagonalSlideVector,
  logoPointToXY,
  smoothstep,
  type LogoPiece,
  type PieceId,
} from './zGeometry'

export type ProgressStore = { p: number }
export type ProgressRef = MutableRefObject<ProgressStore>

export type ZAnatomyPlacement = 'desktop' | 'mobile'

export type ZAnatomyProps = {
  progressRef: ProgressRef
  interactive: boolean
  quality: 'full' | 'lite'
  placement?: ZAnatomyPlacement
  className?: string
}

const PLACEMENT_OFFSET: Record<ZAnatomyPlacement, [number, number, number]> = {
  desktop: [2.65, 0, 0],
  mobile: [0, -0.65, 0],
}

const ANATOMY_DEPTH = 0.25
const ANATOMY_BEVEL_SIZE = 0.014
const ANATOMY_BEVEL_THICKNESS = 0.014
const INTRO_DURATION = 2.4
const STAGGER = 0.15
const PIECE_ANIM = 1.85
const DEG = Math.PI / 180
const CAMERA_DIST = 19
const IDLE_AMP_Y = 0.06
const IDLE_AMP_ROT = 0.03
const MOUSE_MAX_RAD = 6 * DEG

const PIECE_CLEARCOAT = {
  clearcoat: 1,
  clearcoatRoughness: 0.1,
  envMapIntensity: 1.0,
  roughness: 0.3,
} as const

const pieceMaterials: Record<PieceId, THREE.MeshPhysicalMaterial> = {
  RED_MAIN: new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    vertexColors: true,
    metalness: 0.38,
    ...PIECE_CLEARCOAT,
  }),
  RED_BLADE: new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    vertexColors: true,
    metalness: 0.38,
    ...PIECE_CLEARCOAT,
  }),
  BLUE_MAIN: new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    vertexColors: true,
    metalness: 0.48,
    ...PIECE_CLEARCOAT,
  }),
  BLUE_SHARD: new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    vertexColors: true,
    metalness: 0.48,
    ...PIECE_CLEARCOAT,
  }),
}

const PIECE_ACCENT: Record<PieceId, string> = {
  RED_MAIN: '#C8202F',
  RED_BLADE: '#C8202F',
  BLUE_MAIN: '#1F55A8',
  BLUE_SHARD: '#1F55A8',
}

const LABEL_OFFSET_DIST = 2.15

const LABEL_DIRS: Record<PieceId, THREE.Vector3> = {
  RED_MAIN: new THREE.Vector3(-0.85, 0.95, 0).normalize(),
  RED_BLADE: new THREE.Vector3(1, 1.05, 0).normalize(),
  BLUE_MAIN: new THREE.Vector3(-0.9, -1, 0).normalize(),
  BLUE_SHARD: new THREE.Vector3(1, 0.15, 0).normalize(),
}

const LABELS: Record<
  PieceId,
  { index: string; title: string; subtitle: string; className: string }
> = {
  RED_MAIN: {
    index: '01',
    title: 'INTELLIGENCE',
    subtitle: 'AI strategy · GenAI',
    className: 'zan-label--ul',
  },
  RED_BLADE: {
    index: '02',
    title: 'AGENTS',
    subtitle: 'Agentic workflows',
    className: 'zan-label--ur',
  },
  BLUE_MAIN: {
    index: '03',
    title: 'FOUNDATION',
    subtitle: 'Data · Cloud · Platforms',
    className: 'zan-label--ll',
  },
  BLUE_SHARD: {
    index: '04',
    title: 'TRUST',
    subtitle: 'Cybersecurity · Governance',
    className: 'zan-label--right',
  },
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function seeded(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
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
  if (signedArea2D(pts) < 0) return [...pts].reverse()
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

function buildAnatomyGeometry(piece: LogoPiece): THREE.ExtrudeGeometry {
  let pts = piece.points.map(([x, y]) => logoPointToXY(x, y))
  pts = ensureCounterClockwise(pts)
  const shape = new THREE.Shape()
  pts.forEach((p, i) => {
    if (i === 0) shape.moveTo(p.x, p.y)
    else shape.lineTo(p.x, p.y)
  })
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: ANATOMY_DEPTH,
    bevelEnabled: true,
    bevelSize: ANATOMY_BEVEL_SIZE,
    bevelThickness: ANATOMY_BEVEL_THICKNESS,
    bevelSegments: 3,
    curveSegments: 1,
  })
  geo.computeVertexNormals()
  applyMetalVertexColors(geo, piece)
  return geo
}

const ANATOMY_GEOMETRIES: Record<PieceId, THREE.ExtrudeGeometry> = {
  RED_MAIN: buildAnatomyGeometry(ALL_PIECES[0]),
  RED_BLADE: buildAnatomyGeometry(ALL_PIECES[1]),
  BLUE_MAIN: buildAnatomyGeometry(ALL_PIECES[2]),
  BLUE_SHARD: buildAnatomyGeometry(ALL_PIECES[3]),
}

const CENTROIDS: Record<PieceId, THREE.Vector3> = {} as Record<
  PieceId,
  THREE.Vector3
>
for (const piece of ALL_PIECES) {
  const geo = ANATOMY_GEOMETRIES[piece.id]
  geo.computeBoundingBox()
  const c = new THREE.Vector3()
  geo.boundingBox?.getCenter(c)
  c.z = -ANATOMY_DEPTH / 2
  CENTROIDS[piece.id] = c
}

const BLADE_DIAG = diagonalSlideVector(ALL_PIECES[1])
const EXPLODE: Record<PieceId, THREE.Vector3> = {
  RED_MAIN: new THREE.Vector3(-0.3, 0.9, 1.2),
  RED_BLADE: new THREE.Vector3()
    .copy(BLADE_DIAG)
    .multiplyScalar(1.4)
    .add(new THREE.Vector3(0, 0, 2.2)),
  BLUE_MAIN: new THREE.Vector3(0, -0.9, -1.0),
  BLUE_SHARD: new THREE.Vector3(1.3, 0.1, 1.0),
}

const SCATTER: Record<
  PieceId,
  { pos: THREE.Vector3; rot: THREE.Euler }
> = {} as Record<PieceId, { pos: THREE.Vector3; rot: THREE.Euler }>

ALL_PIECES.forEach((piece, i) => {
  const base = i * 4.17
  SCATTER[piece.id] = {
    pos: new THREE.Vector3(
      (seeded(base) * 2 - 1) * 3,
      (seeded(base + 1) * 2 - 1) * 3,
      (seeded(base + 2) * 2 - 1) * 2,
    ),
    rot: new THREE.Euler(
      (seeded(base + 3) * 2 - 1) * 0.8,
      (seeded(base + 4) * 2 - 1) * 0.8,
      (seeded(base + 5) * 2 - 1) * 0.8,
    ),
  }
})

function EnvMapBinder() {
  const { scene } = useThree()
  useFrame(() => {
    const env = scene.environment
    if (!env) return
    for (const mat of Object.values(pieceMaterials)) {
      if (mat.envMap !== env) {
        mat.envMap = env
        mat.needsUpdate = true
      }
    }
  })
  return null
}

function CameraRig({ progressRef }: { progressRef: ProgressRef }) {
  const { camera } = useThree()
  const cam0 = useRef(new THREE.Vector3(0, 0, CAMERA_DIST))
  const cam1 = useRef(new THREE.Vector3())
  const lookAt = useRef(new THREE.Vector3())
  const yaw = -35 * DEG
  const pitch = 12 * DEG
  const orbitDist = CAMERA_DIST * 1.12
  cam1.current.set(
    orbitDist * Math.cos(pitch) * Math.sin(yaw),
    orbitDist * Math.sin(pitch),
    orbitDist * Math.cos(pitch) * Math.cos(yaw),
  )
  useFrame(() => {
    const p = progressRef.current?.p ?? 0
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    camera.fov = 30
    camera.position.lerpVectors(cam0.current, cam1.current, p)
    lookAt.current.set(0, 0, 0)
    camera.lookAt(lookAt.current)
    camera.updateProjectionMatrix()
  })
  return null
}

function PieceLabel({
  pieceId,
  introTimeRef,
  progressRef,
  labelIndex,
  lite,
  anchorRef,
}: {
  pieceId: PieceId
  introTimeRef: MutableRefObject<number>
  progressRef: ProgressRef
  labelIndex: number
  lite: boolean
  anchorRef: RefObject<THREE.Group | null>
}) {
  const meta = LABELS[pieceId]
  const wrapRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  useFrame(() => {
    const el = wrapRef.current
    if (!el) return
    const staggerT = Math.max(
      0,
      Math.min(1, (introTimeRef.current - labelIndex * 0.1) / 0.35),
    )
    el.style.opacity = String(easeOutExpo(staggerT))
    const p = progressRef.current?.p ?? 0
    if (subRef.current) {
      const subT = p <= 0.5 ? 0 : Math.min(1, (p - 0.5) / 0.2)
      subRef.current.style.opacity = String(subT)
    }
  })
  return (
    <group ref={anchorRef}>
      <Html
        center
        zIndexRange={[40, 0]}
        style={{ pointerEvents: 'none', transition: 'none', zIndex: 40 }}
      >
        <div
          ref={wrapRef}
          className={`zan-label ${lite ? 'zan-label--lite' : ''}`}
          style={{ opacity: 0 }}
        >
          <div className={`zan-label__row ${meta.className}`}>
            <span className="zan-label__line" aria-hidden />
            <span className="zan-label__text">
              <span
                className="zan-label__num"
                style={{ color: PIECE_ACCENT[pieceId] }}
              >
                {meta.index}
              </span>{' '}
              {meta.title}
            </span>
          </div>
          {!lite ? (
            <p ref={subRef} className="zan-label__sub" style={{ opacity: 0 }}>
              {meta.subtitle}
            </p>
          ) : null}
        </div>
      </Html>
    </group>
  )
}

function HomeCross({
  home,
  progressRef,
}: {
  home: THREE.Vector3
  progressRef: ProgressRef
}) {
  const groupRef = useRef<THREE.Group>(null)
  const arm = 0.11
  const pointsH = useMemo(
    () => [new THREE.Vector3(-arm, 0, 0), new THREE.Vector3(arm, 0, 0)],
    [],
  )
  const pointsV = useMemo(
    () => [new THREE.Vector3(0, -arm, 0), new THREE.Vector3(0, arm, 0)],
    [],
  )
  const lineRefs = useRef<(Line2 | LineSegments2 | null)[]>([null, null])

  useFrame(() => {
    const p = progressRef.current?.p ?? 0
    const o = 0.55 * p
    for (const line of lineRefs.current) {
      if (!line) continue
      const mat = line.material as THREE.Material & { opacity?: number }
      mat.transparent = true
      mat.opacity = o
    }
  })

  return (
    <group ref={groupRef} position={home}>
      <Line
        ref={(el) => {
          lineRefs.current[0] = el
        }}
        points={pointsH}
        color="#202329"
        lineWidth={1}
        transparent
        opacity={0}
      />
      <Line
        ref={(el) => {
          lineRefs.current[1] = el
        }}
        points={pointsV}
        color="#202329"
        lineWidth={1}
        transparent
        opacity={0}
      />
    </group>
  )
}

type PieceNodeProps = {
  piece: LogoPiece
  pieceIndex: number
  progressRef: ProgressRef
  introTimeRef: MutableRefObject<number>
  skipIntro: boolean
  showLines: boolean
  lite: boolean
}

function PieceNode({
  piece,
  pieceIndex,
  progressRef,
  introTimeRef,
  skipIntro,
  showLines,
  lite,
}: PieceNodeProps) {
  const rigRef = useRef<THREE.Group>(null)
  const groupRef = useRef<THREE.Group>(null)
  const lineRef = useRef<Line2 | LineSegments2>(null)
  const labelAnchorRef = useRef<THREE.Group>(null)
  const home = CENTROIDS[piece.id]
  const explode = EXPLODE[piece.id]
  const scatter = SCATTER[piece.id]
  const labelDir = LABEL_DIRS[piece.id]
  const origin = useRef(new THREE.Vector3(0, 0, 0))
  const posTemp = useRef(new THREE.Vector3())
  const explodeTemp = useRef(new THREE.Vector3())
  const centroidNow = useRef(new THREE.Vector3())
  const labelPos = useRef(new THREE.Vector3())
  const lineA = useRef(new THREE.Vector3())
  const lineB = useRef(new THREE.Vector3())

  useFrame(() => {
    const group = groupRef.current
    if (!group) return
    const scrollP = progressRef.current?.p ?? 0
    const e = smoothstep(0, 1, scrollP)

    const globalT = skipIntro ? INTRO_DURATION : introTimeRef.current
    const localStart = pieceIndex * STAGGER
    const raw = (globalT - localStart) / PIECE_ANIM
    const introP = easeOutExpo(Math.max(0, Math.min(1, raw)))

    posTemp.current.lerpVectors(scatter.pos, origin.current, introP)
    explodeTemp.current.copy(explode).multiplyScalar(e)
    posTemp.current.add(explodeTemp.current)

    group.position.copy(posTemp.current)
    group.rotation.set(
      THREE.MathUtils.lerp(scatter.rot.x, 0, introP),
      THREE.MathUtils.lerp(scatter.rot.y, 0, introP),
      THREE.MathUtils.lerp(scatter.rot.z, 0, introP),
    )

    centroidNow.current.copy(home).add(group.position)
    labelPos.current
      .copy(labelDir)
      .multiplyScalar(LABEL_OFFSET_DIST)
      .add(centroidNow.current)
    if (labelAnchorRef.current) {
      labelAnchorRef.current.position.copy(labelPos.current)
    }

    if (showLines && lineRef.current) {
      lineA.current.copy(home)
      lineB.current.copy(centroidNow.current)
      lineRef.current.geometry.setFromPoints([lineA.current, lineB.current])
      const mat = lineRef.current.material as THREE.Material & {
        opacity?: number
        transparent?: boolean
      }
      if (mat) {
        mat.transparent = true
        mat.opacity = 0.5 * scrollP
      }
    }
  })

  return (
    <group ref={rigRef}>
      <HomeCross home={home} progressRef={progressRef} />
      {showLines ? (
        <Line
          ref={lineRef}
          points={[home.clone(), home.clone()]}
          color="#202329"
          lineWidth={1.25}
          dashed
          dashSize={0.14}
          gapSize={0.09}
          transparent
          opacity={0}
        />
      ) : null}
      <group ref={groupRef}>
        <mesh
          geometry={ANATOMY_GEOMETRIES[piece.id]}
          material={pieceMaterials[piece.id]}
          position={[0, 0, -ANATOMY_DEPTH / 2]}
          castShadow
          receiveShadow
        />
      </group>
      <PieceLabel
        pieceId={piece.id}
        introTimeRef={introTimeRef}
        progressRef={progressRef}
        labelIndex={pieceIndex}
        lite={lite}
        anchorRef={labelAnchorRef}
      />
    </group>
  )
}

function AnatomyRig({
  progressRef,
  skipIntro,
  idleEnabled,
  mouseEnabled,
  placement,
  showLines,
  lite,
}: {
  progressRef: ProgressRef
  skipIntro: boolean
  idleEnabled: boolean
  mouseEnabled: boolean
  placement: ZAnatomyPlacement
  showLines: boolean
  lite: boolean
}) {
  const offset = PLACEMENT_OFFSET[placement]
  const idleGroup = useRef<THREE.Group>(null)
  const introTimeRef = useRef(skipIntro ? INTRO_DURATION : 0)
  const pointerTarget = useRef({ x: 0, y: 0 })
  const pointerCurrent = useRef({ x: 0, y: 0 })
  const idlePhase = useRef(0)

  useEffect(() => {
    if (!mouseEnabled) return
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      pointerTarget.current.x = Math.max(-1, Math.min(1, nx)) * MOUSE_MAX_RAD
      pointerTarget.current.y = Math.max(-1, Math.min(1, ny)) * MOUSE_MAX_RAD
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mouseEnabled])

  useFrame((_, delta) => {
    if (!skipIntro && introTimeRef.current < INTRO_DURATION) {
      introTimeRef.current = Math.min(
        INTRO_DURATION,
        introTimeRef.current + delta,
      )
    }
    if (idleGroup.current) {
      idlePhase.current += delta
      const idleY = idleEnabled
        ? Math.sin(idlePhase.current * 0.55) * IDLE_AMP_Y
        : 0
      const idleRy = idleEnabled
        ? Math.sin(idlePhase.current * 0.4) * IDLE_AMP_ROT
        : 0

      if (mouseEnabled) {
        pointerCurrent.current.x = THREE.MathUtils.damp(
          pointerCurrent.current.x,
          pointerTarget.current.x,
          4,
          delta,
        )
        pointerCurrent.current.y = THREE.MathUtils.damp(
          pointerCurrent.current.y,
          pointerTarget.current.y,
          4,
          delta,
        )
      } else {
        pointerCurrent.current.x = THREE.MathUtils.damp(
          pointerCurrent.current.x,
          0,
          6,
          delta,
        )
        pointerCurrent.current.y = THREE.MathUtils.damp(
          pointerCurrent.current.y,
          0,
          6,
          delta,
        )
      }

      idleGroup.current.position.y = idleY
      idleGroup.current.rotation.set(
        -pointerCurrent.current.y,
        idleRy + pointerCurrent.current.x,
        0,
      )
    }
  })

  return (
    <group ref={idleGroup} position={offset}>
      <ZSoftGroundShadow />
      {ALL_PIECES.map((piece, i) => (
        <PieceNode
          key={piece.id}
          piece={piece}
          pieceIndex={i}
          progressRef={progressRef}
          introTimeRef={introTimeRef}
          skipIntro={skipIntro}
          showLines={showLines}
          lite={lite}
        />
      ))}
    </group>
  )
}

function SceneContent({
  progressRef,
  skipIntro,
  idleEnabled,
  mouseEnabled,
  placement,
  showLines,
  lite,
}: {
  progressRef: ProgressRef
  skipIntro: boolean
  idleEnabled: boolean
  mouseEnabled: boolean
  placement: ZAnatomyPlacement
  showLines: boolean
  lite: boolean
}) {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 0, CAMERA_DIST]}
        fov={30}
      />
      <CameraRig progressRef={progressRef} />
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[6, 10, 8]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0002}
        shadow-normalBias={0.02}
      />
      <Environment resolution={512} background={false}>
        <color attach="background" args={['#1a1d24']} />
        <Lightformer
          form="rect"
          intensity={2}
          color="#fff4ee"
          position={[0, 4, 6]}
          scale={[11, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#e8eef8"
          position={[-5.5, 3, 5]}
          rotation-y={Math.PI / 6}
          scale={[7, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#ffffff"
          position={[6, 1.5, 4.5]}
          rotation-y={-Math.PI / 2}
          scale={[0.45, 12, 1]}
        />
      </Environment>
      <EnvMapBinder />
      <AnatomyRig
        progressRef={progressRef}
        skipIntro={skipIntro}
        idleEnabled={idleEnabled}
        mouseEnabled={mouseEnabled}
        placement={placement}
        showLines={showLines}
        lite={lite}
      />
    </>
  )
}

function useCanvasVisibility(containerRef: RefObject<HTMLDivElement | null>) {
  const [frameloop, setFrameloop] = useState<'always' | 'never'>('always')

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        setFrameloop(entry.isIntersecting ? 'always' : 'never')
      },
      { threshold: 0.05 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [containerRef])

  return frameloop
}

function useSkipIntro() {
  const [skip, setSkip] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setSkip(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return skip
}

export function ZAnatomy({
  progressRef,
  interactive,
  quality,
  placement = 'desktop',
  className,
}: ZAnatomyProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const frameloop = useCanvasVisibility(containerRef)
  const skipIntro = useSkipIntro()
  const idleEnabled = quality === 'full' && !skipIntro
  const mouseEnabled = interactive && quality === 'full'
  const showLines = quality === 'full'
  const lite = quality === 'lite'
  const dpr: [number, number] = lite ? [1, 1.25] : [1, 1.5]

  return (
    <div ref={containerRef} className={className}>
      <Canvas
        dpr={dpr}
        gl={{ antialias: true, alpha: true }}
        frameloop={frameloop}
        shadows
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.0
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <SceneContent
          progressRef={progressRef}
          skipIntro={skipIntro}
          idleEnabled={idleEnabled}
          mouseEnabled={mouseEnabled}
          placement={placement}
          showLines={showLines}
          lite={lite}
        />
      </Canvas>
    </div>
  )
}