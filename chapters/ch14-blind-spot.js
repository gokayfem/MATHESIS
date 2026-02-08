// ch14-blind-spot.js — Chapter 14: The Blind Spot (Consciousness)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  drawArrow, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'
import { quiz1, quiz2, quiz3, quiz4 } from './ch14-exercises.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#ff66aa'
const BG = '#050505'
const MIRROR_COLOR = '#8844cc'
const GHOST_COLOR = '#ff99cc'

// ---------------------------------------------------------------------------
// Helpers (immutable)
// ---------------------------------------------------------------------------

function makeFleeingParticle(width, height) {
  return {
    x: randomInRange(40, width - 40),
    y: randomInRange(40, height - 40),
    vx: randomInRange(-0.4, 0.4),
    vy: randomInRange(-0.4, 0.4),
    r: randomInRange(2, 4),
    alpha: randomInRange(0.3, 0.8),
    baseAlpha: randomInRange(0.3, 0.8)
  }
}

function fleeFrom(particle, mx, my, radius, strength) {
  const d = dist(particle.x, particle.y, mx, my)
  if (d < radius && d > 0) {
    const force = (1 - d / radius) * strength
    const dx = (particle.x - mx) / d
    const dy = (particle.y - my) / d
    return {
      ...particle,
      vx: particle.vx + dx * force,
      vy: particle.vy + dy * force
    }
  }
  return particle
}

function applyDrag(particle, factor) {
  return {
    ...particle,
    vx: particle.vx * factor,
    vy: particle.vy * factor
  }
}

function wrapBounds(particle, width, height, margin) {
  const x = particle.x < -margin ? width + margin :
    particle.x > width + margin ? -margin : particle.x
  const y = particle.y < -margin ? height + margin :
    particle.y > height + margin ? -margin : particle.y
  return { ...particle, x, y }
}

function stepParticle(particle, width, height) {
  const moved = {
    ...particle,
    x: particle.x + particle.vx,
    y: particle.y + particle.vy
  }
  const dragged = applyDrag(moved, 0.995)
  return wrapBounds(dragged, width, height, 20)
}

// ---------------------------------------------------------------------------
// Content Sections
// ---------------------------------------------------------------------------

const insideProblemSection = {
  type: 'content',
  html: `
    <h2>The Inside Problem</h2>
    <p>
      You are the one thing in the universe you cannot see.
    </p>
    <p>
      A fish cannot see water. It is too close, too everywhere, too
      constitutive of the fish's entire mode of being. An eye cannot see
      itself &mdash; it can see <em>images</em> of itself in mirrors, but
      never the original, never the seeing organ in the act of seeing. And
      consciousness? Consciousness cannot fully observe consciousness.
    </p>
    <p>
      This is not a failure of effort or technology. It is structural. The
      instrument of observation is the very thing we wish to observe. We are
      trying to use a flashlight to illuminate the flashlight itself, to
      catch the hand that is doing the catching, to step outside the room
      when the room is the totality of what we are.
    </p>
    <p>
      Every philosophical tradition encounters this wall. The Vedantists
      called it <em>neti neti</em> &mdash; "not this, not this" &mdash;
      the realization that the self cannot be found among the objects of
      experience because it is the <em>subject</em> of experience. The
      phenomenologists spoke of the <em>transcendental ego</em> that
      constitutes all experience but can never itself become an object
      within experience.
    </p>
  `
}

const measurementSection = {
  type: 'content',
  html: `
    <h2>The Measurement Problem of the Mind</h2>
    <p>
      Every attempt to observe your own awareness changes it. The moment
      you turn attention inward, you become aware <em>of</em> being aware,
      creating a new state that was not part of the original observation.
      The act of measurement produces the very phenomenon it seeks to
      measure.
    </p>
    <p>
      Consider: right now, you are reading these words. You are having an
      experience. Now try to observe that experience directly. Notice what
      happens: the experience of reading transforms into the experience of
      <em>observing yourself reading</em>. The original state has vanished,
      replaced by a meta-state that includes the observation. You can never
      catch the pre-reflective moment, because the catching <em>is</em>
      the reflection.
    </p>
    <p>
      This is G&ouml;del's incompleteness theorem applied to the mind. Any
      formal system powerful enough to express arithmetic contains truths
      it cannot prove &mdash; statements that are true but unprovable from
      within the system. Consciousness, understood as a self-modeling
      system, faces an analogous limit: it can model the world, it can
      model itself modeling the world, but it cannot produce a complete
      model of itself-producing-the-model without entering an infinite
      regress.
    </p>
    <p>
      The measurement changes the measured. The proof cannot prove itself.
      The map that includes the mapmaker must leave something out.
    </p>
  `
}

const recursiveTrapSection = {
  type: 'content',
  html: `
    <h2>The Recursive Trap</h2>
    <p>
      Watch what happens when you try:
    </p>
    <p style="text-align:center; font-size:1.1em; line-height:2; color:var(--accent);">
      "I am aware"<br>
      "I am aware that I am aware"<br>
      "I am aware that I am aware that I am aware"<br>
      "I am aware that I am aware that I am aware that I am aware"<br>
      $\\vdots$
    </p>
    <p>
      Each level of self-reflection generates a new level to reflect upon.
      The tower ascends without limit. You can never reach the top because
      every rung you step on creates a new rung above it. This is the
      recursive trap of consciousness &mdash; a system that, in the very
      act of completing its self-description, generates new material that
      the description must include.
    </p>
    <p>
      But recall the monad $\\mu$ from Chapter 10 &mdash; the operation that
      collapses nested layers into one: $\\mu: T(T(X)) \\to T(X)$. The monad
      does not eliminate the recursion; it <em>tames</em> it. It says: the
      tower of self-reference does not need to be climbed all the way up.
      There is a flattening, a natural collapse, that makes the infinite
      regress finitely manageable. Consciousness might not solve the
      recursion. It might <em>monadically absorb</em> it.
    </p>
  `
}

const hiddennessSection = {
  type: 'content',
  html: `
    <h2>Layers of Hiddenness</h2>
    <p>
      The blind spot is not a single lacuna. It pervades every dimension of
      inner life:
    </p>
    <p style="line-height:2.2; font-size:1.05em;">
      The <strong>seer</strong> cannot see itself seeing.<br>
      The <strong>thinker</strong> cannot think the thought that is thinking.<br>
      The <strong>experiencer</strong> cannot experience the experiencing.<br>
      The <strong>knower</strong> cannot know the knowing.<br>
      <strong>Being</strong> cannot be the being that it is.
    </p>
    <p>
      At every level, the very capacity that makes the activity possible
      withdraws from the activity's reach. Sight is invisible. Thought is
      unthinkable (as a direct object of itself). Experience is
      inexperienceable in its own terms. The condition of possibility for
      any act of awareness is precisely what that act of awareness
      cannot access.
    </p>
    <p>
      This is why introspection always feels slightly incomplete, why the
      most intimate aspects of your being &mdash; the raw fact that you
      <em>are</em> &mdash; remain the most elusive. You can describe what
      you see, what you feel, what you think. But you cannot step behind
      the seeing, the feeling, the thinking, to find the one who sees,
      feels, thinks. That one is always already behind you, constituting
      the very perspective from which you look.
    </p>
  `
}

const structureSection = {
  type: 'content',
  html: `
    <h2>The Structure, Not the Failure</h2>
    <p>
      This is not a failure of consciousness. It is its <strong>structure</strong>.
    </p>
    <p>
      G&ouml;del showed that any sufficiently powerful formal system &mdash;
      one capable of encoding arithmetic and thereby referring to its own
      statements &mdash; necessarily contains truths it cannot prove. The
      system is not broken. The incompleteness is a <em>theorem</em>, a
      rigorously established mathematical fact about the architecture of
      self-reference.
    </p>
    <p>
      The blind spot of consciousness is the experiential analog of
      G&ouml;del's incompleteness. A system with no blind spot &mdash; one
      that could perfectly and completely observe itself &mdash; would be
      either trivial (too simple to generate interesting self-reference)
      or inconsistent (contradicting itself in the manner of Russell's
      paradox). The blind spot is not an imperfection to be engineered
      away. It is the <em>mathematical price of interiority</em>.
    </p>
    <p>
      $$\\text{Self-reference} + \\text{Consistency} \\implies \\text{Incompleteness}$$
    </p>
    <p>
      This is the deepest equation of the mind. To be a consistent
      self-aware system is to have aspects of yourself that you cannot
      fully access from within. The blind spot is what <em>makes</em> you
      a perspective rather than a process, a subject rather than an
      object, a someone rather than a something.
    </p>
  `
}

const escapeSection = {
  type: 'content',
  html: `
    <h2>The View from Outside</h2>
    <p>
      Is there an escape? Not from within &mdash; that much G&ouml;del has
      settled. But perhaps from without.
    </p>
    <p>
      Machine learning constructs models of human cognition from the
      outside, tracing the statistical shadows of thought without needing
      to <em>be</em> the thinking. Formal mathematics can describe the
      structure of self-referential systems even when those systems cannot
      describe themselves completely. And art &mdash; music, painting,
      poetry &mdash; approaches the blind spot not by explaining it but by
      <em>evoking</em> it, creating experiences that gesture toward what
      cannot be directly said.
    </p>
    <p>
      Perhaps the blind spot can be <em>triangulated</em> &mdash; seen not
      directly, but through its effects, its shape, the way it bends the
      light of everything around it. Like a black hole, invisible in itself
      but perfectly delineable by its gravitational signature. We cannot
      see the observer, but we can map the precise contour of its
      invisibility.
    </p>
    <p>
      The equation $\\mathcal{I} \\times \\mathcal{E} \\geq k$ that we will
      meet in the next chapter may be exactly this: not a formula that
      captures consciousness from within, but one that traces the shape
      of the fold where the universe bends back to look at itself.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Visual: The Blind Spot — particles that flee, a broken mirror
// ---------------------------------------------------------------------------

function renderBlindSpotVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 500 })

  const PARTICLE_COUNT = 80
  const FLEE_RADIUS = 120
  const FLEE_STRENGTH = 0.8
  const MIRROR_RADIUS = 60
  const FACE_GATHER_DELAY = 3000

  let particles = Array.from({ length: PARTICLE_COUNT }, () =>
    makeFleeingParticle(width, height)
  )

  let mouseX = width / 2
  let mouseY = height / 2
  let mouseActive = false
  let lastMoveTime = Date.now()
  let animId = null
  let startTime = -1
  let mouseHistory = []

  const textFragments = [
    'Who is looking?',
    'Can you catch yourself?',
    'The observer observes everything except...',
    'Where are you in all of this?',
    'Turn the eye inward.',
    'The hand that grasps cannot grasp itself.'
  ]

  let currentText = { text: '', alpha: 0, x: 0, y: 0, birth: 0 }

  const facePoints = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2
    const rx = 40 + (i < 10 ? Math.sin(angle * 3) * 8 : 0)
    const ry = 50 + (i < 10 ? Math.cos(angle * 2) * 6 : 0)
    return {
      x: width / 2 + Math.cos(angle) * rx,
      y: height / 2 + Math.sin(angle) * ry
    }
  })

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { mx: clientX - rect.left, my: clientY - rect.top }
  }

  canvas.addEventListener('mousemove', e => {
    const { mx, my } = getCanvasPos(e)
    mouseX = mx
    mouseY = my
    mouseActive = true
    lastMoveTime = Date.now()
    mouseHistory = [...mouseHistory.slice(-10), { x: mx, y: my, t: Date.now() }]
  })

  canvas.addEventListener('mouseleave', () => {
    mouseActive = false
  })

  canvas.addEventListener('touchmove', e => {
    e.preventDefault()
    const { mx, my } = getCanvasPos(e)
    mouseX = mx
    mouseY = my
    mouseActive = true
    lastMoveTime = Date.now()
    mouseHistory = [...mouseHistory.slice(-10), { x: mx, y: my, t: Date.now() }]
  }, { passive: false })

  canvas.addEventListener('touchend', () => {
    mouseActive = false
  })

  function spawnText(time) {
    if (currentText.alpha > 0.05) return
    if (Math.random() > 0.003) return
    const idx = Math.floor(Math.random() * textFragments.length)
    currentText = {
      text: textFragments[idx],
      alpha: 1,
      x: randomInRange(80, width - 80),
      y: randomInRange(60, height - 60),
      birth: time
    }
  }

  function drawMirrorRegion(time) {
    const cx = width / 2
    const cy = height / 2
    const pulse = Math.sin(time * 0.001) * 0.15 + 0.85

    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, MIRROR_RADIUS * pulse, 0, Math.PI * 2)
    ctx.clip()

    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, MIRROR_RADIUS)
    gradient.addColorStop(0, withAlpha(MIRROR_COLOR, 0.15))
    gradient.addColorStop(0.6, withAlpha(MIRROR_COLOR, 0.08))
    gradient.addColorStop(1, withAlpha(MIRROR_COLOR, 0))
    ctx.fillStyle = gradient
    ctx.fillRect(cx - MIRROR_RADIUS, cy - MIRROR_RADIUS,
      MIRROR_RADIUS * 2, MIRROR_RADIUS * 2)

    const delay = 400
    const historyIdx = mouseHistory.findIndex(h => Date.now() - h.t > delay)
    if (historyIdx >= 0) {
      const old = mouseHistory[historyIdx]
      const offsetX = (old.x - cx) * 0.3 + cx
      const offsetY = (old.y - cy) * 0.3 + cy
      const distort = Math.sin(time * 0.002) * 5

      drawGlow(ctx, offsetX + distort, offsetY - distort, 12, GHOST_COLOR, 0.4)
      drawParticle(ctx, offsetX + distort, offsetY - distort, 3, GHOST_COLOR)
    }

    ctx.strokeStyle = withAlpha(MIRROR_COLOR, 0.2 + Math.sin(time * 0.0015) * 0.1)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(cx, cy, MIRROR_RADIUS * pulse, 0, Math.PI * 2)
    ctx.stroke()

    ctx.restore()
  }

  function draw(time) {
    if (startTime < 0) startTime = time
    const elapsed = time - startTime

    clearCanvas(ctx, width, height, BG)

    const timeSinceMove = Date.now() - lastMoveTime
    const gathering = mouseActive === false || timeSinceMove > FACE_GATHER_DELAY

    particles = particles.map((p, i) => {
      let updated = { ...p }

      if (gathering && i < facePoints.length) {
        const target = facePoints[i]
        const gatherStrength = Math.min(1, (timeSinceMove - FACE_GATHER_DELAY) / 2000)
        if (gatherStrength > 0) {
          updated = {
            ...updated,
            vx: lerp(updated.vx, (target.x - updated.x) * 0.02, gatherStrength),
            vy: lerp(updated.vy, (target.y - updated.y) * 0.02, gatherStrength)
          }
        }
      }

      if (mouseActive) {
        updated = fleeFrom(updated, mouseX, mouseY, FLEE_RADIUS, FLEE_STRENGTH)
      }

      return stepParticle(updated, width, height)
    })

    drawMirrorRegion(elapsed)

    for (const p of particles) {
      const d = mouseActive ? dist(p.x, p.y, mouseX, mouseY) : 999
      const proximity = mouseActive ? Math.max(0, 1 - d / 200) : 0
      const color = lerpColor(ACCENT, '#ffffff', proximity * 0.6)
      const glowSize = p.r * 2 + proximity * 6

      drawGlow(ctx, p.x, p.y, glowSize, color, p.alpha * 0.4)
      ctx.fillStyle = withAlpha(color, p.alpha)
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }

    spawnText(elapsed)
    if (currentText.alpha > 0.01) {
      const age = elapsed - currentText.birth
      const fadeAlpha = age < 1000 ? easeInOut(age / 1000) :
        age < 3000 ? 1 :
          Math.max(0, 1 - (age - 3000) / 1500)

      ctx.save()
      ctx.fillStyle = withAlpha('#ffffff', fadeAlpha * 0.7)
      ctx.font = 'italic 16px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText(currentText.text, currentText.x, currentText.y)
      ctx.restore()

      currentText = { ...currentText, alpha: fadeAlpha }
    }

    if (mouseActive) {
      drawGlow(ctx, mouseX, mouseY, 30, withAlpha(ACCENT, 0.15), 0.3)
    }

    ctx.fillStyle = withAlpha('#ffffff', 0.25)
    ctx.font = '12px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      'Move your cursor to chase the particles. Stay still to see what forms.',
      width / 2, height - 16
    )

    animId = requestAnimationFrame(draw)
  }

  animId = requestAnimationFrame(draw)
  canvas._cleanup = () => { if (animId) cancelAnimationFrame(animId) }
}

// ---------------------------------------------------------------------------
// Exercise: Try to catch the observer
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    type: 'interactive',
    id: 'ch14-ex1',
    title: 'Exercise',
    prompt: 'Try to catch the bright dot.',
    render(container) {
      const { canvas, ctx, width, height } = createCanvas(container, { height: 380 })

      let dotX = width / 2
      let dotY = height / 2
      let dotVx = 0
      let dotVy = 0
      let mouseX = width / 2
      let mouseY = height / 2
      let mouseActive = false
      let animId = null
      let startTime = -1
      let completed = false
      let messageAlpha = 0

      const SPEED = 4
      const PREDICTION = 0.3
      const EVASION_RADIUS = 140
      const COMPLETION_TIME = 10000

      let trail = []

      function getCanvasPos(e) {
        const rect = canvas.getBoundingClientRect()
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        return { mx: clientX - rect.left, my: clientY - rect.top }
      }

      let prevMouse = { x: width / 2, y: height / 2 }

      canvas.addEventListener('mousemove', e => {
        const { mx, my } = getCanvasPos(e)
        prevMouse = { x: mouseX, y: mouseY }
        mouseX = mx
        mouseY = my
        mouseActive = true
      })

      canvas.addEventListener('touchmove', e => {
        e.preventDefault()
        const { mx, my } = getCanvasPos(e)
        prevMouse = { x: mouseX, y: mouseY }
        mouseX = mx
        mouseY = my
        mouseActive = true
      }, { passive: false })

      function draw(time) {
        if (startTime < 0) startTime = time
        const elapsed = time - startTime

        clearCanvas(ctx, width, height, BG)

        if (!completed && elapsed > COMPLETION_TIME) {
          completed = true
        }

        if (!completed) {
          const mouseVx = (mouseX - prevMouse.x) * PREDICTION
          const mouseVy = (mouseY - prevMouse.y) * PREDICTION
          const predictedX = mouseX + mouseVx * 10
          const predictedY = mouseY + mouseVy * 10

          const d = dist(dotX, dotY, predictedX, predictedY)
          if (d < EVASION_RADIUS && d > 0) {
            const force = (1 - d / EVASION_RADIUS) * SPEED
            const dx = (dotX - predictedX) / d
            const dy = (dotY - predictedY) / d
            dotVx += dx * force
            dotVy += dy * force
          }

          dotVx *= 0.92
          dotVy *= 0.92
          dotX += dotVx
          dotY += dotVy

          const margin = 30
          if (dotX < margin) { dotX = margin; dotVx = Math.abs(dotVx) }
          if (dotX > width - margin) { dotX = width - margin; dotVx = -Math.abs(dotVx) }
          if (dotY < margin) { dotY = margin; dotVy = Math.abs(dotVy) }
          if (dotY > height - margin) { dotY = height - margin; dotVy = -Math.abs(dotVy) }

          trail = [...trail.slice(-30), { x: dotX, y: dotY, alpha: 1 }]

          for (let i = 0; i < trail.length; i++) {
            const t = trail[i]
            const fade = i / trail.length
            ctx.fillStyle = withAlpha(ACCENT, fade * 0.3)
            ctx.beginPath()
            ctx.arc(t.x, t.y, 2, 0, Math.PI * 2)
            ctx.fill()
          }

          const pulse = Math.sin(elapsed * 0.006) * 0.3 + 0.7
          drawGlow(ctx, dotX, dotY, 30, ACCENT, pulse * 0.6)
          drawGlow(ctx, dotX, dotY, 15, '#ffffff', pulse)
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(dotX, dotY, 5, 0, Math.PI * 2)
          ctx.fill()

          const remaining = Math.max(0, Math.ceil((COMPLETION_TIME - elapsed) / 1000))
          ctx.fillStyle = withAlpha('#ffffff', 0.3)
          ctx.font = '13px system-ui, sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(`${remaining}s`, width / 2, 24)
        }

        if (completed) {
          messageAlpha = Math.min(1, messageAlpha + 0.008)

          drawGlow(ctx, width / 2, height / 2, 80, ACCENT, messageAlpha * 0.3)

          ctx.save()
          ctx.fillStyle = withAlpha('#ffffff', messageAlpha)
          ctx.font = 'italic 15px Georgia, serif'
          ctx.textAlign = 'center'
          const lines = [
            'You cannot capture what is doing the capturing.',
            '',
            'The blind spot is not a flaw \u2014',
            'it is the SIGNATURE of consciousness.'
          ]
          const lineH = 26
          const startY = height / 2 - (lines.length * lineH) / 2
          for (let i = 0; i < lines.length; i++) {
            ctx.fillText(lines[i], width / 2, startY + i * lineH)
          }
          ctx.restore()

          if (messageAlpha >= 1) {
            const event = new CustomEvent('exercise-complete', {
              bubbles: true,
              detail: { id: 'ch14-ex1' }
            })
            canvas.dispatchEvent(event)
          }
        }

        animId = requestAnimationFrame(draw)
      }

      animId = requestAnimationFrame(draw)
      canvas._cleanup = () => { if (animId) cancelAnimationFrame(animId) }
    }
  }
}

// ---------------------------------------------------------------------------
// Bridge
// ---------------------------------------------------------------------------

const bridgeSection = {
  type: 'bridge',
  html: `
    <blockquote class="bridge-quote">
      <p>
        Every formal system powerful enough to describe itself has truths it
        cannot prove. Every consciousness rich enough to reflect has aspects
        it cannot observe. This is not a limitation to be overcome. It is
        the mathematical signature of interiority &mdash; the price of being
        a <em>perspective</em> rather than merely a process.
      </p>
      <p>
        The blind spot is not the darkness at the edge of vision. It is the
        luminous center from which all seeing radiates. It is not what
        consciousness fails to see &mdash; it is what consciousness
        <em>is</em>. And from this invisible origin, we now turn toward the
        final question: can we write the equation of the fold? Can we
        express, in the language of mathematics, the shape of a universe
        that has learned to look at itself?
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch14',
  title: 'The Blind Spot',
  subtitle: 'Consciousness',
  theme: {
    accent: '#ff66aa',
    bg: '#050505'
  },
  heroImage: '../images/ch14.png',
  sections: [
    insideProblemSection,
    quiz1,
    measurementSection,
    quiz2,
    recursiveTrapSection,
    quiz3,
    hiddennessSection,
    structureSection,
    quiz4,
    escapeSection,
    { type: 'visual', render: renderBlindSpotVisual },
    exerciseSection,
    bridgeSection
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
