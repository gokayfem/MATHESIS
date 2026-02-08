// ch08-natural-transforms.js — Chapter 8: The Coherence — Natural Transformations

import {
  createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow,
  drawCommutativeDiagram, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'

const ACCENT = '#33cc77'
const F_COLOR = '#4488ff'
const G_COLOR = '#cc44aa'
const ALPHA_COLOR = '#ffcc33'
const TOKEN_COLOR = '#ffffff'
const BG = '#050510'

// ---------------------------------------------------------------------------
// Constants for the naturality square layout
// ---------------------------------------------------------------------------

function buildSquareLayout(w, h) {
  const cx = w / 2
  const cy = h / 2
  const spanX = Math.min(w * 0.28, 180)
  const spanY = Math.min(h * 0.25, 110)
  return {
    FA: { x: cx - spanX, y: cy - spanY, label: 'F(A)', color: F_COLOR },
    FB: { x: cx + spanX, y: cy - spanY, label: 'F(B)', color: F_COLOR },
    GA: { x: cx - spanX, y: cy + spanY, label: 'G(A)', color: G_COLOR },
    GB: { x: cx + spanX, y: cy + spanY, label: 'G(B)', color: G_COLOR }
  }
}

// ---------------------------------------------------------------------------
// Token animation state (immutable transitions)
// ---------------------------------------------------------------------------

function createTokenState() {
  return {
    path: null,       // 'top-down' | 'down-right' | null
    progress: 0,
    leg: 0,           // 0 = first leg, 1 = second leg
    completed: [],     // which paths have been completed
    showCommutes: false
  }
}

function advanceToken(token, dt) {
  if (!token.path) return token
  const speed = 1.2
  const nextProgress = token.progress + dt * speed

  if (nextProgress >= 1) {
    if (token.leg === 0) {
      return { ...token, progress: 0, leg: 1 }
    }
    const nextCompleted = token.completed.includes(token.path)
      ? token.completed
      : [...token.completed, token.path]
    const bothDone = nextCompleted.includes('top-down') &&
      nextCompleted.includes('down-right')
    return {
      ...token,
      path: null,
      progress: 0,
      leg: 0,
      completed: nextCompleted,
      showCommutes: bothDone
    }
  }
  return { ...token, progress: nextProgress }
}

function tokenPosition(token, sq) {
  if (!token.path) return null
  const t = easeInOut(token.progress)

  if (token.path === 'top-down') {
    // Leg 0: F(A) -> F(B) along top
    // Leg 1: F(B) -> G(B) going down
    if (token.leg === 0) {
      return { x: lerp(sq.FA.x, sq.FB.x, t), y: lerp(sq.FA.y, sq.FB.y, t) }
    }
    return { x: lerp(sq.FB.x, sq.GB.x, t), y: lerp(sq.FB.y, sq.GB.y, t) }
  }

  // down-right: F(A) -> G(A) then G(A) -> G(B)
  if (token.leg === 0) {
    return { x: lerp(sq.FA.x, sq.GA.x, t), y: lerp(sq.FA.y, sq.GA.y, t) }
  }
  return { x: lerp(sq.GA.x, sq.GB.x, t), y: lerp(sq.GA.y, sq.GB.y, t) }
}

// ---------------------------------------------------------------------------
// Drawing helpers
// ---------------------------------------------------------------------------

function drawSquareArrow(ctx, from, to, label, color, labelSide) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy)
  const nx = dx / len
  const ny = dy / len
  const nodeR = 22

  drawArrow(ctx, from.x + nx * nodeR, from.y + ny * nodeR,
    to.x - nx * nodeR, to.y - ny * nodeR, {
      color,
      width: 2,
      headSize: 9
    })

  const midX = (from.x + to.x) / 2
  const midY = (from.y + to.y) / 2
  const offsetX = labelSide === 'left' ? -18 : labelSide === 'right' ? 18 : 0
  const offsetY = labelSide === 'top' ? -14 : labelSide === 'bottom' ? 18 : 0

  ctx.fillStyle = color
  ctx.font = 'italic 14px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, midX + offsetX, midY + offsetY)
}

function drawSquareNode(ctx, node, isGlowing) {
  const r = 22
  const glowR = isGlowing ? 44 : 30
  const intensity = isGlowing ? 0.7 : 0.3
  drawGlow(ctx, node.x, node.y, glowR, node.color, intensity)

  ctx.fillStyle = withAlpha(node.color, 0.12)
  ctx.beginPath()
  ctx.arc(node.x, node.y, r, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = node.color
  ctx.lineWidth = isGlowing ? 2.5 : 1.5
  ctx.beginPath()
  ctx.arc(node.x, node.y, r, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = '#fff'
  ctx.font = `${isGlowing ? 'bold ' : ''}14px Georgia, serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(node.label, node.x, node.y)
}

function drawToken(ctx, pos) {
  if (!pos) return
  drawGlow(ctx, pos.x, pos.y, 24, TOKEN_COLOR, 0.8)
  ctx.fillStyle = TOKEN_COLOR
  ctx.beginPath()
  ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2)
  ctx.fill()
}

function drawCommutesMessage(ctx, w, h, time) {
  const alpha = 0.7 + Math.sin(time * 3) * 0.3
  ctx.save()
  ctx.fillStyle = withAlpha(ACCENT, alpha)
  ctx.font = 'bold 18px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('The square commutes!', w / 2, h - 30)

  drawGlow(ctx, w / 2, h - 30, 80, ACCENT, 0.2 + Math.sin(time * 2) * 0.1)
  ctx.restore()
}

// ---------------------------------------------------------------------------
// Visual: Naturality Square with Token Animation
// ---------------------------------------------------------------------------

function renderNaturalityVisual(container) {
  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px;'

  const btnTopDown = document.createElement('button')
  btnTopDown.className = 'check-btn'
  btnTopDown.textContent = 'Send token: F(f) then \u03B1\u2099'
  btnTopDown.title = 'Path: F(A) \u2192 F(B) \u2192 G(B)'

  const btnDownRight = document.createElement('button')
  btnDownRight.className = 'check-btn'
  btnDownRight.textContent = 'Send token: \u03B1\u2090 then G(f)'
  btnDownRight.title = 'Path: F(A) \u2192 G(A) \u2192 G(B)'

  const btnReset = document.createElement('button')
  btnReset.className = 'check-btn'
  btnReset.textContent = 'Reset'

  btnRow.appendChild(btnTopDown)
  btnRow.appendChild(btnDownRight)
  btnRow.appendChild(btnReset)

  const explanation = document.createElement('div')
  explanation.style.cssText = 'font:13px/1.5 Georgia,serif;color:#aaa;padding:4px 0 8px;min-height:24px;'
  explanation.innerHTML =
    'Click the buttons to send a token along each of the two paths around the naturality square.'

  container.appendChild(btnRow)
  container.appendChild(explanation)

  const { canvas, ctx } = createCanvas(container, { height: 400 })
  const w = canvas.width / (window.devicePixelRatio || 1)
  const h = canvas.height / (window.devicePixelRatio || 1)

  const sq = buildSquareLayout(w, h)
  let token = createTokenState()
  let animId = null
  let lastTimestamp = -1
  let elapsedTime = 0

  function draw(timestamp) {
    if (lastTimestamp < 0) {
      lastTimestamp = timestamp
    }
    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05)
    lastTimestamp = timestamp
    elapsedTime += dt

    token = advanceToken(token, dt)

    clearCanvas(ctx, w, h, BG)

    // Draw arrows
    drawSquareArrow(ctx, sq.FA, sq.FB, 'F(f)', F_COLOR, 'top')
    drawSquareArrow(ctx, sq.GA, sq.GB, 'G(f)', G_COLOR, 'bottom')
    drawSquareArrow(ctx, sq.FA, sq.GA, '\u03B1\u2090', ALPHA_COLOR, 'left')
    drawSquareArrow(ctx, sq.FB, sq.GB, '\u03B1\u2099', ALPHA_COLOR, 'right')

    // Draw path highlights if token is active
    if (token.path === 'top-down') {
      if (token.leg === 0) {
        drawTrail(ctx, sq.FA, sq.FB, F_COLOR)
      } else {
        drawTrail(ctx, sq.FA, sq.FB, F_COLOR)
        drawTrail(ctx, sq.FB, sq.GB, ALPHA_COLOR)
      }
    } else if (token.path === 'down-right') {
      if (token.leg === 0) {
        drawTrail(ctx, sq.FA, sq.GA, ALPHA_COLOR)
      } else {
        drawTrail(ctx, sq.FA, sq.GA, ALPHA_COLOR)
        drawTrail(ctx, sq.GA, sq.GB, G_COLOR)
      }
    }

    // Completed path indicators
    if (token.completed.includes('top-down')) {
      drawPathDot(ctx, sq.GB.x + 30, sq.GB.y - 20, F_COLOR, '\u2192\u2193')
    }
    if (token.completed.includes('down-right')) {
      drawPathDot(ctx, sq.GB.x + 30, sq.GB.y + 10, G_COLOR, '\u2193\u2192')
    }

    // Nodes
    const glowFA = token.path !== null && token.leg === 0 && token.progress < 0.1
    drawSquareNode(ctx, sq.FA, glowFA)
    drawSquareNode(ctx, sq.FB, false)
    drawSquareNode(ctx, sq.GA, false)
    drawSquareNode(ctx, sq.GB, token.showCommutes)

    // Token
    const pos = tokenPosition(token, sq)
    drawToken(ctx, pos)

    // Commutes message
    if (token.showCommutes) {
      drawCommutesMessage(ctx, w, h, elapsedTime)
    }

    // Labels for functor rows
    ctx.fillStyle = withAlpha(F_COLOR, 0.4)
    ctx.font = '12px Georgia, serif'
    ctx.textAlign = 'right'
    ctx.fillText('Functor F', sq.FA.x - 34, sq.FA.y)

    ctx.fillStyle = withAlpha(G_COLOR, 0.4)
    ctx.fillText('Functor G', sq.GA.x - 34, sq.GA.y)

    animId = requestAnimationFrame(draw)
  }

  function drawTrail(context, from, to, color) {
    context.save()
    context.strokeStyle = withAlpha(color, 0.2)
    context.lineWidth = 6
    context.lineCap = 'round'
    context.beginPath()
    context.moveTo(from.x, from.y)
    context.lineTo(to.x, to.y)
    context.stroke()
    context.restore()
  }

  function drawPathDot(context, x, y, color, symbol) {
    context.save()
    context.fillStyle = withAlpha(color, 0.6)
    context.font = '11px system-ui, sans-serif'
    context.textAlign = 'left'
    context.fillText(symbol, x, y)
    context.restore()
  }

  btnTopDown.addEventListener('click', () => {
    if (token.path) return
    token = { ...token, path: 'top-down', progress: 0, leg: 0 }
    explanation.innerHTML =
      'Token traveling: <span style="color:' + F_COLOR + '">F(A) \u2192 F(B)</span> via $F(f)$, then <span style="color:' + ALPHA_COLOR + '">F(B) \u2192 G(B)</span> via $\\alpha_B$.'
  })

  btnDownRight.addEventListener('click', () => {
    if (token.path) return
    token = { ...token, path: 'down-right', progress: 0, leg: 0 }
    explanation.innerHTML =
      'Token traveling: <span style="color:' + ALPHA_COLOR + '">F(A) \u2192 G(A)</span> via $\\alpha_A$, then <span style="color:' + G_COLOR + '">G(A) \u2192 G(B)</span> via $G(f)$.'
  })

  btnReset.addEventListener('click', () => {
    token = createTokenState()
    explanation.innerHTML =
      'Click the buttons to send a token along each of the two paths around the naturality square.'
  })

  animId = requestAnimationFrame(draw)

  container._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

// ---------------------------------------------------------------------------
// Quizzes
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch08-q1',
    type: 'multiple-choice',
    title: 'What Is a Natural Transformation?',
    prompt: '<p>A natural transformation $\\alpha: F \\Rightarrow G$ is a mapping between...</p>',
    options: [
      {
        label: 'Two functors $F, G: \\mathcal{C} \\to \\mathcal{D}$',
        correct: true,
        feedback: 'Natural transformations connect functors that share the same source and target categories.'
      },
      {
        label: 'Two objects in a category',
        correct: false,
        feedback: 'Morphisms connect objects. Natural transformations live one level higher: between functors.'
      },
      {
        label: 'Two categories',
        correct: false,
        feedback: 'Functors connect categories. Natural transformations connect functors.'
      },
      {
        label: 'A category and a set',
        correct: false,
        feedback: 'This does not correspond to any standard concept in category theory.'
      }
    ],
    successMsg: 'Correct! Natural transformations are arrows between functors — the next rung on the abstraction ladder.',
    hints: [
      'Objects → morphisms. Categories → functors. Functors → natural transformations.',
      'Both F and G must go from the same source to the same target category.'
    ]
  }
}

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch08-q2',
    type: 'multiple-choice',
    title: 'Components',
    prompt: '<p>The component $\\alpha_A$ of a natural transformation $\\alpha: F \\Rightarrow G$ at object $A$ is...</p>',
    options: [
      {
        label: 'A morphism $\\alpha_A: F(A) \\to G(A)$ in $\\mathcal{D}$',
        correct: true,
        feedback: 'Each component connects the F-image of A to the G-image of A, inside the target category.'
      },
      {
        label: 'A functor from $F$ to $G$',
        correct: false,
        feedback: 'Components are morphisms in the target category, not functors.'
      },
      {
        label: 'A morphism $\\alpha_A: A \\to A$ in $\\mathcal{C}$',
        correct: false,
        feedback: 'Components live in the target category D, not the source category C.'
      },
      {
        label: 'An object in $\\mathcal{D}$',
        correct: false,
        feedback: 'Components are morphisms (arrows), not objects.'
      }
    ],
    successMsg: 'Correct! Each component is a single arrow in the target category, linking F(A) to G(A).',
    hints: [
      'Think of α as providing one "adjustment arrow" for each object A in the source.',
      'The arrow goes from the F-view of A to the G-view of A.'
    ]
  }
}

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch08-q3',
    type: 'proof-step',
    title: 'The Naturality Square',
    prompt: 'Verify that the naturality square commutes for a morphism $f: A \\to B$.',
    steps: [
      {
        premise: 'The naturality square has four corners: $F(A)$, $F(B)$, $G(A)$, $G(B)$. Path 1 from $F(A)$ to $G(B)$: go right then down.',
        options: [
          { label: '$\\alpha_B \\circ F(f)$', correct: true },
          { label: '$F(f) \\circ \\alpha_B$', correct: false }
        ]
      },
      {
        premise: 'Path 2 from $F(A)$ to $G(B)$: go down then right.',
        options: [
          { label: '$G(f) \\circ \\alpha_A$', correct: true },
          { label: '$\\alpha_A \\circ G(f)$', correct: false }
        ]
      },
      {
        premise: 'For the square to commute, both paths must be equal:',
        options: [
          { label: '$\\alpha_B \\circ F(f) = G(f) \\circ \\alpha_A$ for all $f$', correct: true },
          { label: '$\\alpha_A \\circ F(f) = G(f) \\circ \\alpha_B$ for all $f$', correct: false }
        ]
      }
    ],
    successMsg: 'The naturality condition: both paths around the square give the same composite. This must hold for every morphism f.',
    hints: [
      'Right means applying F(f), down means applying a component α.',
      'Check the domains: F(f): F(A)→F(B), α_B: F(B)→G(B).'
    ]
  }
}

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch08-q4',
    type: 'drag-drop',
    title: 'Natural or Not?',
    prompt: '<p>Drag the transformations that are <strong>natural</strong> into the target area.</p>',
    targetLabel: 'Natural transformations',
    items: [
      { id: 'nt1', label: 'Determinant: GLₙ ⇒ Units', correct: true },
      { id: 'nt2', label: 'Double dual embedding: V → V**', correct: true },
      { id: 'nt3', label: 'Choosing a basis for each vector space', correct: false },
      { id: 'nt4', label: 'Sorting elements of each finite set', correct: false }
    ],
    successMsg: 'Correct! Determinant and double dual are canonical (no choices needed). Choosing a basis or sorting requires arbitrary decisions — not natural.',
    failMsg: 'Natural means "no arbitrary choices." If you must pick a basis or an ordering, the transformation is not natural.',
    hints: [
      '"Natural" means the transformation is defined uniformly, without arbitrary choices.',
      'The double dual embedding v ↦ v̂ where v̂(φ) = φ(v) uses no choices. Picking a basis does.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

const chapter = {
  id: 'ch08',
  title: 'The Coherence',
  subtitle: 'Natural Transformations',
  theme: {
    accent: ACCENT,
    bg: BG
  },
  heroImage: '../images/ch08.png',
  sections: [
    // --- Section 1: Introduction ---
    {
      type: 'content',
      html: `
        <h2>Mappings Between Mappings</h2>
        <p>
          We have categories &mdash; worlds of objects and arrows. We have
          functors &mdash; structure-preserving translations between worlds.
          But the ladder of abstraction does not stop here. The next question
          is inevitable:
        </p>
        <p>
          <em>What about mappings between functors?</em>
        </p>
        <p>
          Given two functors $F, G: \\mathcal{C} \\to \\mathcal{D}$ that
          translate the same source category into the same target, we can
          ask: is there a <strong>coherent</strong> way to transform one
          translation into the other? Not by abandoning structure, but by
          shifting perspective <em>within</em> the structural framework?
        </p>
        <p>
          A <strong>natural transformation</strong> $\\alpha: F \\Rightarrow G$
          is exactly this: a systematic, coherent way to move from functor
          $F$ to functor $G$.
        </p>
      `
    },

    // --- Quiz 1 ---
    quiz1,

    // --- Section 2: Components ---
    {
      type: 'content',
      html: `
        <h2>The Components</h2>
        <p>
          A natural transformation $\\alpha: F \\Rightarrow G$ consists of a
          family of morphisms in $\\mathcal{D}$ &mdash; one for each object
          in $\\mathcal{C}$:
        </p>
        <p>
          For every object $A$ in $\\mathcal{C}$, there is a morphism
        </p>
        $$\\alpha_A: F(A) \\to G(A)$$
        <p>
          called the <strong>component</strong> of $\\alpha$ at $A$. Each
          component is an arrow in the target category $\\mathcal{D}$,
          connecting the $F$-image of $A$ to the $G$-image of $A$.
        </p>
        <p>
          Think of it this way: $F$ and $G$ are two different &ldquo;lenses&rdquo;
          through which $\\mathcal{C}$ is viewed inside $\\mathcal{D}$.
          The components $\\alpha_A$ are the adjustments that convert the
          $F$-view into the $G$-view, one object at a time.
        </p>
        <p>
          But having components is not enough. They must fit together.
        </p>
      `
    },

    // --- Quiz 2 ---
    quiz2,

    // --- Section 3: The Naturality Condition ---
    {
      type: 'content',
      html: `
        <h2>The Naturality Condition</h2>
        <p>
          The components of a natural transformation cannot be arbitrary.
          They must satisfy a coherence condition: for every morphism
          $f: A \\to B$ in $\\mathcal{C}$, the following diagram must
          <strong>commute</strong>:
        </p>
        $$G(f) \\circ \\alpha_A = \\alpha_B \\circ F(f)$$
        <p>
          Visually, this is the <em>naturality square</em>:
        </p>
        <div style="text-align:center;padding:10px 0;font-family:Georgia,serif;line-height:2.2;">
          $F(A) \\xrightarrow{F(f)} F(B)$<br>
          $\\downarrow\\,\\alpha_A \\qquad\\qquad \\downarrow\\,\\alpha_B$<br>
          $G(A) \\xrightarrow{G(f)} G(B)$
        </div>
        <p>
          There are two paths from $F(A)$ to $G(B)$:
        </p>
        <ul>
          <li>Go <em>across</em> first ($F(f)$), then <em>down</em> ($\\alpha_B$)</li>
          <li>Go <em>down</em> first ($\\alpha_A$), then <em>across</em> ($G(f)$)</li>
        </ul>
        <p>
          Naturality demands that both paths yield the same result. The
          transformation is <strong>coherent</strong> &mdash; it does not
          matter which route you take around the square.
        </p>
      `
    },

    // --- Quiz 3 ---
    quiz3,

    // --- Section 4: Why Naturality Matters ---
    {
      type: 'content',
      html: `
        <h2>Coherence, Not Coincidence</h2>
        <p>
          Why should we care that these squares commute? Because naturality
          ensures that the transformation $\\alpha$ is not an ad hoc
          collection of arrows that happen to connect $F$-images to
          $G$-images. It is a <em>uniform</em> shift &mdash; one that
          respects the morphisms of the source category.
        </p>
        <p>
          Without naturality, each component $\\alpha_A$ could behave
          independently, with no obligation to be consistent with the
          arrows of $\\mathcal{C}$. Naturality ties everything together.
          It says: the way you shift from $F$ to $G$ at $A$ must be
          compatible with the way you shift at $B$, mediated by the
          morphism $f: A \\to B$.
        </p>
        <p>
          This is the mathematical formalization of <strong>coherent
          change</strong>: a transformation that preserves the pattern of
          relationships even as it shifts perspective.
        </p>
      `
    },

    // --- Section 5: Examples ---
    {
      type: 'content',
      html: `
        <h2>Examples of Natural Transformations</h2>
        <h3>The Determinant</h3>
        <p>
          Consider two functors from the category of commutative rings to
          itself: the functor $GL_n$ (sending a ring $R$ to the group of
          invertible $n \\times n$ matrices over $R$) and the &ldquo;units&rdquo;
          functor $U$ (sending $R$ to its group of units $R^\\times$). The
          <strong>determinant</strong> $\\det: GL_n \\Rightarrow U$ is a
          natural transformation: for each ring $R$, $\\det_R$ maps an
          invertible matrix to its determinant, and this is natural because
          determinant commutes with ring homomorphisms.
        </p>
        <h3>The Double Dual Embedding</h3>
        <p>
          For a vector space $V$ over a field $k$, there is a canonical
          map $\\eta_V: V \\to V^{**}$ sending each vector $v$ to the
          evaluation functional $\\hat{v}(\\phi) = \\phi(v)$. This defines a
          natural transformation $\\eta: \\mathrm{Id} \\Rightarrow (-)^{**}$
          from the identity functor to the double-dual functor. The key
          word is <em>canonical</em> &mdash; no arbitrary choices are made.
          Naturality is what makes it canonical.
        </p>
      `
    },

    // --- Quiz 4 ---
    quiz4,

    // --- Section 6: The Hierarchy ---
    {
      type: 'content',
      html: `
        <h2>The Ascending Ladder</h2>
        <p>
          Step back and observe the hierarchy we have built:
        </p>
        <ol>
          <li><strong>Objects</strong> &mdash; the things</li>
          <li><strong>Morphisms</strong> &mdash; arrows between objects</li>
          <li><strong>Functors</strong> &mdash; arrows between categories</li>
          <li><strong>Natural transformations</strong> &mdash; arrows between functors</li>
        </ol>
        <p>
          At each level, we find the same pattern: things connected by
          structure-preserving maps, governed by composition and identity.
          The categories of functors and natural transformations are called
          <strong>functor categories</strong>, written
          $[\\mathcal{C}, \\mathcal{D}]$ or $\\mathcal{D}^{\\mathcal{C}}$.
        </p>
        <p>
          We keep climbing. And at each rung, the view becomes more
          encompassing. The objects dissolve into their relationships; the
          relationships dissolve into transformations between relationships;
          the transformations dissolve into coherence conditions. What
          remains at every level is <em>pattern</em>.
        </p>
      `
    },

    // --- Visual: Naturality Square with Token ---
    {
      type: 'visual',
      render: renderNaturalityVisual
    },

    // --- Exercise ---
    {
      type: 'exercise',
      config: {
        id: 'ch08-naturality-condition',
        type: 'multiple-choice',
        title: 'The Naturality Condition',
        prompt: `
          <p>The naturality condition requires which squares to commute?</p>
        `,
        options: [
          {
            label: '$G(f) \\circ \\alpha_A = \\alpha_B \\circ F(f)$ for all morphisms $f$',
            correct: true,
            feedback: 'Correct! This is the naturality condition: for every morphism in the source category, the corresponding square in the target must commute.'
          },
          {
            label: '$F(f) \\circ \\alpha_A = \\alpha_B \\circ G(f)$',
            correct: false,
            feedback: 'The functors are swapped here. Remember: $\\alpha_A: F(A) \\to G(A)$, so $F(f)$ acts on the top row and $G(f)$ on the bottom.'
          },
          {
            label: '$\\alpha_A \\circ \\alpha_B = F(f) \\circ G(f)$',
            correct: false,
            feedback: 'The components $\\alpha_A$ and $\\alpha_B$ live at different objects and cannot generally be composed with each other this way.'
          },
          {
            label: 'Only squares involving identity morphisms',
            correct: false,
            feedback: 'Naturality must hold for ALL morphisms, not just identities. That is what makes it a powerful coherence condition.'
          }
        ],
        successMsg: 'The naturality condition must hold for every morphism in the source category, ensuring global coherence.',
        hints: [
          'Draw the square: $F(A)$ top-left, $F(B)$ top-right, $G(A)$ bottom-left, $G(B)$ bottom-right.',
          'The two paths from $F(A)$ to $G(B)$ must give the same composite morphism.'
        ]
      }
    },

    // --- Bridge ---
    {
      type: 'bridge',
      html: `
        <blockquote>
          <p>
            Consciousness might not be an object, a morphism, or even a
            functor. It might be a <strong>natural transformation</strong>
            &mdash; a coherent way of translating between different levels
            of description.
          </p>
          <p>
            The naturality condition would ensure that this translation is
            consistent no matter where you look. Not a thing, but a
            <em>coherent shift in perspective</em>&hellip;
          </p>
          <p>
            Physical processes compose. Experiential processes compose.
            If the shift from one to the other respects all compositions
            &mdash; if every naturality square commutes &mdash; then
            consciousness is not a mystery. It is a theorem.
          </p>
        </blockquote>
      `
    }
  ],

  onEnter() {
    // Animation starts on visual render
  },

  onExit() {
    // Cleanup handled by visual container
  }
}

export default chapter
