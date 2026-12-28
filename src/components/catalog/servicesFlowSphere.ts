/** Canvas 3D neural sphere for services flow core (no external deps). */

export function attachServicesFlowSphere(
  canvas: HTMLCanvasElement,
  options: { animate: boolean },
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const N = 130
  const nodes = Array.from({ length: N }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / N
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const a = i * 2.39996
    return [Math.cos(a) * r, y, Math.sin(a) * r] as const
  })

  const links: Array<[number, number]> = []
  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.42) {
        links.push([i, j])
      }
    })
  })

  let w = 0
  let h = 0
  let raf = 0
  let resizeObs: ResizeObserver | null = null

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    w = rect.width
    h = rect.height
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const draw = (ms = 0) => {
    const s = ms / 1000
    const cx = w / 2
    const cy = h / 2
    const R = Math.min(w, h) * 0.38
    const rotY = options.animate ? s * 0.35 : 0
    const rotX = options.animate ? s * 0.12 : 0

    ctx.clearRect(0, 0, w, h)

    const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4)
    grd.addColorStop(0, 'rgba(56, 189, 248, 0.22)')
    grd.addColorStop(1, 'rgba(56, 189, 248, 0)')
    ctx.fillStyle = grd
    ctx.beginPath()
    ctx.arc(cx, cy, R * 1.4, 0, Math.PI * 2)
    ctx.fill()

    const project = (x: number, y: number, z: number) => {
      const y1 = y * Math.cos(rotX) - z * Math.sin(rotX)
      const z1 = y * Math.sin(rotX) + z * Math.cos(rotX)
      const x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY)
      const z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY)
      const scale = 1 / (2.2 - z2)
      return [cx + x2 * R * scale, cy + y1 * R * scale, z2] as const
    }

    const projected = nodes.map(([x, y, z]) => project(x, y, z))

    ctx.lineWidth = 0.6
    links.forEach(([i, j]) => {
      const a = projected[i]
      const b = projected[j]
      if (!a || !b) return
      ctx.strokeStyle = `rgba(186, 230, 253, ${0.15 + (a[2] + b[2]) * 0.12})`
      ctx.beginPath()
      ctx.moveTo(a[0], a[1])
      ctx.lineTo(b[0], b[1])
      ctx.stroke()

      if (options.animate) {
        const t = (s * 0.55 + (i + j) * 0.04) % 1
        const px = a[0] + (b[0] - a[0]) * t
        const py = a[1] + (b[1] - a[1]) * t
        ctx.fillStyle = 'rgba(248, 250, 252, 0.9)'
        ctx.beginPath()
        ctx.arc(px, py, 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
    })

    projected.forEach(([px, py, depth]) => {
      const r = 1.2 + depth * 0.35
      ctx.fillStyle = `rgba(125, 211, 252, ${0.45 + depth * 0.35})`
      ctx.beginPath()
      ctx.arc(px, py, r, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  const loop = (ts: number) => {
    draw(ts)
    if (options.animate) raf = requestAnimationFrame(loop)
  }

  resize()
  resizeObs = new ResizeObserver(resize)
  resizeObs.observe(canvas)
  if (options.animate) raf = requestAnimationFrame(loop)
  else draw(0)

  return () => {
    cancelAnimationFrame(raf)
    resizeObs?.disconnect()
  }
}