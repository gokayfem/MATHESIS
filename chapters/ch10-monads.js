// ch10-monads.js — Chapter 10: The Fold (Monads)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow,
  drawCommutativeDiagram, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#33ddaa'
const BG = '#050510'
const WRAP_COLOR = '#33ddaa'
const FLAT_COLOR = '#ffaa44'
const INNER_COLOR = '#66ccff'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeButton(label, accent) {
  const btn = document.createElement('button')
  btn.className = 'viz-btn'
  btn.textContent = label
  btn.style.cssText = `
    padding:8px 16px;border:1px solid ${accent};background:transparent;
    color:${accent};border-radius:4px;cursor:pointer;font-size:14px;
    transition:background 0.2s, color 0.2s;
  `
  btn.addEventListener('mouseenter', () => {
    btn.style.background = withAlpha(accent, 0.15)
  })
  btn.addEventListener('mouseleave', () => {
    btn.style.background = btn.dataset.active === 'true'
      ? withAlpha(accent, 0.2)
      : 'transparent'
  })
  return btn
}

function setButtonActive(btn, active, accent) {
  btn.dataset.active = String(active)
  btn.style.background = active ? withAlpha(accent, 0.2) : 'transparent'
}

function drawRing(ctx, x, y, radius, color, alpha, lineWidth) {
  ctx.save()
  ctx.strokeStyle = withAlpha(color, alpha)
  ctx.lineWidth = lineWidth || 2.5
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

function drawLabel(ctx, text, x, y, color, font) {
  ctx.save()
  ctx.fillStyle = color
  ctx.font = font || '14px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x, y)
  ctx.restore()
}

// ---------------------------------------------------------------------------
// Sections: Content
// ---------------------------------------------------------------------------

const birthContent = {
  type: 'content',
  html: `
    <h2>Born from Adjunction</h2>
    <p>
      Every adjunction gives birth to a monad. Given an adjunction $F \\dashv G$
      with $F: \\mathcal{C} \\to \\mathcal{D}$ and $G: \\mathcal{D} \\to \\mathcal{C}$,
      we can form the composition:
    </p>
    <p>$$T = G \\circ F : \\mathcal{C} \\to \\mathcal{C}$$</p>
    <p>
      This endofunctor $T$ takes objects in $\\mathcal{C}$, sends them on a
      round-trip through $\\mathcal{D}$ and back, and returns them transformed.
      The unit of the adjunction becomes the unit of the monad. The counit,
      threaded through the functors, becomes the multiplication. The triangle
      identities of the adjunction become the monad laws.
    </p>
    <p>
      A monad is the <em>residue</em> of an adjunction: the shadow that the
      dialogue between two categories casts upon one of them. When you can no
      longer see the other category, you can still detect its influence through
      the monad it left behind. The round-trip changes things, and the monad
      records <em>how</em>.
    </p>
  `
}

const definitionContent = {
  type: 'content',
  html: `
    <h2>The Monad Triple</h2>
    <p>
      A <strong>monad</strong> on a category $\\mathcal{C}$ is a triple
      $(T, \\eta, \\mu)$ consisting of:
    </p>
    <ul>
      <li>An endofunctor $T: \\mathcal{C} \\to \\mathcal{C}$</li>
      <li>A natural transformation $\\eta: \\text{id}_{\\mathcal{C}} \\Rightarrow T$
        &nbsp; (the <strong>unit</strong>)</li>
      <li>A natural transformation $\\mu: T \\circ T \\Rightarrow T$
        &nbsp; (the <strong>multiplication</strong>)</li>
    </ul>
    <p>
      The unit $\\eta$ <em>wraps</em>. Given any object $A$, the component
      $\\eta_A: A \\to T(A)$ embeds the bare value into the monadic context.
      You pass from the raw world into the wrapped world. In programming,
      this is <code>return</code> or <code>pure</code>: placing a value into
      a container.
    </p>
    <p>
      The multiplication $\\mu$ <em>flattens</em>. Given $T(T(A))$ &mdash; a
      doubly-wrapped value &mdash; the component $\\mu_A: T(T(A)) \\to T(A)$
      collapses the two layers into one. In programming, this is <code>join</code>
      or <code>flatten</code>: merging nested containers.
    </p>
    <p>
      Together, $\\eta$ and $\\mu$ give the monad its character. The unit injects;
      the multiplication absorbs. Between them, they define a rhythm of
      wrapping and unwrapping that never loses coherence.
    </p>
  `
}

const lawsContent = {
  type: 'content',
  html: `
    <h2>The Monad Laws</h2>
    <p>
      The unit and multiplication must satisfy three laws, expressed as
      commutative diagrams or equations:
    </p>
    <p><strong>Associativity:</strong></p>
    <p>$$\\mu \\circ T\\mu = \\mu \\circ \\mu_T$$</p>
    <p>
      Flattening the outer layer first and then the result is the same as
      flattening the inner layer first and then the result. Three layers of
      wrapping $T(T(T(A)))$ can be collapsed to one layer $T(A)$ in either
      order, and you arrive at the same place. This is the associativity of
      folding nested contexts.
    </p>
    <p><strong>Left unit law:</strong></p>
    <p>$$\\mu \\circ T\\eta = \\text{id}_T$$</p>
    <p><strong>Right unit law:</strong></p>
    <p>$$\\mu \\circ \\eta_T = \\text{id}_T$$</p>
    <p>
      If you wrap a value that is already wrapped (applying $\\eta$ inside or
      outside $T$) and then immediately flatten, you get back what you started
      with. Wrapping and then flattening is the identity. The unit and
      multiplication are perfect inverses at the boundary.
    </p>
    <p>
      These laws are not arbitrary axioms. They are the minimal conditions for
      <em>coherent computation within context</em>. Without associativity,
      the order of flattening would matter, and composition of computations
      would be ambiguous. Without the unit laws, wrapping would distort rather
      than preserve.
    </p>
  `
}

const examplesContent = {
  type: 'content',
  html: `
    <h2>Monads in the Wild</h2>
    <p>
      <strong>The List Monad.</strong> $T(A) = \\text{List}(A)$, the type of
      finite lists of elements from $A$. The unit wraps a single element into
      a singleton list: $\\eta(x) = [x]$. The multiplication flattens a list of
      lists into a single list: $\\mu([[a, b], [c], [d, e]]) = [a, b, c, d, e]$.
      The monad laws ensure that no matter how deeply lists are nested, flattening
      is unambiguous.
    </p>
    <p>
      <strong>The Maybe Monad.</strong> $T(A) = A + 1$, the type that is either
      a value of type $A$ or the special value "nothing." The unit wraps a value:
      $\\eta(x) = \\text{Just}(x)$. The multiplication collapses nested maybes:
      $\\text{Just}(\\text{Just}(x)) \\mapsto \\text{Just}(x)$, and
      $\\text{Just}(\\text{Nothing}) \\mapsto \\text{Nothing}$. This monad captures
      the possibility of failure.
    </p>
    <p>
      <strong>The Power Set Monad.</strong> $T(A) = \\mathcal{P}(A)$, the power
      set. The unit sends an element to its singleton subset: $\\eta(x) = \\{x\\}$.
      The multiplication takes a set of sets and forms their union:
      $\\mu(\\mathcal{S}) = \\bigcup \\mathcal{S}$. This monad captures
      nondeterminism: a computation that may produce multiple results.
    </p>
    <p>
      In every case, the pattern is the same: wrap, then flatten. Context in,
      context collapsed. The monad provides the scaffolding for sequential
      computation where each step may introduce effects, side-channels, or
      ambiguity, yet the overall composition remains lawful.
    </p>
  `
}

const kleisliContent = {
  type: 'content',
  html: `
    <h2>Kleisli Arrows</h2>
    <p>
      A <strong>Kleisli arrow</strong> is a morphism of the form:
    </p>
    <p>$$f: A \\to T(B)$$</p>
    <p>
      This is not just an arrow from $A$ to $B$. It is an <em>effectful</em>
      computation: it takes an input $A$ and produces an output $B$ wrapped
      in the monadic context $T$. The output carries something extra &mdash;
      a possibility of failure (Maybe), a list of alternatives (List),
      a side effect (IO), a probability distribution (Giry).
    </p>
    <p>
      Kleisli arrows compose via the monad. Given $f: A \\to T(B)$ and
      $g: B \\to T(C)$, the Kleisli composition is:
    </p>
    <p>$$g \\circ_K f = \\mu \\circ T(g) \\circ f$$</p>
    <p>
      Apply $f$ to get $T(B)$. Lift $g$ into the monadic context using $T$
      to get $T(T(C))$. Then flatten with $\\mu$ to get $T(C)$. The monad
      laws guarantee that this composition is associative with $\\eta$ as
      identity. Kleisli arrows form a category &mdash; the <strong>Kleisli
      category</strong> of the monad.
    </p>
    <p>
      This is the mathematical foundation of monadic programming: chaining
      effectful computations while the monad manages the plumbing of context.
    </p>
  `
}

const computationContent = {
  type: 'content',
  html: `
    <h2>Computation Within Context</h2>
    <p>
      Monads capture the universal pattern of <em>computation within context</em>.
      The context might be failure, nondeterminism, state, probability, or
      something else entirely. The monad abstracts over the specific nature of
      the context and provides a uniform interface for composing computations
      that live inside it.
    </p>
    <p>
      This is why monads are ubiquitous in functional programming, but their
      significance extends far beyond code. Wherever you find a process that
      wraps raw data in some interpretive frame, and wherever nested frames
      can be coherently collapsed, you have a monad.
    </p>
    <p>
      Language wraps thoughts in words. Perception wraps photons in qualia.
      Memory wraps events in narrative. In each case, the wrapping is not
      mere packaging; it is a transformation that changes what operations are
      available, what questions can be asked. And in each case, there is a
      natural flattening: the meta-level can always be absorbed back into
      the object level without paradox, because the monad laws hold.
    </p>
    <p>
      The monad is the mathematical guarantee that context does not spiral
      into infinite regress. You can wrap, and wrap again, and wrap again,
      and the multiplication $\\mu$ will always bring you back to a single
      layer. This is the fold: the capacity of structure to absorb its own
      reflection.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Interactive Visual — Wrapping & Flattening
// ---------------------------------------------------------------------------

function renderMonadVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 460 })

  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  // State
  let layers = 1  // 0 = bare x, 1 = T(x), 2 = T(T(x)), 3 = T(T(T(x)))
  let animId = null
  let animTime = 0
  let transitionT = 0
  let transitionDir = 0  // 1 = wrapping, -1 = flattening
  let transitionFrom = 1
  let targetLayers = 1
  let showLawDemo = false
  let lawDemoT = 0
  let lawDemoPhase = 0 // 0=start, 1=wrap, 2=flatten, 3=done

  // Ring radii for each layer depth
  const baseR = 12
  const ringGap = 28
  const centerX = width / 2
  const centerY = height / 2

  // Bg particles
  const particles = Array.from({ length: 25 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.12, 0.12),
    vy: randomInRange(-0.12, 0.12),
    r: randomInRange(1, 2),
    alpha: randomInRange(0.03, 0.08)
  }))

  function ringRadius(layerIndex) {
    return baseR + ringGap * (layerIndex + 1)
  }

  function ringColor(layerIndex) {
    const colors = [WRAP_COLOR, '#55bbdd', '#8899ee', '#aa77cc']
    return colors[layerIndex % colors.length]
  }

  function wrapLayer() {
    if (layers >= 3 || transitionDir !== 0) return
    transitionFrom = layers
    targetLayers = layers + 1
    transitionDir = 1
    transitionT = 0
  }

  function flattenLayer() {
    if (layers <= 0 || transitionDir !== 0) return
    transitionFrom = layers
    targetLayers = layers - 1
    transitionDir = -1
    transitionT = 0
  }

  function startLawDemo() {
    if (transitionDir !== 0 || showLawDemo) return
    showLawDemo = true
    lawDemoT = 0
    lawDemoPhase = 0
    layers = 1
    targetLayers = 1
    transitionDir = 0
  }

  function draw(time) {
    const dt = time ? Math.min((time - animTime) / 1000, 0.05) : 0
    animTime = time || 0

    clearCanvas(ctx, width, height, BG)

    // Bg particles
    for (const p of particles) {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0) p.x = width
      if (p.x > width) p.x = 0
      if (p.y < 0) p.y = height
      if (p.y > height) p.y = 0
      ctx.fillStyle = withAlpha(ACCENT, p.alpha)
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Transition logic
    if (transitionDir !== 0) {
      transitionT += dt * 2.5
      if (transitionT >= 1) {
        transitionT = 0
        layers = targetLayers
        transitionDir = 0
      }
    }

    // Law demo logic
    if (showLawDemo) {
      lawDemoT += dt * 1.2
      if (lawDemoPhase === 0 && lawDemoT > 0.5) {
        // Start wrapping
        lawDemoPhase = 1
        lawDemoT = 0
        layers = 1
        transitionFrom = 1
        targetLayers = 2
        transitionDir = 1
        transitionT = 0
      } else if (lawDemoPhase === 1 && transitionDir === 0) {
        // Wrap done, start flatten
        lawDemoPhase = 2
        lawDemoT = 0
        transitionFrom = 2
        targetLayers = 1
        transitionDir = -1
        transitionT = 0
      } else if (lawDemoPhase === 2 && transitionDir === 0) {
        lawDemoPhase = 3
        lawDemoT = 0
      } else if (lawDemoPhase === 3 && lawDemoT > 2) {
        showLawDemo = false
        lawDemoPhase = 0
      }
    }

    // Compute current visual layer count for smooth animation
    let visualLayers = layers
    if (transitionDir !== 0) {
      const eased = easeInOut(transitionT)
      visualLayers = lerp(transitionFrom, targetLayers, eased)
    }

    // Draw the value dot
    const pulse = 0.8 + 0.2 * Math.sin(animTime * 0.004)
    drawGlow(ctx, centerX, centerY, 30, INNER_COLOR, 0.3 * pulse)
    drawParticle(ctx, centerX, centerY, baseR, INNER_COLOR)
    drawLabel(ctx, 'x', centerX, centerY, '#fff', '16px Georgia, serif')

    // Draw rings (layers of T)
    const maxVisualLayers = Math.ceil(visualLayers)
    for (let i = 0; i < maxVisualLayers; i++) {
      let ringAlpha = 0.8
      let rScale = 1

      // If this is the transitioning ring
      if (transitionDir === 1 && i === maxVisualLayers - 1) {
        // Wrapping: new ring appears
        const frac = visualLayers - Math.floor(visualLayers)
        ringAlpha = frac * 0.8
        rScale = 0.5 + frac * 0.5
      } else if (transitionDir === -1 && i === maxVisualLayers - 1 && maxVisualLayers > targetLayers) {
        // Flattening: outermost ring fades
        const frac = visualLayers - Math.floor(visualLayers)
        ringAlpha = frac * 0.8
        rScale = 0.5 + frac * 0.5
      }

      const r = ringRadius(i) * rScale
      const color = ringColor(i)

      // Glow behind ring
      drawGlow(ctx, centerX, centerY, r + 10, color, 0.08 * ringAlpha)

      drawRing(ctx, centerX, centerY, r, color, ringAlpha, 2.5)

      // Label on right side of ring
      if (ringAlpha > 0.3) {
        const labelX = centerX + r + 14
        const labelY = centerY
        ctx.save()
        ctx.globalAlpha = ringAlpha
        ctx.fillStyle = withAlpha(color, 0.8)
        ctx.font = 'italic 13px Georgia, serif'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
        ctx.fillText(i === 0 ? 'T' : 'T\u00B2'.slice(0, 1) + superscript(i + 1), labelX, labelY)
        ctx.restore()
      }
    }

    // Layer label below
    const layerCountText = layerLabel(layers)
    drawLabel(ctx, layerCountText, centerX, centerY + ringRadius(Math.max(layers - 1, 0)) + 40,
      withAlpha(ACCENT, 0.9), '16px Georgia, serif')

    // Law demo overlay
    if (showLawDemo) {
      const demoAlpha = lawDemoPhase === 0 ? Math.min(lawDemoT * 2, 1) : 1
      ctx.save()
      ctx.fillStyle = withAlpha('#ffaa44', 0.9 * demoAlpha)
      ctx.font = '15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      if (lawDemoPhase === 0) {
        ctx.fillText('Monad Law: \u03BC \u2218 T\u03B7 = id', centerX, height - 40)
        ctx.fillText('Watch: wrap then flatten = identity', centerX, height - 20)
      } else if (lawDemoPhase === 1) {
        ctx.fillText('\u03B7: wrapping x \u2192 T(x) \u2192 T(T(x))...', centerX, height - 30)
      } else if (lawDemoPhase === 2) {
        ctx.fillText('\u03BC: flattening T(T(x)) \u2192 T(x)...', centerX, height - 30)
      } else if (lawDemoPhase === 3) {
        ctx.fillStyle = withAlpha('#44ff88', 0.9)
        ctx.fillText('Back to T(x). The unit law holds: \u03BC \u2218 T\u03B7 = id\u1D40', centerX, height - 30)
      }
      ctx.restore()
    }

    animId = requestAnimationFrame(draw)
  }

  function superscript(n) {
    const sups = ['\u2070', '\u00B9', '\u00B2', '\u00B3', '\u2074']
    return n < sups.length ? sups[n] : String(n)
  }

  function layerLabel(n) {
    if (n === 0) return 'x  (bare value)'
    if (n === 1) return 'T(x)  (wrapped)'
    if (n === 2) return 'T(T(x))  (double-wrapped)'
    return 'T'.repeat(n) + '(x)  (' + n + '\u00D7 wrapped)'
  }

  // Buttons
  const wrapBtn = makeButton('Wrap (\u03B7)', WRAP_COLOR)
  wrapBtn.addEventListener('click', wrapLayer)

  const flatBtn = makeButton('Flatten (\u03BC)', FLAT_COLOR)
  flatBtn.addEventListener('click', flattenLayer)

  const lawBtn = makeButton('Show Unit Law', '#cccccc')
  lawBtn.addEventListener('click', startLawDemo)

  btnRow.appendChild(wrapBtn)
  btnRow.appendChild(flatBtn)
  btnRow.appendChild(lawBtn)

  const hint = document.createElement('p')
  hint.style.cssText = 'text-align:center;color:#aaa;font-size:13px;margin-top:8px;'
  hint.textContent = 'Wrap to add layers of T. Flatten to collapse. Show Unit Law to see \u03BC \u2218 T\u03B7 = id.'

  container.appendChild(btnRow)
  container.appendChild(hint)

  animId = requestAnimationFrame(draw)

  canvas._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

const visualSection = {
  type: 'visual',
  render: renderMonadVisual
}

// ---------------------------------------------------------------------------
// Section: Exercise
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch10-monad-consciousness',
    type: 'multiple-choice',
    title: 'The Monad of Experience',
    prompt: `
      <p>
        If $T$ represents "conscious experience of," what does
        $\\mu$ (flatten) do?
      </p>
    `,
    options: [
      {
        label: 'Collapses "experience of experience of $X$" into just "experience of $X$"',
        correct: true,
        feedback: 'The monad multiplication prevents infinite regress.'
      },
      {
        label: 'Creates a new experience',
        correct: false,
        feedback: 'The unit \u03B7 creates (wraps into experience), not the multiplication \u03BC.'
      },
      {
        label: 'Destroys the experience',
        correct: false,
        feedback: '\u03BC flattens nested layers; it does not eliminate the context entirely.'
      },
      {
        label: 'Duplicates the experience',
        correct: false,
        feedback: 'Duplication would produce T(X) \u2192 T(T(X)), which is the opposite direction.'
      }
    ],
    successMsg: 'Correct! This is why meta-cognition does not explode into infinite regress. Thinking about thinking about thinking... collapses to just thinking about thinking. The monad multiplication \u03BC guarantees that nested self-reflection can always be absorbed into a single layer of awareness.',
    hints: [
      'Think about what happens when you "think about thinking."',
      'Flatten means reducing two layers to one, not eliminating all layers.',
      'The multiplication always goes T(T(X)) \u2192 T(X), collapsing one level of nesting.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Section: Bridge
// ---------------------------------------------------------------------------

const bridgeSection = {
  type: 'bridge',
  html: `
    <blockquote class="bridge-quote">
      <p>
        If consciousness is a monad $T$, then:
      </p>
      <p>
        $\\eta$ wraps raw input into experience. You do not see photons; you
        experience <em>color</em>. You do not hear pressure waves; you experience
        <em>music</em>. The unit is the birth of qualia.
      </p>
      <p>
        $\\mu$ prevents infinite regress. Thinking about thinking about thinking
        collapses to just thinking about thinking. The multiplication is the
        guardrail of self-awareness, the reason metacognition stabilizes rather
        than spiraling.
      </p>
      <p>
        The Kleisli arrows $A \\to T(B)$ are <strong>qualia</strong> themselves:
        functions that take physical input and produce wrapped experiential output.
        A photon enters the retina and emerges as the experience of red. A pressure
        wave strikes the eardrum and emerges as the experience of a chord.
      </p>
      <p>
        The monad laws guarantee coherence. Wrapping and flattening compose
        associatively. The unit is neutral. There is no paradox in a system that
        reflects upon itself, provided the reflection obeys the laws.
      </p>
      <p>
        Consciousness: an endofunctor on reality that comes equipped with
        the means to <strong>fold itself</strong>.
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Section: Inline Quizzes
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch10-q1',
    type: 'multiple-choice',
    title: 'Monads from Adjunctions',
    prompt: '<p>Given an adjunction $F \\dashv G$ with $F: \\mathcal{C} \\to \\mathcal{D}$ and $G: \\mathcal{D} \\to \\mathcal{C}$, the resulting monad is...</p>',
    options: [
      {
        label: '$T = G \\circ F$ with unit $\\eta$ from the adjunction and multiplication from the counit',
        correct: true,
        feedback: 'The round-trip G\u2218F forms an endofunctor on C, inheriting its structure from the adjunction.'
      },
      {
        label: '$T = F \\circ G$ with the identity as unit',
        correct: false,
        feedback: 'F\u2218G is an endofunctor on D, not C. And the identity is not the unit \u2014 \u03B7 is.'
      },
      {
        label: '$T = F$ with $G$ as the multiplication',
        correct: false,
        feedback: 'F alone goes from C to D \u2014 it is not an endofunctor on C.'
      },
      {
        label: '$T = G$ with $F$ as the unit',
        correct: false,
        feedback: 'G alone goes from D to C, but you need the round-trip G\u2218F to stay within C.'
      }
    ],
    successMsg: 'Correct! The monad T = G\u2218F sends objects on a round-trip through the other category. The adjunction\'s unit \u03B7 becomes the monad\'s unit, and the counit \u03B5 threads through the functors to yield the multiplication \u03BC.',
    hints: [
      'A monad must be an endofunctor \u2014 it maps a category to itself.',
      'The round-trip G\u2218F: C \u2192 C is the only combination that stays within C.'
    ]
  }
}

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch10-q2',
    type: 'drag-drop',
    title: 'The Monad Triple',
    prompt: '<p>A monad $(T, \\eta, \\mu)$ consists of three components. Match each to its role:</p>',
    targetLabel: 'Correct role',
    items: [
      { id: 'T', label: '$T: \\mathcal{C} \\to \\mathcal{C}$', correct: 'endofunctor' },
      { id: 'eta', label: '$\\eta: \\text{id} \\Rightarrow T$', correct: 'unit-wrap' },
      { id: 'mu', label: '$\\mu: T \\circ T \\Rightarrow T$', correct: 'mult-flatten' },
      { id: 'eps', label: '$\\varepsilon: F \\circ G \\Rightarrow \\text{id}$', correct: 'not-monad' }
    ],
    successMsg: 'Correct! T is the endofunctor (context), \u03B7 is the unit (wraps), \u03BC is the multiplication (flattens). The counit \u03B5 belongs to the adjunction, not the monad triple.',
    failMsg: 'Remember: the monad triple is (T, \u03B7, \u03BC). The counit \u03B5 is part of the adjunction, not the monad itself.'
  }
}

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch10-q3',
    type: 'multiple-choice',
    title: 'The Monad Laws',
    prompt: '<p>The associativity law for a monad states $\\mu \\circ T\\mu = \\mu \\circ \\mu_T$. What does this mean concretely?</p>',
    options: [
      {
        label: 'Flattening $T(T(T(A)))$ to $T(A)$ gives the same result regardless of which pair of layers you flatten first',
        correct: true,
        feedback: 'Just like (a + b) + c = a + (b + c), the order of flattening doesn\'t matter.'
      },
      {
        label: 'Applying $T$ three times is the same as applying it once',
        correct: false,
        feedback: 'T(T(T(A))) is not the same as T(A) \u2014 you need \u03BC to flatten the layers.'
      },
      {
        label: 'The unit and multiplication commute',
        correct: false,
        feedback: 'This describes the unit laws, not the associativity law.'
      },
      {
        label: 'The monad has exactly three layers',
        correct: false,
        feedback: 'The law works for any nesting depth \u2014 it specifically handles the three-layer case to guarantee general associativity.'
      }
    ],
    successMsg: 'Correct! Associativity ensures that sequential composition of monadic computations is unambiguous. No matter how you parenthesize the flattening of nested layers, the result is the same.',
    hints: [
      'Think of three nested layers T(T(T(A))). You can flatten inner first or outer first.',
      'This is analogous to associativity of multiplication: (ab)c = a(bc).'
    ]
  }
}

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch10-q4',
    type: 'drag-drop',
    title: 'Monads in the Wild',
    prompt: '<p>Match each monad to its description:</p>',
    targetLabel: 'Correct description',
    items: [
      { id: 'list', label: 'List monad', correct: 'nondeterminism' },
      { id: 'maybe', label: 'Maybe monad', correct: 'failure' },
      { id: 'powerset', label: 'Power Set monad', correct: 'subsets' },
      { id: 'identity', label: 'Identity monad', correct: 'trivial' }
    ],
    successMsg: 'Correct! List captures nondeterminism (multiple results), Maybe captures possible failure, Power Set captures subsets/nondeterminism via union, and Identity is the trivial monad with no extra context.',
    failMsg: 'Think about what each monad\'s "context" represents: lists = multiple results, Maybe = possible absence, Power Set = sets of possibilities.'
  }
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch10',
  title: 'The Fold',
  subtitle: 'Monads',
  theme: {
    accent: '#33ddaa',
    bg: '#050510'
  },
  heroImage: '../images/ch10.png',
  sections: [
    birthContent,
    quiz1,
    definitionContent,
    quiz2,
    lawsContent,
    quiz3,
    examplesContent,
    quiz4,
    visualSection,
    kleisliContent,
    computationContent,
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
