// canvas-utils-deep.js — Extended canvas helpers for MATHESIS DEEP

export { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, drawSet,
  drawCommutativeDiagram, drawNetwork, lerp, clamp, easeInOut, easeOut, easeIn,
  lerpColor, withAlpha, dist, randomInRange, generateCirclePoints, hitTest,
  animateParticles, morphShape } from './canvas-utils.js'

import { createCanvas, clearCanvas, withAlpha, lerp, dist } from './canvas-utils.js'

// --- Grid ---
export function drawGrid(ctx, w, h, opts = {}) {
  const { spacing = 40, color = 'rgba(255,255,255,0.06)', originX = w / 2, originY = h / 2, labels = false } = opts
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = 0.5
  for (let x = originX % spacing; x < w; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke()
  }
  for (let y = originY % spacing; y < h; y += spacing) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke()
  }
  // Axes
  ctx.strokeStyle = withAlpha(color.includes('rgba') ? '#ffffff' : color, 0.2)
  ctx.lineWidth = 1.5
  ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(w, originY); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(originX, 0); ctx.lineTo(originX, h); ctx.stroke()
  if (labels) {
    ctx.fillStyle = 'rgba(255,255,255,0.3)'
    ctx.font = '10px system-ui'
    ctx.textAlign = 'center'
    for (let x = originX + spacing; x < w; x += spacing) {
      const val = Math.round((x - originX) / spacing)
      ctx.fillText(val, x, originY + 14)
    }
    for (let x = originX - spacing; x > 0; x -= spacing) {
      const val = Math.round((x - originX) / spacing)
      ctx.fillText(val, x, originY + 14)
    }
    ctx.textAlign = 'right'
    for (let y = originY - spacing; y > 0; y -= spacing) {
      const val = Math.round((originY - y) / spacing)
      ctx.fillText(val, originX - 6, y + 4)
    }
    for (let y = originY + spacing; y < h; y += spacing) {
      const val = Math.round((originY - y) / spacing)
      ctx.fillText(val, originX - 6, y + 4)
    }
  }
  ctx.restore()
}

// --- Vector ---
export function drawVector(ctx, ox, oy, vx, vy, opts = {}) {
  const { color = '#00f0ff', width = 2, headSize = 10, label = '' } = opts
  const ex = ox + vx, ey = oy + vy
  const angle = Math.atan2(ey - oy, ex - ox)
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.moveTo(ox, oy)
  ctx.lineTo(ex, ey)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(ex, ey)
  ctx.lineTo(ex - headSize * Math.cos(angle - 0.35), ey - headSize * Math.sin(angle - 0.35))
  ctx.lineTo(ex - headSize * Math.cos(angle + 0.35), ey - headSize * Math.sin(angle + 0.35))
  ctx.closePath()
  ctx.fill()
  if (label) {
    ctx.font = '13px system-ui'
    ctx.textAlign = 'center'
    ctx.fillText(label, (ox + ex) / 2 + 10, (oy + ey) / 2 - 10)
  }
  ctx.restore()
}

// --- Function Graph ---
export function drawFunctionGraph(ctx, fn, xMin, xMax, opts = {}) {
  const { color = '#00f0ff', width = 2, originX = 0, originY = 0, scaleX = 40, scaleY = 40, w = 720, h = 400 } = opts
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  let started = false
  for (let px = 0; px < w; px++) {
    const x = (px - originX) / scaleX
    if (x < xMin || x > xMax) continue
    const y = fn(x)
    if (!isFinite(y)) { started = false; continue }
    const py = originY - y * scaleY
    if (py < -200 || py > h + 200) { started = false; continue }
    if (!started) { ctx.moveTo(px, py); started = true }
    else ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.restore()
}

// --- Matrix Display ---
export function drawMatrix(ctx, matrix, x, y, opts = {}) {
  const { cellSize = 40, color = '#00f0ff', fontSize = 14 } = opts
  const rows = matrix.length, cols = matrix[0].length
  const w = cols * cellSize, h = rows * cellSize
  ctx.save()
  ctx.strokeStyle = withAlpha(color, 0.4)
  ctx.lineWidth = 2
  // Left bracket
  ctx.beginPath()
  ctx.moveTo(x + 6, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + 6, y + h)
  ctx.stroke()
  // Right bracket
  ctx.beginPath()
  ctx.moveTo(x + w + 10, y); ctx.lineTo(x + w + 16, y); ctx.lineTo(x + w + 16, y + h); ctx.lineTo(x + w + 10, y + h)
  ctx.stroke()
  ctx.fillStyle = color
  ctx.font = `${fontSize}px 'SF Mono', Consolas, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillText(String(matrix[r][c]), x + 8 + c * cellSize + cellSize / 2, y + r * cellSize + cellSize / 2)
    }
  }
  ctx.restore()
}

// --- Proof Tree ---
export function drawProofTree(ctx, tree, x, y, opts = {}) {
  const { color = '#fff', spacing = 60, levelH = 50 } = opts
  ctx.save()
  ctx.fillStyle = color
  ctx.strokeStyle = withAlpha(color, 0.3)
  ctx.font = '13px system-ui'
  ctx.textAlign = 'center'
  function render(node, nx, ny, w) {
    ctx.fillText(node.label || '', nx, ny)
    if (node.children && node.children.length > 0) {
      const cw = w / node.children.length
      // Horizontal line
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(nx - w / 2 + 10, ny - levelH / 2)
      ctx.lineTo(nx + w / 2 - 10, ny - levelH / 2)
      ctx.stroke()
      if (node.rule) {
        ctx.save()
        ctx.font = '10px system-ui'
        ctx.fillStyle = withAlpha(color, 0.5)
        ctx.fillText(node.rule, nx + w / 2 - 5, ny - levelH / 2 + 3)
        ctx.restore()
      }
      node.children.forEach((child, i) => {
        const cx = nx - w / 2 + cw / 2 + i * cw
        render(child, cx, ny - levelH, cw)
      })
    }
  }
  render(tree, x, y, opts.width || 400)
  ctx.restore()
}

// --- Domain Coloring ---
export function drawDomainColoring(ctx, fn, w, h, opts = {}) {
  const { xMin = -3, xMax = 3, yMin = -3, yMax = 3 } = opts
  const imageData = ctx.createImageData(w, h)
  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const x = xMin + (px / w) * (xMax - xMin)
      const y = yMax - (py / h) * (yMax - yMin)
      const [re, im] = fn(x, y)
      const hue = (Math.atan2(im, re) / (2 * Math.PI) + 1) % 1
      const mag = Math.sqrt(re * re + im * im)
      const brightness = 1 - 1 / (1 + mag * 0.3)
      const [r, g, b] = hslToRgb(hue, 0.8, 0.1 + brightness * 0.5)
      const idx = (py * w + px) * 4
      imageData.data[idx] = r
      imageData.data[idx + 1] = g
      imageData.data[idx + 2] = b
      imageData.data[idx + 3] = 255
    }
  }
  ctx.putImageData(imageData, 0, 0)
}

function hslToRgb(h, s, l) {
  let r, g, b
  if (s === 0) { r = g = b = l }
  else {
    const hue2rgb = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1/6) return p + (q-p)*6*t; if (t < 1/2) return q; if (t < 2/3) return p + (q-p)*(2/3-t)*6; return p }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]
}

// --- Parametric Surface (wireframe) ---
export function drawParametricSurface(ctx, paramFn, opts = {}) {
  const { uMin = 0, uMax = Math.PI * 2, vMin = 0, vMax = Math.PI, uSteps = 24, vSteps = 16,
    color = '#00f0ff', cx = 360, cy = 200, scale = 80, rotX = 0.3, rotY = 0.5 } = opts
  ctx.save()
  ctx.strokeStyle = withAlpha(color, 0.4)
  ctx.lineWidth = 0.8
  function project(x, y, z) {
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY)
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX)
    const x1 = x * cosY - z * sinY
    const z1 = x * sinY + z * cosY
    const y1 = y * cosX - z1 * sinX
    return [cx + x1 * scale, cy + y1 * scale]
  }
  for (let ui = 0; ui <= uSteps; ui++) {
    ctx.beginPath()
    let started = false
    for (let vi = 0; vi <= vSteps; vi++) {
      const u = uMin + (ui / uSteps) * (uMax - uMin)
      const v = vMin + (vi / vSteps) * (vMax - vMin)
      const [x, y, z] = paramFn(u, v)
      const [px, py] = project(x, y, z)
      if (!started) { ctx.moveTo(px, py); started = true } else ctx.lineTo(px, py)
    }
    ctx.stroke()
  }
  for (let vi = 0; vi <= vSteps; vi++) {
    ctx.beginPath()
    let started = false
    for (let ui = 0; ui <= uSteps; ui++) {
      const u = uMin + (ui / uSteps) * (uMax - uMin)
      const v = vMin + (vi / vSteps) * (vMax - vMin)
      const [x, y, z] = paramFn(u, v)
      const [px, py] = project(x, y, z)
      if (!started) { ctx.moveTo(px, py); started = true } else ctx.lineTo(px, py)
    }
    ctx.stroke()
  }
  ctx.restore()
}
