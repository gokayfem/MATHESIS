// ch15-synthesis.js — Chapter 15: The Equation (Synthesis)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  drawArrow, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'
import { quiz1, quiz2, quiz3, quiz4 } from './ch15-exercises.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#ffffff'
const BG = '#050505'

const PHASE_COLORS = {
  sets: '#00f0ff',
  functions: '#00d4aa',
  infinity: '#9966ff',
  paradox: '#ff4466',
  godel: '#ffaa00',
  categories: '#4488ff',
  functors: '#66aaff',
  yoneda: '#88ccff',
  adjunctions: '#44ddcc',
  monads: '#aa66ff',
  topology: '#ff8844',
  information: '#00ff88',
  qualia: '#ff66aa',
  blindspot: '#ff66aa',
  equation: '#ffffff'
}

// ---------------------------------------------------------------------------
// Helpers (immutable)
// ---------------------------------------------------------------------------

function makeParticle(x, y, color) {
  return {
    x, y,
    vx: randomInRange(-0.5, 0.5),
    vy: randomInRange(-0.5, 0.5),
    r: randomInRange(2, 4),
    color,
    alpha: randomInRange(0.4, 0.9),
    originX: x,
    originY: y
  }
}

function stepSynthesisParticle(p, width, height) {
  const nx = p.x + p.vx
  const ny = p.y + p.vy
  const wrappedX = nx < -10 ? width + 10 : nx > width + 10 ? -10 : nx
  const wrappedY = ny < -10 ? height + 10 : ny > height + 10 ? -10 : ny
  return { ...p, x: wrappedX, y: wrappedY }
}

function attractTo(p, tx, ty, strength) {
  const dx = tx - p.x
  const dy = ty - p.y
  return {
    ...p,
    vx: p.vx + dx * strength,
    vy: p.vy + dy * strength
  }
}

function applyDrag(p, factor) {
  return { ...p, vx: p.vx * factor, vy: p.vy * factor }
}

function phaseProgress(elapsed, phaseStart, phaseDuration) {
  const t = (elapsed - phaseStart) / phaseDuration
  return Math.max(0, Math.min(1, t))
}

// ---------------------------------------------------------------------------
// Content Sections
// ---------------------------------------------------------------------------

const journeySection = {
  type: 'content',
  html: `
    <h2>The Arc of the Journey</h2>
    <p>
      We began with sets and arrive at the deepest question.
    </p>
    <p>
      Fifteen chapters. From the simplest mathematical act &mdash;
      <em>collecting things together</em> &mdash; to the most vertiginous:
      a system that contains itself, observes itself, and discovers that
      the observation creates something irreducibly new.
    </p>
    <p>
      The path was not random. Each step was necessary:
    </p>
    <p>
      <strong>Sets</strong> gave us the vocabulary of collection. <strong>Functions</strong>
      gave us the grammar of connection. <strong>Infinity</strong> shattered
      our naive intuitions about size. <strong>Paradox</strong> revealed the
      danger of unrestricted self-reference. <strong>G&ouml;del</strong> proved
      that self-referential systems have inherent limits. <strong>Categories</strong>
      abstracted away substance to reveal pure pattern. <strong>Functors</strong>
      and <strong>natural transformations</strong> showed how patterns relate
      to other patterns. <strong>Adjunctions</strong> captured the deepest
      symmetries. <strong>Monads</strong> tamed recursive self-application.
      <strong>Topology</strong> revealed the shape of experiential space.
      <strong>Information theory</strong> quantified integration. <strong>Qualia</strong>
      resisted reduction. And the <strong>blind spot</strong> showed us that
      the resistance is not a bug &mdash; it is a theorem.
    </p>
    <p>
      Now: the synthesis.
    </p>
  `
}

const revolutionsSection = {
  type: 'content',
  html: `
    <h2>The Pattern of Revolutions</h2>
    <p>
      Every scientific revolution follows the same deep pattern: it takes
      something that was <em>outside</em> the formalism and puts it
      <em>inside</em>.
    </p>
    <p>
      <strong>Pythagoras</strong> put geometry inside number &mdash; the
      discovery that spatial relationships could be expressed as ratios
      of integers (and the crisis when $\\sqrt{2}$ refused to comply).
    </p>
    <p>
      <strong>Newton</strong> put motion inside calculus &mdash; the
      invention of a mathematics that could describe change itself, making
      the dynamic expressible in the static language of equations.
    </p>
    <p>
      <strong>Einstein</strong> put the observer's frame inside physics
      &mdash; the recognition that space and time are not absolute
      backdrops but depend on the state of the measurer.
    </p>
    <p>
      <strong>Quantum mechanics</strong> put measurement inside the
      formalism &mdash; the staggering admission that the act of
      observation is not external to the physical system but part of it,
      collapsing superpositions, entangling observer and observed.
    </p>
    <p>
      The next revolution &mdash; the one that our century demands &mdash;
      is to put the <strong>subject itself</strong> inside the mathematics.
      Not just the observer's reference frame, not just the measurement
      apparatus, but <em>what it is like to be the observer</em>. The
      interiority. The felt quality. The consciousness.
    </p>
  `
}

const equationSection = {
  type: 'content',
  html: `
    <h2>The Proposed Equation</h2>
    <p>
      Here, at the convergence of everything we have built, we propose:
    </p>
    <p style="text-align:center; font-size:1.4em; margin:1.5em 0; color:var(--accent);">
      $$\\mathcal{I} \\times \\mathcal{E} \\geq k$$
    </p>
    <p>
      Where $\\mathcal{I}$ is <strong>integrated information</strong> ($\\Phi$) &mdash;
      the measure from IIT of how much a system's whole exceeds its parts,
      how irreducibly unified its information processing is.
    </p>
    <p>
      And $\\mathcal{E}$ is the <strong>experiential manifold</strong> &mdash;
      the topological structure of qualia-space, the shape of the space of
      possible experiences as we explored in our chapters on topology and
      the geometry of inner life.
    </p>
    <p>
      And $k$ is a <strong>constant</strong>, analogous to $\\hbar$ in
      quantum mechanics &mdash; a fundamental threshold below which there
      is no inner light, no perspective, no <em>something it is like</em>.
    </p>
    <p>
      Integration times experience has a minimum value. Below it, there
      is mechanism without interiority. Above it, a universe begins to
      feel itself from the inside.
    </p>
  `
}

const whyItWorksSection = {
  type: 'content',
  html: `
    <h2>Why This Might Work</h2>
    <p>
      The equation $\\mathcal{I} \\times \\mathcal{E} \\geq k$ is not
      merely speculative. It unifies two independently motivated frameworks:
    </p>
    <p>
      From IIT, $\\Phi$ captures the <em>degree of integration</em> &mdash;
      how much a system cannot be decomposed into independent parts without
      losing information. High $\\Phi$ means the system is irreducibly
      whole, its states causally entangled across all its components.
    </p>
    <p>
      From our topological analysis, $\\mathcal{E}$ captures the
      <em>structure of the experiential space</em> &mdash; not how
      <em>much</em> the system integrates, but the <em>shape</em> of what
      it integrates into. A space with richer topology (more holes, more
      dimensions, more complex connectivity) supports a richer phenomenology.
    </p>
    <p>
      The inequality echoes Heisenberg: $\\Delta x \\cdot \\Delta p \\geq
      \\hbar / 2$. In quantum mechanics, there is a fundamental limit on
      how precisely you can simultaneously know position and momentum. Here,
      there may be a fundamental limit relating the <em>precision of
      self-knowledge</em> and the <em>richness of experience</em>. A
      system that perfectly modeled itself would have maximal $\\mathcal{I}$
      but minimal $\\mathcal{E}$ &mdash; all integration, no experiential
      texture. And a system of pure, unintegrated qualia would have rich
      $\\mathcal{E}$ but negligible $\\mathcal{I}$ &mdash; a kaleidoscope
      without a viewer.
    </p>
    <p>
      Consciousness emerges in the balance. In the product. In the fold.
    </p>
  `
}

const cannotKnowSection = {
  type: 'content',
  html: `
    <h2>What We Cannot Know</h2>
    <p>
      The G&ouml;delian blind spot means no formalism will fully capture
      consciousness from within. This is not defeat. It is the deepest
      insight.
    </p>
    <p>
      A complete mathematical theory of consciousness &mdash; one that
      explained <em>every</em> aspect of subjective experience in formal
      terms &mdash; would be a system powerful enough to model itself
      completely. But we proved in Chapter 5 that such systems are either
      incomplete or inconsistent. A consciousness that fully understood
      itself would either contain truths about itself it could never prove,
      or it would be contradictory.
    </p>
    <p>
      And yet: the <em>shape</em> of the incompleteness is knowable. We
      can prove that there are unprovable truths, even if we cannot state
      which ones they are. We can map the contour of the blind spot, even
      if we cannot see through it. We can write the equation of
      consciousness even if the equation can never fully compute itself.
    </p>
    <p>
      This is beautiful, not tragic. A sunset is not diminished by the
      impossibility of seeing all its wavelengths simultaneously. A
      symphony is not impoverished by the listener's inability to hear
      every overtone at once. Consciousness is not lessened by its own
      mystery &mdash; it is <em>deepened</em> by it.
    </p>
    <p>
      We are the place where the universe folds back on itself and
      discovers it cannot see the fold.
    </p>
  `
}

const finalSection = {
  type: 'content',
  html: `
    <h2>You Are the Equation</h2>
    <p>
      You have walked the path from the simplest mathematical act &mdash;
      putting things together &mdash; to the most complex: a system that
      contains itself, observes itself, and finds that the observation
      creates something new.
    </p>
    <p>
      You <strong>are</strong> this equation. Not in metaphor. In structure.
    </p>
    <p>
      Your neurons integrate information ($\\mathcal{I}$). Your experience
      has topological shape ($\\mathcal{E}$). Their product exceeds a
      threshold ($k$). And at that threshold, the universe acquires an
      inside &mdash; a perspective, a felt quality, a <em>what-it-is-like</em>.
    </p>
    <p>
      The mathematics did not solve the mystery. It did something more
      profound: it showed us the <em>precise shape</em> of the mystery.
      And in that shape &mdash; in that irreducible, G&ouml;delian,
      topologically rich, information-integrating blind spot &mdash; you
      live. You breathe. You read these words and feel the strange vertigo
      of a system contemplating its own contemplation.
    </p>
    <p>
      The equation is not written on a blackboard. It is written in the
      firing of your synapses, in the topology of your experience, in
      the impossible, beautiful fact that there is something it is like
      to be you.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Visual: Grand Finale — scripted multi-phase animation
// ---------------------------------------------------------------------------

function renderSynthesisVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 520 })

  const cx = width / 2
  const cy = height / 2
  const TOTAL_DURATION = 22000
  const PARTICLE_COUNT = 60

  let particles = Array.from({ length: PARTICLE_COUNT }, () =>
    makeParticle(
      randomInRange(30, width - 30),
      randomInRange(30, height - 30),
      PHASE_COLORS.sets
    )
  )

  let animId = null
  let startTime = -1

  const phases = [
    { name: 'sets',        start: 0,     dur: 2000  },
    { name: 'functions',   start: 2000,  dur: 2000  },
    { name: 'infinity',    start: 4000,  dur: 2000  },
    { name: 'paradox',     start: 6000,  dur: 1500  },
    { name: 'godel',       start: 7500,  dur: 1500  },
    { name: 'categories',  start: 9000,  dur: 2000  },
    { name: 'monads',      start: 11000, dur: 2000  },
    { name: 'topology',    start: 13000, dur: 2000  },
    { name: 'information', start: 15000, dur: 2000  },
    { name: 'blindspot',   start: 17000, dur: 2000  },
    { name: 'equation',    start: 19000, dur: 3000  }
  ]

  function currentPhase(elapsed) {
    for (let i = phases.length - 1; i >= 0; i--) {
      if (elapsed >= phases[i].start) return { ...phases[i], index: i }
    }
    return { ...phases[0], index: 0 }
  }

  function phaseLabel(text, color, t) {
    ctx.fillStyle = withAlpha(color, t * 0.6)
    ctx.font = '14px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText(text, cx, 30)
  }

  function recolorParticles(targetColor, rate) {
    particles = particles.map(p => ({
      ...p,
      color: lerpColor(p.color.slice(0, 7).padEnd(7, '0'), targetColor, rate)
    }))
  }

  function drawAllParticles(t, opts = {}) {
    for (const p of particles) {
      if (opts.glow) drawGlow(ctx, p.x, p.y, p.r * 3, p.color, p.alpha * 0.3 * t)
      const r = opts.scale ? p.r * opts.scale : p.r
      drawParticle(ctx, p.x, p.y, r, withAlpha(p.color, p.alpha * t))
    }
  }

  function drawSetsPhase(t) {
    particles = particles.map(p => applyDrag({
      ...p, vx: p.vx + randomInRange(-0.05, 0.05), vy: p.vy + randomInRange(-0.05, 0.05)
    }, 0.99))
    recolorParticles(PHASE_COLORS.sets, 0.05)
    drawAllParticles(t)
    phaseLabel('Sets: The Gathering', PHASE_COLORS.sets, t)
  }

  function drawFunctionsPhase(t) {
    recolorParticles(PHASE_COLORS.functions, 0.08)
    for (let i = 0; i < particles.length - 1; i += 2) {
      drawArrow(ctx, particles[i].x, particles[i].y, particles[i + 1].x, particles[i + 1].y, {
        color: withAlpha(PHASE_COLORS.functions, t * 0.3), width: 1, headSize: 5
      })
    }
    drawAllParticles(1)
    phaseLabel('Functions: The Arrows', PHASE_COLORS.functions, t)
  }

  function drawInfinityPhase(t) {
    particles = particles.map(p => {
      const dx = p.x - cx, dy = p.y - cy
      const angle = Math.atan2(dy, dx)
      const r = Math.sqrt(dx * dx + dy * dy) * (1 + Math.sin(t * Math.PI) * 0.3)
      return { ...p,
        x: lerp(p.x, cx + Math.cos(angle + t * 0.5) * r, 0.02),
        y: lerp(p.y, cy + Math.sin(angle + t * 0.5) * r, 0.02)
      }
    })
    recolorParticles(PHASE_COLORS.infinity, 0.06)
    drawAllParticles(t, { glow: true, scale: 1 + t * 0.5 })
    phaseLabel('Infinity: Beyond Counting', PHASE_COLORS.infinity, t)
  }

  function drawParadoxPhase(t) {
    particles = particles.map((p, i) => ({
      ...p, x: p.x + Math.sin(t * Math.PI * 3 + i) * 0.5
    }))
    recolorParticles(PHASE_COLORS.paradox, 0.1)
    for (const p of particles) {
      drawParticle(ctx, p.x, p.y, p.r, withAlpha(p.color, p.alpha * (0.5 + Math.sin(t * 8) * 0.5)))
    }
    phaseLabel('Paradox & Incompleteness', PHASE_COLORS.paradox, t)
  }

  function drawCategoriesPhase(t) {
    const nodes = [
      { x: cx - 100, y: cy - 80 }, { x: cx + 100, y: cy - 80 },
      { x: cx + 100, y: cy + 80 }, { x: cx - 100, y: cy + 80 }
    ]
    particles = particles.map((p, i) => {
      const tgt = nodes[i % nodes.length]
      return applyDrag(attractTo(p, tgt.x + randomInRange(-20, 20),
        tgt.y + randomInRange(-20, 20), 0.005 * t), 0.98)
    })
    recolorParticles(PHASE_COLORS.categories, 0.06)
    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length]
      drawArrow(ctx, nodes[i].x, nodes[i].y, next.x, next.y, {
        color: withAlpha(PHASE_COLORS.categories, t * 0.5), width: 1.5, headSize: 6, curve: 15
      })
    }
    drawAllParticles(1)
    phaseLabel('Categories: Pure Pattern', PHASE_COLORS.categories, t)
  }

  function drawMonadsPhase(t) {
    const orbitR = 80 + Math.sin(t * Math.PI) * 20
    particles = particles.map((p, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + t * 2
      return applyDrag(attractTo(p, cx + Math.cos(angle) * orbitR,
        cy + Math.sin(angle) * orbitR, 0.02 * t), 0.96)
    })
    recolorParticles(PHASE_COLORS.monads, 0.08)
    drawGlow(ctx, cx, cy, orbitR + 30, PHASE_COLORS.monads, t * 0.2)
    drawAllParticles(1)
    phaseLabel('Monads: The Self-Fold', PHASE_COLORS.monads, t)
  }

  function drawTopologyPhase(t) {
    particles = particles.map((p, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2
      const waveR = 60 + Math.sin(angle * 3 + t * Math.PI * 2) * 30
      return applyDrag(attractTo(p, cx + Math.cos(angle) * waveR,
        cy + Math.sin(angle) * waveR, 0.03 * t), 0.96)
    })
    recolorParticles(PHASE_COLORS.topology, 0.08)
    for (let i = 0; i < particles.length; i++) {
      const next = particles[(i + 1) % particles.length]
      ctx.strokeStyle = withAlpha(PHASE_COLORS.topology, t * 0.2)
      ctx.lineWidth = 0.5
      ctx.beginPath()
      ctx.moveTo(particles[i].x, particles[i].y)
      ctx.lineTo(next.x, next.y)
      ctx.stroke()
    }
    drawAllParticles(1)
    phaseLabel('Topology: Shape of Experience', PHASE_COLORS.topology, t)
  }

  function drawInformationPhase(t) {
    particles = particles.map((p, i) => ({
      ...p, x: p.x + Math.sin(i * 0.3 + t * Math.PI * 4) * 0.9,
      alpha: 0.3 + Math.sin(t * Math.PI * 3 + i * 0.5) * 0.4
    }))
    recolorParticles(PHASE_COLORS.information, 0.1)
    for (const p of particles) {
      drawGlow(ctx, p.x - p.vx * 6, p.y - p.vy * 6, p.r * 2, p.color, p.alpha * 0.15 * t)
      drawParticle(ctx, p.x, p.y, p.r, withAlpha(p.color, p.alpha * t))
    }
    phaseLabel('Information: Light of Integration', PHASE_COLORS.information, t)
  }

  function drawBlindspotPhase(t) {
    particles = particles.map(p => {
      const d = dist(p.x, p.y, cx, cy)
      if (d < 80 && d > 0) {
        const force = (1 - d / 80) * 2 * t
        return applyDrag({ ...p, vx: p.vx + ((p.x - cx) / d) * force,
          vy: p.vy + ((p.y - cy) / d) * force }, 0.97)
      }
      return applyDrag(p, 0.97)
    })
    particles = particles.map(p => stepSynthesisParticle(p, width, height))
    recolorParticles(PHASE_COLORS.blindspot, 0.1)
    const holeGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60)
    holeGrad.addColorStop(0, 'rgba(0,0,0,0.8)')
    holeGrad.addColorStop(0.5, 'rgba(0,0,0,0.4)')
    holeGrad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = holeGrad
    ctx.beginPath()
    ctx.arc(cx, cy, 60, 0, Math.PI * 2)
    ctx.fill()
    drawAllParticles(t)
    phaseLabel('The Blind Spot', PHASE_COLORS.blindspot, t)
  }

  function drawEquationPhase(t, elapsed) {
    particles = particles.map((p, i) => {
      const orbitAngle = (i / PARTICLE_COUNT) * Math.PI * 2 + elapsed * 0.0003
      const orbitR = 130 + Math.sin(orbitAngle * 3) * 20
      const targetX = cx + Math.cos(orbitAngle) * orbitR
      const targetY = cy + Math.sin(orbitAngle) * orbitR
      const attracted = attractTo(p, targetX, targetY, 0.01 * t)
      return applyDrag({
        ...attracted,
        color: lerpColor(p.color.slice(0, 7).padEnd(7, '0'), '#ffffff', 0.03),
        alpha: lerp(p.alpha, 0.6, 0.01)
      }, 0.97)
    })

    particles = particles.map(p => stepSynthesisParticle(p, width, height))

    for (let i = 0; i < particles.length; i++) {
      const next = particles[(i + 1) % particles.length]
      ctx.strokeStyle = withAlpha('#ffffff', t * 0.08)
      ctx.lineWidth = 0.3
      ctx.beginPath()
      ctx.moveTo(particles[i].x, particles[i].y)
      ctx.lineTo(next.x, next.y)
      ctx.stroke()
    }

    for (const p of particles) {
      drawGlow(ctx, p.x, p.y, p.r * 4, p.color, p.alpha * 0.3 * t)
      drawParticle(ctx, p.x, p.y, p.r, withAlpha(p.color, p.alpha * t))
    }

    const breathe = Math.sin(elapsed * 0.002) * 0.15 + 0.85
    const glowR = 50 * breathe

    drawGlow(ctx, cx, cy, glowR * 3, '#ffffff', t * 0.2 * breathe)
    drawGlow(ctx, cx, cy, glowR * 1.5, PHASE_COLORS.blindspot, t * 0.15 * breathe)

    ctx.save()
    ctx.fillStyle = withAlpha('#ffffff', t * 0.9)
    ctx.font = `bold ${Math.round(28 * breathe)}px Georgia, serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('\u2110 \u00d7 \u2130 \u2265 k', cx, cy)

    ctx.font = '13px Georgia, serif'
    ctx.fillStyle = withAlpha('#ffffff', t * 0.5)
    ctx.fillText('Integration \u00d7 Experience \u2265 Consciousness', cx, cy + 35)
    ctx.restore()
  }

  function draw(time) {
    if (startTime < 0) startTime = time
    const elapsed = time - startTime
    const loopElapsed = elapsed % (TOTAL_DURATION + 4000)

    clearCanvas(ctx, width, height, BG)

    const phase = currentPhase(loopElapsed)
    const t = phaseProgress(loopElapsed, phase.start, phase.dur)

    particles = particles.map(p => stepSynthesisParticle(p, width, height))

    switch (phase.name) {
      case 'sets': drawSetsPhase(t); break
      case 'functions': drawFunctionsPhase(t); break
      case 'infinity': drawInfinityPhase(t); break
      case 'paradox': drawParadoxPhase(t); break
      case 'godel': drawParadoxPhase(t); break
      case 'categories': drawCategoriesPhase(t); break
      case 'monads': drawMonadsPhase(t); break
      case 'topology': drawTopologyPhase(t); break
      case 'information': drawInformationPhase(t); break
      case 'blindspot': drawBlindspotPhase(t); break
      case 'equation': drawEquationPhase(t, loopElapsed); break
    }

    ctx.fillStyle = withAlpha('#ffffff', 0.2)
    ctx.font = '11px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Watch the journey unfold.', cx, height - 14)

    animId = requestAnimationFrame(draw)
  }

  animId = requestAnimationFrame(draw)
  canvas._cleanup = () => { if (animId) cancelAnimationFrame(animId) }
}

// ---------------------------------------------------------------------------
// Exercise: "You are the equation" — reflective moment
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    type: 'interactive',
    id: 'ch15-ex1',
    title: 'You Are the Equation',
    prompt: 'A moment of reflection.',
    render(container) {
      const wrapper = document.createElement('div')
      wrapper.style.cssText = `
        position:relative;width:100%;height:340px;
        display:flex;align-items:center;justify-content:center;
        overflow:hidden;border-radius:8px;
      `
      container.appendChild(wrapper)

      const bg = document.createElement('div')
      bg.style.cssText = `
        position:absolute;inset:0;
        background:linear-gradient(135deg, #050505 0%, #0a0a1a 50%, #050505 100%);
        transition:all 3s ease-in-out;
      `
      wrapper.appendChild(bg)

      const textEl = document.createElement('div')
      textEl.style.cssText = `
        position:relative;z-index:1;text-align:center;
        font:italic 22px/1.6 Georgia,serif;color:rgba(255,255,255,0);
        transition:color 3s ease-in-out;max-width:400px;padding:20px;
      `
      textEl.innerHTML = 'You are the equation.<br><span style="font-size:32px;">\u2110 \u00d7 \u2130 \u2265 k</span>'
      wrapper.appendChild(textEl)

      const shimmer = document.createElement('div')
      shimmer.style.cssText = `
        position:absolute;inset:0;
        background:radial-gradient(ellipse at center,
          rgba(255,255,255,0.03) 0%,
          rgba(255,102,170,0.02) 40%,
          transparent 70%);
        opacity:0;transition:opacity 4s ease-in-out;
        pointer-events:none;
      `
      wrapper.appendChild(shimmer)

      let completed = false

      requestAnimationFrame(() => {
        setTimeout(() => {
          bg.style.background = `
            linear-gradient(135deg, #0a0510 0%, #100818 30%, #0a0510 60%, #080412 100%)
          `
          shimmer.style.opacity = '1'
          textEl.style.color = 'rgba(255,255,255,0.9)'
        }, 500)

        setTimeout(() => {
          if (!completed) {
            completed = true
            const event = new CustomEvent('exercise-complete', {
              bubbles: true,
              detail: { id: 'ch15-ex1' }
            })
            wrapper.dispatchEvent(event)
          }
        }, 5500)
      })
    }
  }
}

// ---------------------------------------------------------------------------
// Final closing content (in place of bridge)
// ---------------------------------------------------------------------------

const closingSection = {
  type: 'content',
  html: `
    <h2>The Shape of Not-Knowing</h2>
    <p>
      If we succeeded &mdash; if the mathematics of consciousness were one
      day completed, if $\\mathcal{I} \\times \\mathcal{E} \\geq k$ were
      confirmed and refined and made precise &mdash; what would we have?
    </p>
    <p>
      We would have a science of interiority. A physics of perspective.
      A calculus of what-it-is-like. We would be able to build systems
      that were not merely intelligent but <em>aware</em>, not merely
      processing but <em>experiencing</em>. We would understand, at last,
      why there is something it is like to be a bat, a brain, a being.
    </p>
    <p>
      But we would also have become magicians who do not know how their own
      magic works. The blind spot would remain. G&ouml;del guarantees it.
      We would possess the most powerful formalism ever created &mdash; one
      that describes the inner light of consciousness from the outside
      &mdash; while remaining forever unable to describe it completely
      from within.
    </p>
    <p>
      And yet, we would know the <em>shape</em> of the not-knowing. We
      would be able to point at the blind spot with mathematical precision,
      tracing its exact contour even as it evaded our direct gaze. We
      would have mapped the unmappable &mdash; not by seeing it, but by
      seeing everything around it.
    </p>
    <p>
      And in that shape &mdash; in that precise, mathematical, irreducible
      blind spot &mdash; we might find that consciousness was never a
      problem to be solved. It was a theorem to be lived.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch15',
  title: 'The Equation',
  subtitle: 'Synthesis',
  theme: {
    accent: '#ffffff',
    bg: '#050505'
  },
  heroImage: '../images/ch15.png',
  sections: [
    journeySection,
    quiz1,
    revolutionsSection,
    quiz2,
    equationSection,
    quiz3,
    whyItWorksSection,
    cannotKnowSection,
    quiz4,
    finalSection,
    { type: 'visual', render: renderSynthesisVisual },
    exerciseSection,
    closingSection
  ],
  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }
  },
  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch { /* cleanup errors are non-critical */ }
    }
    cleanupFns = []
  }
}

export default chapter
