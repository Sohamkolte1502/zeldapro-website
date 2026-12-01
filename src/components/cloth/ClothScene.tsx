import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Linen } from './Linen'
import { ZThread } from './ZThread'
import type { PointerStore } from './clothMath'
import { scrollState } from './scrollState'

type ClothSceneProps = {
  onComplete: () => void
}

const CAM_GOAL = new THREE.Vector3(0, -2.4, 9)

function WindowPointerBridge({
  pointerRef,
}: {
  pointerRef: RefObject<PointerStore>
}) {
  const { camera, size } = useThree()
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  const ndc = useMemo(() => new THREE.Vector2(), [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const w = size.width || window.innerWidth
      const h = size.height || window.innerHeight
      ndc.x = (e.clientX / w) * 2 - 1
      ndc.y = -(e.clientY / h) * 2 + 1
      raycaster.setFromCamera(ndc, camera)
      if (!raycaster.ray.intersectPlane(plane, hit)) return
      const store = pointerRef.current
      if (!store) return
      store.x = hit.x
      store.y = hit.y
      store.strength = 1
    }

    const onLeave = () => {
      const store = pointerRef.current
      if (store) store.strength = 0
    }

    window.addEventListener('pointermove', onMove)
    document.body.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.body.removeEventListener('mouseleave', onLeave)
    }
  }, [camera, hit, ndc, plane, pointerRef, raycaster, size.height, size.width])

  return null
}

function CameraEase({ armed }: { armed: boolean }) {
  const { camera } = useThree()
  const start = useRef<THREE.Vector3 | null>(null)
  const progress = useRef(0)

  useFrame((_, delta) => {
    const shouldEase = armed || scrollState.cut > 0.001
    if (!shouldEase) return
    if (!start.current) start.current = camera.position.clone()
    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + delta / 1.6)
    }
    const e = progress.current * progress.current * (3 - 2 * progress.current)
    camera.position.lerpVectors(start.current, CAM_GOAL, e)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function SceneInner({
  onComplete,
  pointerRef,
}: ClothSceneProps & { pointerRef: RefObject<PointerStore> }) {
  const stitchDone = useRef(false)
  const [easeCam, setEaseCam] = useState(false)

  const handleStitchComplete = () => {
    if (stitchDone.current) return
    stitchDone.current = true
    setEaseCam(true)
    onComplete()
  }

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[-4, 6, 8]} intensity={0.55} />
      <Linen pointerRef={pointerRef} />
      <ZThread pointerRef={pointerRef} onComplete={handleStitchComplete} />
      <CameraEase armed={easeCam} />
    </>
  )
}

export function ClothScene({ onComplete }: ClothSceneProps) {
  const pointerRef = useRef<PointerStore>({ x: 0, y: 0, strength: 0 })

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      gl={{ antialias: true }}
      camera={{ fov: 35, position: [0, -1.4, 8], near: 0.1, far: 100 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0)
      }}
    >
      <WindowPointerBridge pointerRef={pointerRef} />
      <SceneInner onComplete={onComplete} pointerRef={pointerRef} />
    </Canvas>
  )
}