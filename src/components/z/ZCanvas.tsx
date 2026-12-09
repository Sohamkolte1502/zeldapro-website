import { Environment, Lightformer, PerspectiveCamera } from '@react-three/drei'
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
import { ZSoftGroundShadow } from './ZSoftGroundShadow'
import {
  ALL_PIECES,
  COLUMN_ANCHORS,
  PLATE_DEPTH,
  SPACING_A,
  SPACING_B,
  PIECE_GEOMETRIES,
  diagonalSlideVector,
  logoPointToXY,
  piecePlateCount,
  smoothstep,
  type LogoPiece,
  type PieceId,
} from './zGeometry'

export type ProgressStore = { p: number }
export type ProgressRef = MutableRefObject<ProgressStore>

export type ZCanvasPlacement = 'desktop' | 'mobile'

export type ZCanvasProps = {
  progressRef: ProgressRef
  interactive: boolean
  quality: 'full' | 'lite'
  placement?: ZCanvasPlacement
  className?: string
}

const PLACEMENT_OFFSET: Record<ZCanvasPlacement, [number, number, number]> = {
  desktop: [2.15, 0, 0],
  mobile: [0, -0.65, 0],
}

const PLATE_SLIDE_PEAK = 0.4
const DEG = Math.PI / 180
const CAMERA_DIST_FRONTAL = 19
const CAMERA_DIST_ORBIT = 19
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

const columnMaterial = new THREE.MeshPhysicalMaterial({
  color: '#8A909C',
  metalness: 0.35,
  roughness: 0.5,
  clearcoat: 0.6,
  clearcoatRoughness: 0.15,
  envMapIntensity: 0.85,
})

const columnGeometry = new THREE.BoxGeometry(0.05, 0.05, 1)

function spacingForPlate(plateIndex: number, n: number, p: number): number {
  const start = n > 1 ? 0.08 * (plateIndex / (n - 1)) : 0
  const t = smoothstep(start, 1, p)
  return THREE.MathUtils.lerp(SPACING_A, SPACING_B, t)
}

function plateZ(plateIndex: number, n: number, p: number): number {
  const spacing = spacingForPlate(plateIndex, n, p)
  return (plateIndex - (n - 1) / 2) * spacing
}

function slideOffset(p: number, dir: THREE.Vector3, out: THREE.Vector3): void {
  const bump = Math.sin(Math.PI * p)
  out.copy(dir).multiplyScalar(PLATE_SLIDE_PEAK * bump)
}

type PieceRigProps = {
  piece: LogoPiece
  progressRef: ProgressRef
  reducedQuality: boolean
}

function PieceRig({ piece, progressRef, reducedQuality }: PieceRigProps) {
  const n = piecePlateCount(piece.id, reducedQuality)
  const geometry = PIECE_GEOMETRIES[piece.id]
  const material = pieceMaterials[piece.id]
  const plateRefs = useRef<(THREE.Mesh | null)[]>([])
  const groupRef = useRef<THREE.Group>(null)
  const slideDir = useMemo(() => diagonalSlideVector(piece), [piece])
  const slideTemp = useRef(new THREE.Vector3())
  const isBladeOrShard = piece.id === 'RED_BLADE' || piece.id === 'BLUE_SHARD'

  useFrame(() => {
    const p = progressRef.current?.p ?? 0
    const slide = slideTemp.current
    if (isBladeOrShard) slideOffset(p, slideDir, slide)
    else slide.set(0, 0, 0)

    if (groupRef.current) {
      groupRef.current.position.copy(slide)
    }

    for (let i = 0; i < n; i++) {
      const mesh = plateRefs.current[i]
      if (!mesh) continue
      const z = plateZ(i, n, p)
      mesh.position.set(0, 0, z - PLATE_DEPTH / 2)
    }
  })

  const showColumns =
    piece.id === 'RED_MAIN' || piece.id === 'BLUE_MAIN'

  return (
    <group ref={groupRef}>
      {Array.from({ length: n }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            plateRefs.current[i] = el
          }}
          geometry={geometry}
          material={material}
          castShadow
          receiveShadow
        />
      ))}
      {showColumns ? (
        <ColumnPosts
          pieceId={piece.id as 'RED_MAIN' | 'BLUE_MAIN'}
          progressRef={progressRef}
          plateCount={n}
        />
      ) : null}
    </group>
  )
}

function ColumnPosts({
  pieceId,
  progressRef,
  plateCount,
}: {
  pieceId: 'RED_MAIN' | 'BLUE_MAIN'
  progressRef: ProgressRef
  plateCount: number
}) {
  const anchors = COLUMN_ANCHORS[pieceId]
  const refs = useRef<(THREE.Mesh | null)[]>([])

  useFrame(() => {
    const p = progressRef.current?.p ?? 0
    const z0 = plateZ(0, plateCount, p)
    const z1 = plateZ(plateCount - 1, plateCount, p)
    const height = Math.max(0.001, Math.abs(z1 - z0) + PLATE_DEPTH)
    const midZ = (z0 + z1) / 2

    anchors.forEach((anchor, idx) => {
      const mesh = refs.current[idx]
      if (!mesh) return
      const xy = logoPointToXY(anchor[0], anchor[1])
      mesh.position.set(xy.x, xy.y, midZ)
      mesh.scale.set(1, 1, Math.max(0.0001, height))
      mesh.visible = p > 0.02
    })
  })

  return (
    <>
      {anchors.map((anchor, idx) => (
        <mesh
          key={`${anchor[0]}-${anchor[1]}`}
          ref={(el) => {
            refs.current[idx] = el
          }}
          geometry={columnGeometry}
          material={columnMaterial}
          castShadow
        />
      ))}
    </>
  )
}

function CameraRig({ progressRef }: { progressRef: ProgressRef }) {
  const { camera } = useThree()
  const cam0 = useRef(new THREE.Vector3(0, 0, CAMERA_DIST_FRONTAL))
  const cam1 = useRef(new THREE.Vector3())
  const lookAt = useRef(new THREE.Vector3())
  const yaw = -35 * DEG
  const pitch = 12 * DEG
  cam1.current.set(
    CAMERA_DIST_ORBIT * Math.cos(pitch) * Math.sin(yaw),
    CAMERA_DIST_ORBIT * Math.sin(pitch),
    CAMERA_DIST_ORBIT * Math.cos(pitch) * Math.cos(yaw),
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

function StructureRig({
  progressRef,
  reducedQuality,
  idleEnabled,
  mouseEnabled,
  placement,
}: {
  progressRef: ProgressRef
  reducedQuality: boolean
  idleEnabled: boolean
  mouseEnabled: boolean
  placement: ZCanvasPlacement
}) {
  const offset = PLACEMENT_OFFSET[placement]
  const scrollGroup = useRef<THREE.Group>(null)
  const idleGroup = useRef<THREE.Group>(null)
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

  useFrame((_state, delta) => {
    const p = progressRef.current?.p ?? 0
    if (scrollGroup.current) {
      const scale = THREE.MathUtils.lerp(1, 1.15, p)
      scrollGroup.current.scale.setScalar(scale)
    }

    if (idleGroup.current) {
      idlePhase.current += delta
      const idleY = idleEnabled ? Math.sin(idlePhase.current * 0.55) * IDLE_AMP_Y : 0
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
      <group ref={scrollGroup}>
        <ZSoftGroundShadow />
        {ALL_PIECES.map((piece) => (
          <PieceRig
            key={piece.id}
            piece={piece}
            progressRef={progressRef}
            reducedQuality={reducedQuality}
          />
        ))}
      </group>
    </group>
  )
}

function EnvMapBinder() {
  const { scene } = useThree()
  useFrame(() => {
    const env = scene.environment
    if (!env) return
    for (const mat of [...Object.values(pieceMaterials), columnMaterial]) {
      if (mat.envMap !== env) {
        mat.envMap = env
        mat.needsUpdate = true
      }
    }
  })
  return null
}

function SceneContent({
  progressRef,
  reducedQuality,
  idleEnabled,
  mouseEnabled,
  placement,
}: {
  progressRef: ProgressRef
  reducedQuality: boolean
  idleEnabled: boolean
  mouseEnabled: boolean
  placement: ZCanvasPlacement
}) {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 0, CAMERA_DIST_FRONTAL]}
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
      <StructureRig
        progressRef={progressRef}
        reducedQuality={reducedQuality}
        idleEnabled={idleEnabled}
        mouseEnabled={mouseEnabled}
        placement={placement}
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

export function ZCanvas({
  progressRef,
  interactive,
  quality,
  placement = 'desktop',
  className,
}: ZCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const frameloop = useCanvasVisibility(containerRef)
  const reducedQuality = quality === 'lite'
  const idleEnabled = quality === 'full'
  const mouseEnabled = interactive && quality === 'full'
  const dpr: [number, number] = quality === 'lite' ? [1, 1.25] : [1, 1.5]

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
          reducedQuality={reducedQuality}
          idleEnabled={idleEnabled}
          mouseEnabled={mouseEnabled}
          placement={placement}
        />
      </Canvas>
    </div>
  )
}