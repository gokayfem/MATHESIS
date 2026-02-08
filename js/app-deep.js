// app-deep.js — Router, transitions, progress tracking for MATHESIS DEEP

import { renderAllMath } from './math-render.js'
import { createExercise } from './exercises.js'

const CHAPTERS = [
  // Part I: The Language of Proof
  { id: 'd01', file: 'd01-logic', title: 'The Foundation', subtitle: 'Logic', part: 'I' },
  { id: 'd02', file: 'd02-proofs', title: 'The Argument', subtitle: 'Proofs', part: 'I' },
  { id: 'd03', file: 'd03-numbers', title: 'The Number', subtitle: 'Number Theory', part: 'I' },
  { id: 'd04', file: 'd04-relations', title: 'The Structure', subtitle: 'Relations', part: 'I' },
  { id: 'd05', file: 'd05-zfc', title: 'The Axiom', subtitle: 'ZFC', part: 'I' },
  // Part II: The Algebra of Structure
  { id: 'd06', file: 'd06-vector-spaces', title: 'The Space', subtitle: 'Vector Spaces', part: 'II' },
  { id: 'd07', file: 'd07-linear-maps', title: 'The Map', subtitle: 'Linear Transformations', part: 'II' },
  { id: 'd08', file: 'd08-groups', title: 'The Symmetry', subtitle: 'Groups', part: 'II' },
  { id: 'd09', file: 'd09-rings', title: 'The Arithmetic', subtitle: 'Rings & Fields', part: 'II' },
  { id: 'd10', file: 'd10-inner-products', title: 'The Inner', subtitle: 'Inner Products', part: 'II' },
  { id: 'd11', file: 'd11-categories', title: 'The Morphism', subtitle: 'Categories (Rigorous)', part: 'II' },
  { id: 'd12', file: 'd12-monads', title: 'The Monad', subtitle: 'Monads (Rigorous)', part: 'II' },
  // Part III: The Continuum
  { id: 'd13', file: 'd13-sequences', title: 'The Limit', subtitle: 'Sequences & Limits', part: 'III' },
  { id: 'd14', file: 'd14-continuity', title: 'The Continuous', subtitle: 'Continuity & Differentiation', part: 'III' },
  { id: 'd15', file: 'd15-integration', title: 'The Integral', subtitle: 'Integration & Measure', part: 'III' },
  { id: 'd16', file: 'd16-metric-spaces', title: 'The Metric', subtitle: 'Metric Spaces', part: 'III' },
  { id: 'd17', file: 'd17-fundamental-group', title: 'The Surface', subtitle: 'Fundamental Group & Surfaces', part: 'III' },
  { id: 'd18', file: 'd18-complex', title: 'The Complex', subtitle: 'Complex Analysis', part: 'III' },
  { id: 'd19', file: 'd19-probability', title: 'The Chance', subtitle: 'Probability Theory', part: 'III' },
  // Part IV: Geometry and Analysis on Manifolds
  { id: 'd20', file: 'd20-manifolds', title: 'The Manifold', subtitle: 'Smooth Manifolds', part: 'IV' },
  { id: 'd21', file: 'd21-functional', title: 'The Infinite Dimension', subtitle: 'Functional Analysis', part: 'IV' },
  { id: 'd22', file: 'd22-curvature', title: 'The Curvature', subtitle: 'Connections & Curvature', part: 'IV' },
  { id: 'd23', file: 'd23-tensors', title: 'The Tensor', subtitle: 'Tensors', part: 'IV' },
  { id: 'd24', file: 'd24-operators', title: 'The Spectrum', subtitle: 'Operator Algebras', part: 'IV' },
  // Part V: The Deep Synthesis
  { id: 'd25', file: 'd25-information', title: 'The Bit', subtitle: 'Information (Rigorous)', part: 'V' },
  { id: 'd26', file: 'd26-iit', title: 'The Phi', subtitle: 'IIT (Rigorous)', part: 'V' },
  { id: 'd27', file: 'd27-limits', title: 'The Boundary', subtitle: 'Limits of Formal Systems', part: 'V' },
  { id: 'd28', file: 'd28-synthesis', title: 'The Deep Equation', subtitle: 'Synthesis', part: 'V' },
]

const PART_NAMES = {
  'I': 'Part I — The Language of Proof',
  'II': 'Part II — The Algebra of Structure',
  'III': 'Part III — The Continuum',
  'IV': 'Part IV — Geometry and Analysis on Manifolds',
  'V': 'Part V — The Deep Synthesis',
}

let currentChapter = null
let currentModule = null
const moduleCache = {}
const main = document.getElementById('main')
const navBar = document.getElementById('nav-bar')
const navChapterEl = document.getElementById('nav-chapter')
const navPrev = document.getElementById('nav-prev')
const navNext = document.getElementById('nav-next')
const progressBar = document.getElementById('progress-bar')

// --- Progress ---

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem('mathesis-deep-progress') || '{}')
  } catch { return {} }
}

function saveChapterProgress(chId) {
  const prog = getProgress()
  const updated = { ...prog, [chId]: true }
  localStorage.setItem('mathesis-deep-progress', JSON.stringify(updated))
  updateProgressBar()
}

function updateProgressBar() {
  const prog = getProgress()
  const done = CHAPTERS.filter(c => prog[c.id]).length
  const pct = (done / CHAPTERS.length) * 100
  progressBar.style.width = pct + '%'
}

// --- Router ---

function getRoute() {
  return location.hash.slice(1) || 'home'
}

async function navigate(route) {
  if (route === 'home' || !route) {
    await showLanding()
    return
  }
  const idx = CHAPTERS.findIndex(c => c.id === route)
  if (idx === -1) {
    await showLanding()
    return
  }
  await showChapter(idx)
}

async function showLanding() {
  if (currentModule?.onExit) {
    currentModule.onExit()
  }
  currentChapter = null
  currentModule = null
  navBar.classList.remove('visible')

  main.style.opacity = '0'
  await delay(300)

  main.innerHTML = ''
  const landing = document.getElementById('landing-template').content.cloneNode(true)
  main.appendChild(landing)

  main.style.opacity = '1'
  initLandingCanvas()
  updateProgressBar()
}

async function showChapter(idx) {
  const chapter = CHAPTERS[idx]

  if (currentModule?.onExit) {
    currentModule.onExit()
  }

  main.style.opacity = '0'
  await delay(300)
  main.innerHTML = ''

  let mod
  if (moduleCache[chapter.file]) {
    mod = moduleCache[chapter.file]
  } else {
    try {
      const imported = await import(`../chapters-deep/${chapter.file}.js?v=${Date.now()}`)
      mod = imported.default
      moduleCache[chapter.file] = mod
    } catch (err) {
      main.innerHTML = `<div class="chapter-container"><h1>Chapter not available yet</h1><p>${err.message}</p><p><a href="#home">Return home</a></p></div>`
      main.style.opacity = '1'
      return
    }
  }

  currentChapter = idx
  currentModule = mod

  if (mod.theme) {
    document.documentElement.style.setProperty('--accent', mod.theme.accent)
    if (mod.theme.bg) {
      document.body.style.background = mod.theme.bg
    }
  }

  try {
    renderChapter(mod, idx)
  } catch (err) {
    console.error(`Error rendering chapter ${chapter.id}:`, err)
    main.innerHTML = `<div class="chapter-container"><h1>Error rendering chapter</h1><p>${err.message}</p><p><a href="#home">Return home</a></p></div>`
  }

  navBar.classList.add('visible')
  navChapterEl.textContent = `${idx + 1} / ${CHAPTERS.length}`
  navPrev.disabled = idx === 0
  navNext.disabled = idx === CHAPTERS.length - 1

  main.style.opacity = '1'

  if (mod.onEnter) {
    try { mod.onEnter({ main, chapter: mod }) } catch (e) { console.error('onEnter error:', e) }
  }

  saveChapterProgress(chapter.id)
  updateProgressBar()
  window.scrollTo({ top: 0 })
}

function renderChapter(mod, idx) {
  const container = document.createElement('div')
  container.className = 'chapter-container'
  const chapter = CHAPTERS[idx]

  const header = document.createElement('header')
  header.className = 'chapter-header'
  header.innerHTML = `
    <span class="part-label">${PART_NAMES[chapter.part] || ''}</span>
    <span class="chapter-number">Chapter ${String(idx + 1).padStart(2, '0')}</span>
    <h1 class="chapter-title">${mod.title}</h1>
    <p class="chapter-subtitle">${mod.subtitle}</p>
  `
  container.appendChild(header)

  if (mod.heroImage) {
    const hero = document.createElement('div')
    hero.className = 'chapter-hero'
    const img = document.createElement('img')
    img.src = mod.heroImage
    img.alt = `${mod.title} — ${mod.subtitle}`
    img.loading = 'eager'
    img.onload = () => img.classList.add('loaded')
    hero.appendChild(img)
    container.appendChild(hero)
  }

  main.appendChild(container)

  const deferredVisuals = []

  // Resolve section HTML from any of the property names used across chapters
  function getSectionHTML(section) {
    return section.html || section.content || section.body || ''
  }

  for (const section of mod.sections) {
    const sectionEl = document.createElement('div')
    sectionEl.className = 'section'

    // Determine effective type: explicit type, or infer from properties
    const stype = section.type
      || (section.render ? 'visual' : undefined)
      || (section.config ? 'exercise' : undefined)
      || 'content'

    switch (stype) {
      case 'content':
        sectionEl.classList.add('content-section')
        sectionEl.innerHTML = getSectionHTML(section)
        break

      case 'visual':
        sectionEl.classList.add('visual-section')
        deferredVisuals.push({ el: sectionEl, render: section.render })
        break

      case 'exercise':
        try {
          createExercise(sectionEl, section.config)
        } catch (err) {
          console.error('Exercise render error:', err)
          sectionEl.classList.add('content-section')
          sectionEl.innerHTML = `<p style="color:var(--error);">Exercise failed to load: ${err.message}</p>`
        }
        break

      case 'bridge':
        sectionEl.classList.add('bridge-section')
        sectionEl.innerHTML = getSectionHTML(section)
        break

      default:
        sectionEl.classList.add('content-section')
        sectionEl.innerHTML = getSectionHTML(section)
    }

    container.appendChild(sectionEl)

    // Handle sections with embedded exercises array (e.g., d07)
    if (section.exercises && Array.isArray(section.exercises)) {
      for (const exConfig of section.exercises) {
        const exEl = document.createElement('div')
        exEl.className = 'section'
        try {
          createExercise(exEl, exConfig)
        } catch (err) {
          console.error('Embedded exercise render error:', err)
          exEl.classList.add('content-section')
          exEl.innerHTML = `<p style="color:var(--error);">Exercise failed to load: ${err.message}</p>`
        }
        container.appendChild(exEl)
      }
    }
  }

  for (const { el, render } of deferredVisuals) {
    try {
      if (render) render(el)
    } catch (err) {
      console.error('Visual render error:', err)
    }
  }

  const nav = buildChapterNav(idx)
  container.appendChild(nav)

  renderAllMath(container)
  observeSections(container)
}

function buildChapterNav(idx) {
  const nav = document.createElement('nav')
  nav.className = 'chapter-nav'

  if (idx > 0) {
    const prev = CHAPTERS[idx - 1]
    nav.innerHTML += `<a href="#${prev.id}"><span class="nav-label">\u2190 Previous</span><span class="nav-title">${prev.title}: ${prev.subtitle}</span></a>`
  } else {
    nav.innerHTML += '<span></span>'
  }

  if (idx < CHAPTERS.length - 1) {
    const next = CHAPTERS[idx + 1]
    nav.innerHTML += `<a href="#${next.id}" style="text-align:right"><span class="nav-label">Next \u2192</span><span class="nav-title">${next.title}: ${next.subtitle}</span></a>`
  }

  return nav
}

function observeSections(container) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
      }
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })

  container.querySelectorAll('.section').forEach(s => observer.observe(s))
}

// --- Landing Canvas ---

function initLandingCanvas() {
  const canvasEl = document.querySelector('.landing-canvas')
  if (!canvasEl) return

  const ctx = canvasEl.getContext('2d')
  const dpr = window.devicePixelRatio || 1
  const prog = getProgress()
  let w, h
  let animId
  let nodes = []
  let mouse = { x: -1000, y: -1000 }
  let hovered = -1

  // Part colors
  const partColors = {
    'I': '#00f0ff',
    'II': '#00ff88',
    'III': '#ffaa00',
    'IV': '#ff66aa',
    'V': '#aa88ff',
  }

  function resize() {
    w = window.innerWidth
    h = window.innerHeight
    canvasEl.width = w * dpr
    canvasEl.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    layoutNodes()
  }

  function layoutNodes() {
    nodes = CHAPTERS.map((ch, i) => {
      const t = i / (CHAPTERS.length - 1)
      const spiralAngle = t * Math.PI * 4 + Math.PI / 2
      const spiralR = 60 + t * Math.min(w, h) * 0.22
      const cx = w / 2 + Math.cos(spiralAngle) * spiralR * 0.5
      const cy = h * 0.15 + t * h * 0.7
      return {
        x: cx, y: cy,
        r: 6,
        label: ch.subtitle,
        done: !!prog[ch.id],
        id: ch.id,
        part: ch.part,
        phase: Math.random() * Math.PI * 2
      }
    })
  }

  function draw(time) {
    ctx.clearRect(0, 0, w, h)
    const t = time * 0.001

    // Connections
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i]
      const b = nodes[i + 1]
      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
      const colorA = partColors[a.part] || '#00f0ff'
      const alpha = a.done ? 0.4 : 0.06
      grad.addColorStop(0, withAlpha(colorA, alpha))
      grad.addColorStop(1, withAlpha(colorA, alpha * 0.5))
      ctx.strokeStyle = grad
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      const mx = (a.x + b.x) / 2 + Math.sin(t + i) * 12
      const my = (a.y + b.y) / 2
      ctx.quadraticCurveTo(mx, my, b.x, b.y)
      ctx.stroke()

      if (a.done) {
        const pt = ((t * 0.3 + i * 0.15) % 1)
        const px = a.x * (1 - pt) * (1 - pt) + 2 * mx * pt * (1 - pt) + b.x * pt * pt
        const py = a.y * (1 - pt) * (1 - pt) + 2 * my * pt * (1 - pt) + b.y * pt * pt
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 5)
        grd.addColorStop(0, withAlpha(colorA, 0.8))
        grd.addColorStop(1, withAlpha(colorA, 0))
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(px, py, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Nodes
    hovered = -1
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      const dx = mouse.x - n.x
      const dy = mouse.y - n.y
      const isHover = Math.sqrt(dx * dx + dy * dy) < 25
      if (isHover) hovered = i

      const pulse = 1 + Math.sin(t * 2 + n.phase) * 0.15
      const r = n.r * (isHover ? 1.5 : 1) * pulse
      const color = partColors[n.part] || '#00f0ff'
      const alpha = n.done ? 1 : 0.2

      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3.5)
      grd.addColorStop(0, withAlpha(color, 0.3 * alpha))
      grd.addColorStop(1, withAlpha(color, 0))
      ctx.fillStyle = grd
      ctx.beginPath()
      ctx.arc(n.x, n.y, r * 3.5, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = n.done ? color : withAlpha(color, 0.3)
      ctx.beginPath()
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
      ctx.fill()

      if (isHover || n.done) {
        ctx.fillStyle = isHover ? '#fff' : withAlpha('#fff', alpha * 0.6)
        ctx.font = `${isHover ? '12' : '10'}px system-ui, sans-serif`
        ctx.textAlign = 'center'
        ctx.fillText(n.label, n.x, n.y + r + 14)
        if (isHover) {
          ctx.font = '9px system-ui'
          ctx.fillStyle = 'rgba(200,200,220,0.5)'
          ctx.fillText(`D${String(i + 1).padStart(2, '0')}`, n.x, n.y + r + 26)
        }
      }
    }

    canvasEl.style.cursor = hovered >= 0 ? 'pointer' : 'default'
    animId = requestAnimationFrame(draw)
  }

  canvasEl.addEventListener('mousemove', e => {
    const rect = canvasEl.getBoundingClientRect()
    mouse.x = e.clientX - rect.left
    mouse.y = e.clientY - rect.top
  })

  canvasEl.addEventListener('click', () => {
    if (hovered >= 0) {
      location.hash = CHAPTERS[hovered].id
    }
  })

  canvasEl.addEventListener('touchstart', e => {
    const rect = canvasEl.getBoundingClientRect()
    const touch = e.touches[0]
    mouse.x = touch.clientX - rect.left
    mouse.y = touch.clientY - rect.top
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      if (Math.sqrt((mouse.x - n.x) ** 2 + (mouse.y - n.y) ** 2) < 25) {
        location.hash = CHAPTERS[i].id
        break
      }
    }
  })

  window.addEventListener('resize', resize)
  resize()
  animId = requestAnimationFrame(draw)

  canvasEl._cleanup = () => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', resize)
  }
}

// --- Keyboard navigation ---

document.addEventListener('keydown', (e) => {
  if (currentChapter === null) return
  if (e.key === 'ArrowLeft' && currentChapter > 0) {
    location.hash = CHAPTERS[currentChapter - 1].id
  }
  if (e.key === 'ArrowRight' && currentChapter < CHAPTERS.length - 1) {
    location.hash = CHAPTERS[currentChapter + 1].id
  }
  if (e.key === 'Escape') {
    location.hash = 'home'
  }
})

// --- Nav buttons ---

navPrev.addEventListener('click', () => {
  if (currentChapter > 0) location.hash = CHAPTERS[currentChapter - 1].id
})

navNext.addEventListener('click', () => {
  if (currentChapter < CHAPTERS.length - 1) location.hash = CHAPTERS[currentChapter + 1].id
})

document.getElementById('nav-logo').addEventListener('click', () => {
  location.hash = 'home'
})

// --- Init ---

function delay(ms) {
  return new Promise(r => setTimeout(r, ms))
}

function withAlpha(color, alpha) {
  if (color.startsWith('rgba')) return color
  if (color.startsWith('rgb')) {
    return color.replace('rgb', 'rgba').replace(')', `, ${alpha})`)
  }
  const r = parseInt(color.slice(1, 3), 16)
  const g = parseInt(color.slice(3, 5), 16)
  const b = parseInt(color.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

window.addEventListener('hashchange', () => navigate(getRoute()))
updateProgressBar()
navigate(getRoute())
