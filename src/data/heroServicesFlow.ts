import { heroFlowCore } from './heroChaosFlow'
import {
  servicesFlowCore,
  servicesFlowLeft,
  servicesFlowPulseSec,
  servicesFlowRight,
  type ServicesFlowNode,
} from './servicesFlow'

export { servicesFlowLeft, servicesFlowRight, servicesFlowCore, servicesFlowPulseSec }
export type { ServicesFlowNode }

export const heroServiceBoxSize = 48
export const heroServiceBoxSizeLite = 44

export function heroServiceColumns(mobileLite: boolean) {
  return {
    leftX: mobileLite ? 802 : 718,
    rightX: mobileLite ? 1278 : 1312,
    core: heroFlowCore,
    boxSize: mobileLite ? heroServiceBoxSizeLite : heroServiceBoxSize,
  }
}

export function heroServiceNodes(mobileLite: boolean) {
  if (mobileLite) {
    return { left: servicesFlowLeft.slice(0, 2), right: servicesFlowRight.slice(0, 2) }
  }
  return { left: servicesFlowLeft, right: servicesFlowRight }
}

export function heroServiceAnchorYs(count: number, centerY: number, gap: number) {
  const span = (count - 1) * gap
  const start = centerY - span / 2
  return Array.from({ length: count }, (_, i) => start + i * gap)
}

export function heroServiceInPath(fromX: number, fromY: number, coreX: number, coreY: number) {
  const toX = coreX - 46
  return `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} C ${(fromX + 96).toFixed(1)} ${fromY.toFixed(1)}, ${(toX - 72).toFixed(1)} ${coreY.toFixed(1)}, ${toX.toFixed(1)} ${coreY.toFixed(1)}`
}

export function heroServiceOutPath(toX: number, toY: number, coreX: number, coreY: number) {
  const fromX = coreX + 46
  return `M ${fromX.toFixed(1)} ${coreY.toFixed(1)} C ${(fromX + 72).toFixed(1)} ${coreY.toFixed(1)}, ${(toX - 96).toFixed(1)} ${toY.toFixed(1)}, ${toX.toFixed(1)} ${toY.toFixed(1)}`
}

export const heroFlowCanvasSize = 220
export const heroFlowCanvasSizeLite = 180