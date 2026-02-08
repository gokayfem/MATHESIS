// ch02-functions.js — Chapter 2: The Arrow (Functions)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  drawArrow, hitTest, lerp, withAlpha, dist, randomInRange
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#00d4aa'
const BG = '#050510'
const DOMAIN_COLOR = '#00d4aa'
const CODOMAIN_COLOR = '#66bbff'
const ARROW_COLOR = '#ffffff'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeNode(x, y, label, color) {
  return { x, y, label, r: 10, color: color || ACCENT }
}

function analyzeMapping(domainNodes, codomainNodes, arrows) {
  const domainHits = new Map()
  const codomainHits = new Map()

  for (const a of arrows) {
    const dKey = a.from
    const cKey = a.to
    domainHits.set(dKey, (domainHits.get(dKey) || 0) + 1)
    codomainHits.set(cKey, (codomainHits.get(cKey) || 0) + 1)
  }

  const everyDomainMapped = domainNodes.every((_, i) => domainHits.has(i))
  const eachDomainOnce = domainNodes.every((_, i) => (domainHits.get(i) || 0) === 1)
  const allCodomainHit = codomainNodes.every((_, i) => codomainHits.has(i))

  const isFunction = everyDomainMapped && eachDomainOnce
  const isInjective = isFunction &&
    [...codomainHits.values()].every(v => v <= 1)
  const isSurjective = isFunction && allCodomainHit
  const isBijective = isInjective && isSurjective

  return { isFunction, isInjective, isSurjective, isBijective }
}

// ---------------------------------------------------------------------------
// Sections: Content
// ---------------------------------------------------------------------------

const introContent = {
  type: 'content',
  html: `
    <h2>What Is a Function?</h2>
    <p>
      A <strong>function</strong> is a rule that assigns to each element of one set
      exactly one element of another set. If $f$ is a function from set $A$ to set $B$,
      we write:
    </p>
    <p>$$f : A \\to B$$</p>
    <p>
      The set $A$ is called the <strong>domain</strong>, the set $B$ the
      <strong>codomain</strong>. For every $a \\in A$, the value $f(a) \\in B$ is the
      <strong>image</strong> of $a$ under $f$.
    </p>
    <p>
      The word "exactly" does critical work here. A function must be
      <em>total</em> (every element of $A$ gets mapped) and
      <em>deterministic</em> (no element maps to two different outputs). A relation
      that violates either condition is not a function.
    </p>
    <p>
      Think of a function as an <em>arrow</em>: it points from each source to
      precisely one target. The arrow image is not merely a metaphor. In the
      mathematics we will build toward, arrows become the primary objects of
      study, more fundamental even than the sets they connect.
    </p>
  `
}

const propertiesContent = {
  type: 'content',
  html: `
    <h2>Properties of Functions</h2>
    <p>
      Not all functions are created equal. Three properties distinguish how
      faithfully a function maps one set onto another.
    </p>
    <h3>Injective (One-to-One)</h3>
    <p>
      A function $f : A \\to B$ is <strong>injective</strong> if different inputs
      always produce different outputs:
    </p>
    <p>$$f(a_1) = f(a_2) \\implies a_1 = a_2$$</p>
    <p>
      An injection preserves distinctions. No information about the domain is
      lost. If you know the output, you can uniquely recover the input.
    </p>
    <h3>Surjective (Onto)</h3>
    <p>
      A function is <strong>surjective</strong> if every element of the codomain
      is hit by at least one element of the domain:
    </p>
    <p>$$\\forall \\, b \\in B, \\; \\exists \\, a \\in A \\text{ such that } f(a) = b$$</p>
    <p>
      A surjection leaves no element of $B$ unreachable. The function
      <em>covers</em> its codomain completely.
    </p>
    <h3>Bijective (One-to-One Correspondence)</h3>
    <p>
      A function that is both injective and surjective is called a
      <strong>bijection</strong>. It establishes a perfect pairing between $A$
      and $B$: every element of $A$ maps to a unique element of $B$, and every
      element of $B$ is mapped to by exactly one element of $A$.
    </p>
    <p>
      Bijections are the gold standard of mathematical equivalence. If a
      bijection exists between two sets, they have the same "size" in a deep
      sense. This idea will become explosive when we consider infinite sets.
    </p>
  `
}

const compositionContent = {
  type: 'content',
  html: `
    <h2>Composition</h2>
    <p>
      If $f : A \\to B$ and $g : B \\to C$, we can chain them to get a new function
      from $A$ to $C$. This is called <strong>composition</strong>, written
      $g \\circ f$:
    </p>
    <p>$$(g \\circ f)(a) = g(f(a))$$</p>
    <p>
      Read this right to left: first apply $f$, then apply $g$. Composition is
      <em>associative</em> &mdash; if we have three functions $f$, $g$, $h$ that can
      be chained, then $(h \\circ g) \\circ f = h \\circ (g \\circ f)$.
    </p>
    <p>
      There is also an <strong>identity function</strong> $\\text{id}_A : A \\to A$
      that sends every element to itself: $\\text{id}_A(a) = a$. It acts as a
      neutral element for composition:
    </p>
    <p>$$f \\circ \\text{id}_A = f \\quad \\text{and} \\quad \\text{id}_B \\circ f = f$$</p>
    <p>
      Associativity and identity. Remember these properties. When we reach
      category theory, we will discover that <em>any</em> system with
      composable arrows, associativity, and identities forms a category. Sets
      and functions are just the first example.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Valid Function
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch02-q1',
    type: 'multiple-choice',
    title: 'Which Is NOT a Function?',
    prompt: `
      <p>Which of the following is <strong>not</strong> a valid function from
      $\\{1, 2, 3\\}$ to $\\{a, b\\}$?</p>
    `,
    options: [
      {
        label: '$f(1) = a, \\; f(2) = a, \\; f(3)$ is undefined',
        correct: true,
        feedback: 'A function must be total: every element of the domain needs an output.'
      },
      {
        label: '$f(1) = a, \\; f(2) = a, \\; f(3) = a$',
        correct: false,
        feedback: 'This is valid. Functions are allowed to map multiple inputs to the same output.'
      },
      {
        label: '$f(1) = b, \\; f(2) = a, \\; f(3) = b$',
        correct: false,
        feedback: 'This is a valid function. Each input has exactly one output.'
      },
      {
        label: '$f(1) = a, \\; f(2) = b, \\; f(3) = a$',
        correct: false,
        feedback: 'This is valid. There is no rule against reusing codomain elements.'
      }
    ],
    successMsg: 'Correct! A function must be total (defined for all inputs) and deterministic (one output per input).',
    hints: [
      'A function requires every domain element to be mapped.',
      'Having multiple inputs map to the same output is fine (not injective, but still a function).'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Function Properties
// ---------------------------------------------------------------------------

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch02-q2',
    type: 'drag-drop',
    title: 'Classify Functions',
    prompt: `
      <p>Drag each function into the target if it is <strong>bijective</strong>.</p>
    `,
    targetLabel: 'Bijective functions',
    items: [
      { id: 'bij1', label: 'f(x) = x + 1 on \u2124', correct: true },
      { id: 'bij2', label: 'f(x) = x\u00B2 on \u211D', correct: false },
      { id: 'bij3', label: 'f(x) = 2x on \u2124', correct: true },
      { id: 'bij4', label: 'f(x) = |x| on \u2124', correct: false }
    ],
    successMsg: 'Correct! x+1 and 2x on \u2124 are both injective and surjective. x\u00B2 is not injective (\u00B1x), and |x| is not injective either.',
    failMsg: 'A bijection must be both injective (1-to-1) and surjective (onto). Check each function.',
    hints: [
      'Injective: different inputs give different outputs.',
      'Surjective: every element of the codomain is hit.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Composition Associativity
// ---------------------------------------------------------------------------

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch02-q3',
    type: 'proof-step',
    title: 'Associativity of Composition',
    prompt: 'Verify that composition is associative: $(h \\circ g) \\circ f = h \\circ (g \\circ f)$.',
    steps: [
      {
        premise: 'Given $f: A \\to B$, $g: B \\to C$, $h: C \\to D$. Evaluate $((h \\circ g) \\circ f)(a)$:',
        options: [
          { label: '$(h \\circ g)(f(a)) = h(g(f(a)))$', correct: true },
          { label: '$h(f(g(a)))$', correct: false }
        ]
      },
      {
        premise: 'Now evaluate $(h \\circ (g \\circ f))(a)$:',
        options: [
          { label: '$h((g \\circ f)(a)) = h(g(f(a)))$', correct: true },
          { label: '$g(h(f(a)))$', correct: false }
        ]
      },
      {
        premise: 'Both sides equal $h(g(f(a)))$ for all $a$. Therefore:',
        options: [
          { label: '$(h \\circ g) \\circ f = h \\circ (g \\circ f)$ \u2014 associativity holds', correct: true },
          { label: 'We need additional axioms to prove this', correct: false }
        ]
      }
    ],
    successMsg: 'Composition is associative because function application is just substitution.',
    hints: [
      'Composition applies functions right-to-left.',
      'Both groupings ultimately apply f first, then g, then h.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Inverse Functions
// ---------------------------------------------------------------------------

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch02-q4',
    type: 'multiple-choice',
    title: 'When Does an Inverse Exist?',
    prompt: `
      <p>A function $f : A \\to B$ has an inverse $f^{-1} : B \\to A$ if and only if...</p>
    `,
    options: [
      {
        label: '$f$ is bijective (both injective and surjective)',
        correct: true,
        feedback: 'Injectivity lets you uniquely recover inputs; surjectivity ensures every output has a preimage.'
      },
      {
        label: '$f$ is injective (but not necessarily surjective)',
        correct: false,
        feedback: 'If f is not surjective, f\u207B\u00B9 would be undefined on elements not in the image.'
      },
      {
        label: '$f$ is surjective (but not necessarily injective)',
        correct: false,
        feedback: 'If f is not injective, f\u207B\u00B9 would need to map one output to multiple inputs.'
      },
      {
        label: '$A$ and $B$ have the same number of elements',
        correct: false,
        feedback: 'Same cardinality is necessary but not sufficient. The specific mapping must be bijective.'
      }
    ],
    successMsg: 'Correct! A bijection and only a bijection has a two-sided inverse.',
    hints: [
      'An inverse must undo f: f\u207B\u00B9(f(a)) = a and f(f\u207B\u00B9(b)) = b.',
      'Non-injective means ambiguity. Non-surjective means gaps.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Section: Interactive Visual — Function Builder
// ---------------------------------------------------------------------------

function renderFunctionVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 460 })

  const leftX = width * 0.3
  const rightX = width * 0.7
  const spacing = 65

  const domainLabels = ['a', 'b', 'c']
  const codomainLabels = ['1', '2', '3', '4']

  const domainSpan = (domainLabels.length - 1) * spacing
  const codomainSpan = (codomainLabels.length - 1) * spacing
  const domainStartY = height / 2 - domainSpan / 2
  const codomainStartY = height / 2 - codomainSpan / 2

  let domainNodes = domainLabels.map((label, i) =>
    makeNode(leftX, domainStartY + i * spacing, label, DOMAIN_COLOR)
  )

  let codomainNodes = codomainLabels.map((label, i) =>
    makeNode(rightX, codomainStartY + i * spacing, label, CODOMAIN_COLOR)
  )

  let arrows = []
  let selectedDomain = -1
  let feedbackText = ''
  let feedbackColor = '#aaa'
  let animId = null

  let bgParticles = Array.from({ length: 30 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.15, 0.15),
    vy: randomInRange(-0.15, 0.15),
    r: randomInRange(1, 2),
    alpha: randomInRange(0.04, 0.1)
  }))

  function draw() {
    clearCanvas(ctx, width, height, BG)

    // Background particles
    for (const p of bgParticles) {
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

    // Set boundaries
    const setW = Math.min(80, width * 0.12)
    const setH = domainNodes.length * spacing + 40
    const coSetH = codomainNodes.length * spacing + 40

    const domCenterY = domainStartY + domainSpan / 2
    const coCenterY = codomainStartY + codomainSpan / 2

    ctx.strokeStyle = withAlpha(DOMAIN_COLOR, 0.3)
    ctx.lineWidth = 2
    ctx.setLineDash([5, 4])
    ctx.beginPath()
    ctx.ellipse(leftX, domCenterY, setW, setH / 2, 0, 0, Math.PI * 2)
    ctx.stroke()

    ctx.strokeStyle = withAlpha(CODOMAIN_COLOR, 0.3)
    ctx.beginPath()
    ctx.ellipse(rightX, coCenterY, setW, coSetH / 2, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    // Labels — position above each ellipse
    const domLabelY = domCenterY - setH / 2 - 14
    const coLabelY = coCenterY - coSetH / 2 - 14
    const labelY = Math.min(domLabelY, coLabelY)
    ctx.fillStyle = withAlpha(DOMAIN_COLOR, 0.7)
    ctx.font = '16px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('A (Domain)', leftX, labelY)
    ctx.fillStyle = withAlpha(CODOMAIN_COLOR, 0.7)
    ctx.fillText('B (Codomain)', rightX, labelY)

    // Arrows
    for (const a of arrows) {
      const from = domainNodes[a.from]
      const to = codomainNodes[a.to]
      drawArrow(ctx, from.x + 14, from.y, to.x - 14, to.y, {
        color: withAlpha(ARROW_COLOR, 0.7),
        width: 2,
        headSize: 8,
        curve: 10
      })
    }

    // Domain nodes
    for (let i = 0; i < domainNodes.length; i++) {
      const n = domainNodes[i]
      const isSelected = i === selectedDomain
      const gColor = isSelected ? '#ffffff' : DOMAIN_COLOR
      drawGlow(ctx, n.x, n.y, 28, gColor, isSelected ? 0.6 : 0.3)
      drawParticle(ctx, n.x, n.y, n.r, gColor)
      ctx.fillStyle = '#fff'
      ctx.font = '15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(n.label, n.x, n.y)
    }

    // Codomain nodes
    for (const n of codomainNodes) {
      drawGlow(ctx, n.x, n.y, 28, CODOMAIN_COLOR, 0.3)
      drawParticle(ctx, n.x, n.y, n.r, CODOMAIN_COLOR)
      ctx.fillStyle = '#fff'
      ctx.font = '15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(n.label, n.x, n.y)
    }

    // Feedback
    if (feedbackText) {
      ctx.fillStyle = feedbackColor
      ctx.font = '14px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(feedbackText, width / 2, height - 20)
    }

    // Instruction
    ctx.fillStyle = withAlpha('#aaaaaa', 0.6)
    ctx.font = '13px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      selectedDomain >= 0
        ? 'Now click an element in B to complete the mapping'
        : 'Click an element in A, then click an element in B to draw an arrow',
      width / 2, Math.max(16, labelY - 22)
    )

    animId = requestAnimationFrame(draw)
  }

  function handleClick(mx, my) {
    if (selectedDomain < 0) {
      // Try to select a domain node
      const idx = domainNodes.findIndex(n => hitTest(mx, my, n.x, n.y, 20))
      if (idx >= 0) {
        selectedDomain = idx
        // Remove existing arrow from this domain element
        arrows = arrows.filter(a => a.from !== idx)
      }
    } else {
      // Try to select a codomain node
      const idx = codomainNodes.findIndex(n => hitTest(mx, my, n.x, n.y, 20))
      if (idx >= 0) {
        arrows = [...arrows.filter(a => a.from !== selectedDomain), { from: selectedDomain, to: idx }]
        selectedDomain = -1
      } else {
        // Clicked elsewhere, deselect
        selectedDomain = -1
      }
    }
  }

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect()
    handleClick(e.clientX - rect.left, e.clientY - rect.top)
  })

  canvas.addEventListener('touchstart', e => {
    e.preventDefault()
    const rect = canvas.getBoundingClientRect()
    const touch = e.touches[0]
    handleClick(touch.clientX - rect.left, touch.clientY - rect.top)
  }, { passive: false })

  // Control buttons
  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  const checkButtons = [
    { label: 'Injective?', check: 'isInjective' },
    { label: 'Surjective?', check: 'isSurjective' },
    { label: 'Bijective?', check: 'isBijective' }
  ]

  for (const cb of checkButtons) {
    const btn = document.createElement('button')
    btn.className = 'viz-btn'
    btn.textContent = cb.label
    btn.style.cssText = `
      padding:8px 16px;border:1px solid ${ACCENT};background:transparent;
      color:${ACCENT};border-radius:4px;cursor:pointer;font-size:14px;
      transition:background 0.2s;
    `
    btn.addEventListener('mouseenter', () => {
      btn.style.background = withAlpha(ACCENT, 0.15)
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'transparent'
    })
    btn.addEventListener('click', () => {
      const analysis = analyzeMapping(domainNodes, codomainNodes, arrows)
      if (!analysis.isFunction) {
        feedbackText = 'Not a valid function yet. Every domain element needs exactly one arrow.'
        feedbackColor = '#ff6644'
        return
      }
      const result = analysis[cb.check]
      if (cb.check === 'isInjective') {
        feedbackText = result
          ? 'Yes! Each codomain element is hit at most once.'
          : 'No. Two domain elements map to the same codomain element.'
      } else if (cb.check === 'isSurjective') {
        feedbackText = result
          ? 'Yes! Every codomain element is reached.'
          : 'No. Some codomain elements have no arrow pointing to them.'
      } else {
        feedbackText = result
          ? 'Yes! A perfect one-to-one correspondence.'
          : 'No. The function is not both injective and surjective.'
      }
      feedbackColor = result ? '#00ff88' : '#ff6644'
    })
    btnRow.appendChild(btn)
  }

  const clearBtn = document.createElement('button')
  clearBtn.textContent = 'Clear Arrows'
  clearBtn.className = 'viz-btn'
  clearBtn.style.cssText = `
    padding:8px 16px;border:1px solid #ff6666;background:transparent;
    color:#ff6666;border-radius:4px;cursor:pointer;font-size:14px;
    transition:background 0.2s;
  `
  clearBtn.addEventListener('click', () => {
    arrows = []
    selectedDomain = -1
    feedbackText = ''
  })
  btnRow.appendChild(clearBtn)

  container.appendChild(btnRow)

  animId = requestAnimationFrame(draw)
  canvas._cleanup = () => { if (animId) cancelAnimationFrame(animId) }
}

const visualSection = {
  type: 'visual',
  render: renderFunctionVisual
}

// ---------------------------------------------------------------------------
// Section: Exercise — Multiple Choice
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch02-function-property',
    type: 'multiple-choice',
    title: 'Identify the Property',
    prompt: `
      <p>Consider $f : \\{1, 2, 3\\} \\to \\{a, b, c, d\\}$ defined by:</p>
      <p>$$f(1) = a, \\quad f(2) = c, \\quad f(3) = d$$</p>
      <p>What property does this function have?</p>
    `,
    options: [
      {
        label: 'Injective (one-to-one)',
        correct: true,
        feedback: 'Correct! Each output is distinct, so no two inputs share the same image.'
      },
      {
        label: 'Surjective (onto)',
        correct: false,
        feedback: 'Not quite. The element $b$ in the codomain is not mapped to by any input.'
      },
      {
        label: 'Bijective',
        correct: false,
        feedback: 'A bijection requires both injectivity and surjectivity. Here $b$ is unreached.'
      },
      {
        label: 'Neither injective nor surjective',
        correct: false,
        feedback: 'Look again. Are any two inputs mapped to the same output?'
      }
    ],
    hints: [
      'Check: do any two different inputs give the same output?',
      'Check: is every element in {a, b, c, d} hit by some input?',
      'f(1)=a, f(2)=c, f(3)=d. Three distinct outputs, but b is missing.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Section: Deeper content on inverse functions
// ---------------------------------------------------------------------------

const inverseContent = {
  type: 'content',
  html: `
    <h2>Inverse Functions</h2>
    <p>
      If $f : A \\to B$ is a bijection, then there exists an <strong>inverse
      function</strong> $f^{-1} : B \\to A$ that undoes $f$:
    </p>
    <p>$$f^{-1}(f(a)) = a \\quad \\text{and} \\quad f(f^{-1}(b)) = b$$</p>
    <p>
      In other words, $f^{-1} \\circ f = \\text{id}_A$ and
      $f \\circ f^{-1} = \\text{id}_B$. The function and its inverse perfectly
      cancel each other.
    </p>
    <p>
      Only bijections have inverses. If $f$ is not injective, you cannot
      determine which input produced a given output. If $f$ is not surjective,
      $f^{-1}$ would have no defined value for the unreached elements.
    </p>
    <p>
      Invertibility is the mathematical expression of perfect information
      preservation. Nothing is lost, nothing is left unreachable. When we study
      isomorphisms in category theory, we will see that invertibility generalizes
      far beyond sets and functions. Two mathematical objects are "the same" in
      a deep structural sense precisely when an invertible arrow connects them.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Functions as structure
// ---------------------------------------------------------------------------

const structureContent = {
  type: 'content',
  html: `
    <h2>Functions as the Grammar of Mathematics</h2>
    <p>
      Sets are the nouns of mathematics. Functions are the verbs. A set tells you
      <em>what exists</em>; a function tells you <em>how things relate</em>.
    </p>
    <p>
      Nearly every concept in mathematics can be rephrased in terms of functions.
      A sequence is a function from $\\mathbb{N}$ to some set. A curve is a
      function from an interval to a space. A probability distribution is a
      function from events to $[0, 1]$. Even a number can be seen as a function
      (a constant function that maps everything to itself).
    </p>
    <p>
      This is why category theory, which we will reach in Chapter 6, takes
      arrows (morphisms, the generalization of functions) as its primary
      concern. The objects matter, but the arrows between them matter more.
      Structure is not in the things; it is in the <em>mappings</em> between
      things.
    </p>
    <p>
      As we will see, this has deep implications for consciousness. If conscious
      experience is a <em>mapping</em> from physical states to phenomenal states,
      then the properties of that mapping (is it injective? surjective? does it
      preserve structure?) determine everything about the relationship between
      brain and mind.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Bridge
// ---------------------------------------------------------------------------

const bridgeSection = {
  type: 'bridge',
  html: `
    <blockquote class="bridge-quote">
      <p>
        Imagine a function from brain states to conscious experiences. If it's not
        injective, different brain states produce the same experience &mdash; we lose
        resolution. If it's not surjective, some experiences have no physical
        basis. A bijection would mean perfect correspondence. But does consciousness
        <em>preserve structure</em>? To answer that, we need to define structure
        itself...
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch02',
  title: 'The Arrow',
  subtitle: 'Functions',
  theme: {
    accent: '#00d4aa',
    bg: '#050510'
  },
  heroImage: '../images/ch02.png',
  sections: [
    introContent,
    quiz1,
    propertiesContent,
    quiz2,
    visualSection,
    compositionContent,
    quiz3,
    exerciseSection,
    inverseContent,
    quiz4,
    structureContent,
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
