import { useMemo } from 'react'
import * as THREE from 'three'

const SHADOW_Y = -2.52

function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return new THREE.CanvasTexture(canvas)
  }
  const cx = size / 2
  const cy = size / 2
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, size / 2)
  gradient.addColorStop(0, 'rgba(32,35,41,0.35)')
  gradient.addColorStop(0.55, 'rgba(32,35,41,0.12)')
  gradient.addColorStop(1, 'rgba(32,35,41,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const shadowTexture = /*#__PURE__*/ createRadialShadowTexture()

const shadowMaterial = /*#__PURE__*/ new THREE.MeshBasicMaterial({
  map: shadowTexture,
  transparent: true,
  depthWrite: false,
  toneMapped: false,
})

const shadowGeometry = /*#__PURE__*/ new THREE.CircleGeometry(1, 64)

/** Soft contact tint only — no solid ground plane. */
export function ZSoftGroundShadow() {
  const geo = useMemo(() => shadowGeometry, [])

  return (
    <mesh
      name="z-soft-ground-shadow"
      geometry={geo}
      material={shadowMaterial}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, SHADOW_Y, 0]}
      scale={[7, 1, 2.2]}
      renderOrder={-1}
    />
  )
}