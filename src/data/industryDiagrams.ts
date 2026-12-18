/** Overview-section geometric diagram (`GeoIcons.jsx`) for industry & service detail pages. */
export const DETAIL_DIAGRAM_NAMES = [
  'hexNest',
  'orbit',
  'layers',
  'cube',
  'radar',
  'network',
  'arcs',
  'triCircle',
  'grid',
  'venn',
  'gauge',
  'steps',
  'shield',
  'waves',
  'diamond',
  'dataStack',
  'compass',
  'lens',
] as const

export type DetailDiagramName = (typeof DETAIL_DIAGRAM_NAMES)[number]

/** @deprecated Use `DetailDiagramName` */
export type IndustryDiagramName = DetailDiagramName