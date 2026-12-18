/** Home hero “The Spotlight” — grid, tasks, timings, colours. */

export const SPOTLIGHT_LOOP_S = 10
export const SPOTLIGHT_CAPTION = 'AI where it counts.'

export const SPOTLIGHT_ORB = { x: 300, y: 148, haloR: 70, ringR: 56, coreR: 32, centreR: 15 } as const
export const SPOTLIGHT_BEAM_ORIGIN = { x: 300, y: 180 } as const
export const SPOTLIGHT_VP = { x: 300, y: 196 } as const
export const SPOTLIGHT_CHOSEN_SCALE = 1.48

export const SPOTLIGHT_GRID = {
  cols: 7,
  rows: 6,
  tileW: 50,
  tileH: 38,
  gap: 11,
  frontY: 258,
  backY: 492,
  horizonY: 198,
} as const

export type SpotlightTask = 'forecast' | 'review' | 'approve'

export const SPOTLIGHT_CHOSEN_TILES = [
  { row: 2, col: 1, task: 'forecast' as const, label: 'Forecast' },
  { row: 3, col: 3, task: 'review' as const, label: 'Review' },
  { row: 4, col: 5, task: 'approve' as const, label: 'Approve' },
] as const

export const SPOTLIGHT_COLORS = {
  tileFill: 'rgba(255,255,255,0.06)',
  tileStroke: 'rgba(198,170,255,0.52)',
  gridLine: 'rgba(186,156,255,0.22)',
  tileDim: 0.22,
  tileLitFill: 'rgba(242,181,44,0.22)',
  tileLitStroke: 'rgba(255,224,140,0.85)',
  orbHalo: 'rgba(232,212,255,0.5)',
  orbGlow: 'rgba(242,181,44,0.35)',
  orbCore: '#e8b84a',
  orbCentre: '#fff0c8',
  chain: '#e8b84a',
  scanNear: 'rgba(240,230,255,0.62)',
  scanFar: 'rgba(240,230,255,0)',
  beamGoldNear: 'rgba(255,236,175,0.92)',
  beamGoldFar: 'rgba(255,236,175,0.05)',
} as const

export const SPOTLIGHT_BEAM_HALF_W_NARROW = 15
export const SPOTLIGHT_SCAN_OPACITY = 0.38
export const SPOTLIGHT_GOLD_BEAM_OPACITY = 0.95
export const SPOTLIGHT_CHOSEN_ICON_SIZE = 26

export type SpotlightTileCoord = { row: number; col: number }

export type SpotlightTileLayout = {
  row: number
  col: number
  x: number
  y: number
  width: number
  height: number
  depth: number
}

function rowDepth(row: number): number {
  const { rows } = SPOTLIGHT_GRID
  const t = row / Math.max(rows - 1, 1)
  return 1 - t * 0.5
}

export function spotlightTileLayout(row: number, col: number, enlarged = false): SpotlightTileLayout {
  const { cols, tileW, tileH, gap, frontY, backY } = SPOTLIGHT_GRID
  const depth = rowDepth(row)
  const t = row / Math.max(SPOTLIGHT_GRID.rows - 1, 1)
  let y = frontY + t * (backY - frontY)
  const cell = (tileW + gap) * depth
  const rowWidth = cols * cell - gap * depth
  const x0 = (600 - rowWidth) / 2
  let width = tileW * depth
  let height = tileH * depth
  let x = x0 + col * cell
  if (enlarged) {
    const cx = x + width / 2
    const cy = y + height / 2
    width *= SPOTLIGHT_CHOSEN_SCALE
    height *= SPOTLIGHT_CHOSEN_SCALE
    x = cx - width / 2
    y = cy - height / 2
  }
  return { row, col, x, y, width, height, depth }
}

export function spotlightTileCenter(row: number, col: number, enlarged = false) {
  const t = spotlightTileLayout(row, col, enlarged)
  return { x: t.x + t.width / 2, y: t.y + t.height / 2 }
}

export function spotlightChosenLinkPath() {
  return SPOTLIGHT_CHOSEN_TILES.map((t, i) => {
    const c = spotlightTileCenter(t.row, t.col, true)
    return `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`
  }).join(' ')
}

/** Perspective guides + row baselines for depth cues. */
export function spotlightGridGuideSegments(): string[] {
  const { cols, rows } = SPOTLIGHT_GRID
  const lines: string[] = []
  for (let col = 0; col < cols; col += 1) {
    const front = spotlightTileLayout(0, col)
    const back = spotlightTileLayout(rows - 1, col)
    const fx = front.x + front.width / 2
    const fy = front.y
    const bx = back.x + back.width / 2
    const by = back.y + back.height
    lines.push(`M ${SPOTLIGHT_VP.x} ${SPOTLIGHT_VP.y} L ${bx} ${by}`)
    lines.push(`M ${fx} ${fy} L ${bx} ${by}`)
  }
  for (let row = 0; row < rows; row += 1) {
    const left = spotlightTileLayout(row, 0)
    const right = spotlightTileLayout(row, cols - 1)
    const y = left.y + left.height
    lines.push(`M ${left.x} ${y} L ${right.x + right.width} ${y}`)
  }
  return lines
}

export function spotlightBeamPoints(targetX: number, targetY: number, halfWidth: number) {
  const { x: ox, y: oy } = SPOTLIGHT_BEAM_ORIGIN
  return `${ox},${oy} ${targetX - halfWidth},${targetY} ${targetX + halfWidth},${targetY}`
}

export function allSpotlightTiles(): SpotlightTileCoord[] {
  const tiles: SpotlightTileCoord[] = []
  for (let row = 0; row < SPOTLIGHT_GRID.rows; row += 1) {
    for (let col = 0; col < SPOTLIGHT_GRID.cols; col += 1) {
      tiles.push({ row, col })
    }
  }
  return tiles
}

export function chosenTileKey(row: number, col: number) {
  return `${row}-${col}`
}

export function isChosenTile(row: number, col: number) {
  return SPOTLIGHT_CHOSEN_TILES.some((t) => t.row === row && t.col === col)
}

export function chosenTask(row: number, col: number): SpotlightTask | null {
  const hit = SPOTLIGHT_CHOSEN_TILES.find((t) => t.row === row && t.col === col)
  return hit?.task ?? null
}

/** Soft scan wedge sweeping the grid (phase 0–3s). */
export function spotlightScanPoints(sweepX: number, halfWidth: number) {
  const { x: ox, y: oy } = SPOTLIGHT_BEAM_ORIGIN
  const floor = SPOTLIGHT_GRID.backY + 18
  return `${ox},${oy} ${sweepX - halfWidth},${floor} ${sweepX + halfWidth},${floor}`
}

export const SPOTLIGHT_SCAN_X0 = 64
export const SPOTLIGHT_SCAN_X1 = 536