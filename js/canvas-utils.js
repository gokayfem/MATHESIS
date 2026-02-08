// canvas-utils.js — Shared Canvas 2D drawing helpers

export function createCanvas(container, opts = {}) {
  const canvas = document.createElement('canvas')
  canvas.className = opts.className || 'viz-canvas'
  container.appendChild(canvas)

  const ctx = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1

  function resize() {
    const rect = container.getBoundingClientRect()
    const w = opts.width || rect.width || 720
    const h = opts.height || rect.height || 400
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    return { width: w, height: h }
  }

  const size = resize()
  if (!opts.noResize) {
    const ro = new ResizeObserver(() => resize())
    ro.observe(container)
    canvas._ro = ro
  }

  return { canvas, ctx, ...size, dpr, resize }
}

export function clearCanvas(ctx, w, h, color) {
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  if (color) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  } else {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  }
  ctx.restore()
}

export function drawGlow(ctx, x, y, r, color, intensity = 1) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r)
  gradient.addColorStop(0, withAlpha(color, 0.8 * intensity))
  gradient.addColorStop(0.4, withAlpha(color, 0.3 * intensity))
  gradient.addColorStop(1, withAlpha(color, 0))
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

export function drawParticle(ctx, x, y, r, color) {
  drawGlow(ctx, x, y, r * 3, color, 0.3)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

export function drawArrow(ctx, x1, y1, x2, y2, opts = {}) {
  const {
    color = '#fff',
    width = 2,
    headSize = 10,
    curve = 0,
    dash = null
  } = opts

  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = width
  if (dash) ctx.setLineDash(dash)

  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy)
  const mx = (x1 + x2) / 2 + curve * (-dy / len)
  const my = (y1 + y2) / 2 + curve * (dx / len)

  ctx.beginPath()
  ctx.moveTo(x1, y1)
  if (curve !== 0) {
    ctx.quadraticCurveTo(mx, my, x2, y2)
  } else {
    ctx.lineTo(x2, y2)
  }
  ctx.stroke()

  const angle = Math.atan2(y2 - (curve ? my : y1), x2 - (curve ? mx : x1))
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - headSize * Math.cos(angle - 0.3), y2 - headSize * Math.sin(angle - 0.3))
  ctx.lineTo(x2 - headSize * Math.cos(angle + 0.3), y2 - headSize * Math.sin(angle + 0.3))
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function drawSet(ctx, elements, bounds, color, label) {
  const { x, y, w, h } = bounds
  ctx.save()
  ctx.strokeStyle = withAlpha(color, 0.6)
  ctx.lineWidth = 2
  ctx.setLineDash([5, 5])
  ctx.beginPath()
  ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  if (label) {
    ctx.fillStyle = color
    ctx.font = '16px system-ui, serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, x + w / 2, y - 10)
  }

  for (const el of elements) {
    drawParticle(ctx, el.x, el.y, el.r || 6, el.color || color)
    if (el.label) {
      ctx.fillStyle = '#fff'
      ctx.font = '14px system-ui, serif'
      ctx.textAlign = 'center'
      ctx.fillText(el.label, el.x, el.y + (el.r || 6) + 16)
    }
  }
  ctx.restore()
}

export function animateParticles(ctx, particles, update, w, h) {
  for (const p of particles) {
    update(p)
    if (p.x < -50) p.x = w + 50
    if (p.x > w + 50) p.x = -50
    if (p.y < -50) p.y = h + 50
    if (p.y > h + 50) p.y = -50
    drawParticle(ctx, p.x, p.y, p.r || 2, p.color || '#fff')
  }
}

export function morphShape(ctx, from, to, t, color) {
  const points = []
  const n = Math.max(from.length, to.length)
  for (let i = 0; i < n; i++) {
    const fi = from[i % from.length]
    const ti = to[i % to.length]
    points.push({
      x: lerp(fi.x, ti.x, t),
      y: lerp(fi.y, ti.y, t)
    })
  }
  ctx.save()
  ctx.strokeStyle = color || '#fff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y)
  }
  ctx.closePath()
  ctx.stroke()
  ctx.restore()
}

export function drawCommutativeDiagram(ctx, objects, morphisms, opts = {}) {
  const { color = '#fff', labelColor = '#aaa' } = opts

  for (const m of morphisms) {
    const from = objects[m.from]
    const to = objects[m.to]
    drawArrow(ctx, from.x, from.y, to.x, to.y, {
      color: m.color || color,
      curve: m.curve || 0,
      width: 1.5
    })
    if (m.label) {
      const mx = (from.x + to.x) / 2 + (m.labelOffset?.x || 0)
      const my = (from.y + to.y) / 2 + (m.labelOffset?.y || 0)
      ctx.fillStyle = m.labelColor || labelColor
      ctx.font = 'italic 14px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText(m.label, mx, my)
    }
  }

  for (const key in objects) {
    const obj = objects[key]
    drawGlow(ctx, obj.x, obj.y, 20, obj.color || color, 0.4)
    ctx.fillStyle = obj.color || color
    ctx.font = '18px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(obj.label || key, obj.x, obj.y)
  }
}

export function drawNetwork(ctx, nodes, edges, opts = {}) {
  const { nodeColor = '#fff', edgeColor = '#555', nodeR = 8 } = opts

  for (const e of edges) {
    ctx.strokeStyle = e.color || edgeColor
    ctx.lineWidth = e.width || 1
    ctx.beginPath()
    ctx.moveTo(nodes[e.from].x, nodes[e.from].y)
    ctx.lineTo(nodes[e.to].x, nodes[e.to].y)
    ctx.stroke()
  }

  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i]
    drawParticle(ctx, n.x, n.y, n.r || nodeR, n.color || nodeColor)
    if (n.label) {
      ctx.fillStyle = '#fff'
      ctx.font = '12px system-ui'
      ctx.textAlign = 'center'
      ctx.fillText(n.label, n.x, n.y - (n.r || nodeR) - 8)
    }
  }
}

// --- Utility functions ---

export function lerp(a, b, t) { return a + (b - a) * t }
export function clamp(v, min, max) { return Math.max(min, Math.min(max, v)) }

export function easeInOut(t) { return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t }
export function easeOut(t) { return 1 - (1 - t) * (1 - t) }
export function easeIn(t) { return t * t }

export function lerpColor(c1, c2, t) {
  const r1 = parseInt(c1.slice(1, 3), 16)
  const g1 = parseInt(c1.slice(3, 5), 16)
  const b1 = parseInt(c1.slice(5, 7), 16)
  const r2 = parseInt(c2.slice(1, 3), 16)
  const g2 = parseInt(c2.slice(3, 5), 16)
  const b2 = parseInt(c2.slice(5, 7), 16)
  const r = Math.round(lerp(r1, r2, t))
  const g = Math.round(lerp(g1, g2, t))
  const b = Math.round(lerp(b1, b2, t))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

export function withAlpha(color, alpha) {
  if (color.startsWith('rgba')) return color
  if (color.startsWith('rgb')) {
    return color.replace('rgb', 'rgba').replace(')', `, ${alpha})`)
  }
  const r = parseInt(color.slice(1, 3), 16)
  const g = parseInt(color.slice(3, 5), 16)
  const b = parseInt(color.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

export function dist(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
}

export function randomInRange(min, max) {
  return min + Math.random() * (max - min)
}

export function generateCirclePoints(cx, cy, r, n) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2
    pts.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) })
  }
  return pts
}

export function hitTest(mx, my, x, y, r) {
  return dist(mx, my, x, y) < r
}
