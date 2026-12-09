import * as THREE from 'three'

/** Initial hero stitch framing (`ClothScene` canvas camera). */
export const CAM_START = new THREE.Vector3(0, -1.4, 8)

/** Post-stitch eased framing target (must match `CameraEase`). */
export const CAM_GOAL = new THREE.Vector3(0, -2.4, 9)

export const CAM_EASE_DURATION = 1.6

const LOGO_SHIFT_X = 0.5

export type LogoLayout = {
  scale: number
  offsetX: number
  offsetY: number
}

export function computeLogoLayout(
  camForLayout: THREE.Vector3,
  fovDeg: number,
  width: number,
  height: number,
  bounds: { width: number; height: number; cx: number; cy: number },
): LogoLayout {
  const target = new THREE.Vector3(0, 0, 0)
  const dist = camForLayout.distanceTo(target)
  const vFov = (fovDeg * Math.PI) / 180
  const visH = 2 * Math.tan(vFov / 2) * dist
  const visW = visH * (width / Math.max(height, 1))
  const margin = 0.08
  const maxW = visW * (1 - margin * 2)
  const maxH = visH * (1 - margin * 2)
  let scale = (visH * 0.55) / Math.max(bounds.height, 1e-4)
  if (bounds.width * scale > maxW) scale = maxW / bounds.width
  if (bounds.height * scale > maxH) scale = maxH / bounds.height
  const offsetX = -visW * 0.14 - bounds.cx * scale - LOGO_SHIFT_X
  const offsetY = -bounds.cy * scale
  return { scale, offsetX, offsetY }
}