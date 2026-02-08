// app.js — Router, transitions, progress tracking

import { renderAllMath } from './math-render.js'
import { createExercise } from './exercises.js'

const CHAPTERS = [
  { id: 'ch01', file: 'ch01-sets', title: 'The Gathering', subtitle: 'Sets' },
  { id: 'ch02', file: 'ch02-functions', title: 'The Arrow', subtitle: 'Functions' },
  { id: 'ch03', file: 'ch03-infinity', title: 'The Infinite', subtitle: 'Cantor' },
  { id: 'ch04', file: 'ch04-paradox', title: 'The Loop', subtitle: 'Paradox' },
  { id: 'ch05', file: 'ch05-godel', title: 'The Limit', subtitle: 'Gödel' },
  { id: 'ch06', file: 'ch06-categories', title: 'The Pattern', subtitle: 'Categories' },
  { id: 'ch07', file: 'ch07-functors', title: 'The Translation', subtitle: 'Functors' },
  { id: 'ch08', file: 'ch08-natural-transforms', title: 'The Coherence', subtitle: 'Natural Transformations' },
  { id: 'ch09', file: 'ch09-adjunctions', title: 'The Duality', subtitle: 'Adjunctions' },
  { id: 'ch10', file: 'ch10-monads', title: 'The Fold', subtitle: 'Monads' },
  { id: 'ch11', file: 'ch11-topology', title: 'The Shape', subtitle: 'Topology' },
  { id: 'ch12', file: 'ch12-information', title: 'The Measure', subtitle: 'Information Theory' },
  { id: 'ch13', file: 'ch13-integration', title: 'The Integration', subtitle: 'Integrated Information' },
  { id: 'ch14', file: 'ch14-blind-spot', title: 'The Blind Spot', subtitle: 'Consciousness' },
  { id: 'ch15', file: 'ch15-synthesis', title: 'The Equation', subtitle: 'Synthesis' },
]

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
    return JSON.parse(localStorage.getItem('mathesis-progress') || '{}')
  } catch { return {} }
}

function saveChapterProgress(chId) {
  const prog = getProgress()
  const updated = { ...prog, [chId]: true }
  localStorage.setItem('mathesis-progress', JSON.stringify(updated))
  updateProgressBar()
}

function getHighestUnlocked() {
  const prog = getProgress()
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (prog[CHAPTERS[i].id]) return i + 1
  }
  return 0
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
      const imported = await import(`../chapters/${chapter.file}.js?v=${Date.now()}`)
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

  const header = document.createElement('header')
  header.className = 'chapter-header'
  header.innerHTML = `
    <span class="chapter-number">Chapter ${String(idx + 1).padStart(2, '0')}</span>
    <h1 class="chapter-title">${mod.title}</h1>
    <p class="chapter-subtitle">${mod.subtitle}</p>
  `
  container.appendChild(header)

  // Hero image banner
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

  // Append container to main FIRST so child elements have proper layout
  // dimensions when createCanvas calls getBoundingClientRect().
  // main.opacity is 0 at this point so there is no visual flash.
  main.appendChild(container)

  const deferredVisuals = []

  for (const section of mod.sections) {
    const sectionEl = document.createElement('div')
    sectionEl.className = 'section'

    switch (section.type) {
      case 'content':
        sectionEl.classList.add('content-section')
        sectionEl.innerHTML = section.html
        break

      case 'visual':
        sectionEl.classList.add('visual-section')
        deferredVisuals.push({ el: sectionEl, render: section.render })
        break

      case 'exercise':
        createExercise(sectionEl, section.config)
        break

      case 'bridge':
        sectionEl.classList.add('bridge-section')
        sectionEl.innerHTML = section.html
        break

      default:
        sectionEl.innerHTML = section.html || ''
    }

    container.appendChild(sectionEl)
  }

  // Render visuals after all elements are in the DOM with proper dimensions
  for (const { el, render } of deferredVisuals) {
    if (render) render(el)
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
      const spiralAngle = t * Math.PI * 3 + Math.PI / 2
      const spiralR = 80 + t * Math.min(w, h) * 0.25
      const cx = w / 2 + Math.cos(spiralAngle) * spiralR * 0.6
      const cy = h * 0.22 + t * h * 0.6
      return {
        x: cx, y: cy,
        r: 8,
        label: ch.subtitle,
        done: !!prog[ch.id],
        id: ch.id,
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
      const alpha = a.done ? 0.4 : 0.08
      grad.addColorStop(0, `rgba(0, 240, 255, ${alpha})`)
      grad.addColorStop(1, `rgba(0, 240, 255, ${alpha * 0.5})`)
      ctx.strokeStyle = grad
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      const mx = (a.x + b.x) / 2 + Math.sin(t + i) * 15
      const my = (a.y + b.y) / 2
      ctx.quadraticCurveTo(mx, my, b.x, b.y)
      ctx.stroke()

      // Flowing particle on connection
      if (a.done) {
        const pt = ((t * 0.3 + i * 0.2) % 1)
        const px = a.x * (1 - pt) * (1 - pt) + 2 * mx * pt * (1 - pt) + b.x * pt * pt
        const py = a.y * (1 - pt) * (1 - pt) + 2 * my * pt * (1 - pt) + b.y * pt * pt
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 6)
        grd.addColorStop(0, 'rgba(0, 240, 255, 0.8)')
        grd.addColorStop(1, 'rgba(0, 240, 255, 0)')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(px, py, 6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Nodes
    hovered = -1
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      const dx = mouse.x - n.x
      const dy = mouse.y - n.y
      const isHover = Math.sqrt(dx * dx + dy * dy) < 30
      if (isHover) hovered = i

      const pulse = 1 + Math.sin(t * 2 + n.phase) * 0.15
      const r = n.r * (isHover ? 1.5 : 1) * pulse
      const alpha = n.done ? 1 : 0.25
      const color = n.done ? '#00f0ff' : '#334466'

      // Outer glow
      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4)
      grd.addColorStop(0, `rgba(0, 240, 255, ${0.3 * alpha})`)
      grd.addColorStop(1, 'rgba(0, 240, 255, 0)')
      ctx.fillStyle = grd
      ctx.beginPath()
      ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2)
      ctx.fill()

      // Core
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
      ctx.fill()

      // Label
      if (isHover || n.done) {
        ctx.fillStyle = isHover ? '#fff' : `rgba(200,200,220,${alpha * 0.7})`
        ctx.font = `${isHover ? '14' : '11'}px system-ui, sans-serif`
        ctx.textAlign = 'center'
        ctx.fillText(n.label, n.x, n.y + r + 18)
        if (isHover) {
          ctx.font = '10px system-ui'
          ctx.fillStyle = 'rgba(200,200,220,0.5)'
          ctx.fillText(`Chapter ${i + 1}`, n.x, n.y + r + 33)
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
    // Check hit immediately
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      if (Math.sqrt((mouse.x - n.x) ** 2 + (mouse.y - n.y) ** 2) < 30) {
        location.hash = CHAPTERS[i].id
        break
      }
    }
  })

  window.addEventListener('resize', resize)
  resize()
  animId = requestAnimationFrame(draw)

  // Cleanup reference for navigation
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

window.addEventListener('hashchange', () => navigate(getRoute()))
updateProgressBar()
navigate(getRoute())
