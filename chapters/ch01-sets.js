// ch01-sets.js — Chapter 1: The Gathering (Sets)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  drawSet, hitTest, lerp, withAlpha, dist, randomInRange
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const ACCENT = '#00f0ff'
const BG = '#050510'

function makeElement(x, y, label, color) {
  return { x, y, label, r: 8, color: color || ACCENT }
}

function isInsideEllipse(px, py, cx, cy, rx, ry) {
  const dx = px - cx
  const dy = py - cy
  return (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1
}

function computeHighlight(elements, setA, setB) {
  const inA = elements.filter(e => isInsideEllipse(e.x, e.y, setA.cx, setA.cy, setA.rx, setA.ry))
  const inB = elements.filter(e => isInsideEllipse(e.x, e.y, setB.cx, setB.cy, setB.rx, setB.ry))
  return { inA, inB }
}

// ---------------------------------------------------------------------------
// Sections: Content
// ---------------------------------------------------------------------------

const introContent = {
  type: 'content',
  html: `
    <h2>What Is a Set?</h2>
    <p>
      Before we can talk about structure, transformation, or consciousness, we need
      the most fundamental act of mathematics: <em>gathering things together</em>.
    </p>
    <p>
      A <strong>set</strong> is a well-defined collection of distinct objects. These
      objects are called <strong>elements</strong> or <strong>members</strong>. We write
      a set by listing its elements inside curly braces:
    </p>
    <p>$$A = \\{1, 2, 3\\}$$</p>
    <p>
      The element $2$ belongs to $A$. We write this as $2 \\in A$ and read it as
      "2 is an element of A." If something is not in the set, we write $4 \\notin A$.
    </p>
    <p>
      Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition is ignored:
      $\\{1, 1, 2\\} = \\{1, 2\\}$. A set is defined entirely by <em>what</em> it
      contains, not by how we describe it.
    </p>
    <p>
      There is exactly one set with no elements at all. It is called the
      <strong>empty set</strong> and written $\\emptyset$ or $\\{\\}$. It is the
      mathematical void, and like silence in music, it turns out to be
      surprisingly important.
    </p>
  `
}

const operationsContent = {
  type: 'content',
  html: `
    <h2>Operations on Sets</h2>
    <p>
      Given two sets $A$ and $B$, we can combine them in several ways. Each
      operation captures a different logical relationship.
    </p>
    <h3>Union: $A \\cup B$</h3>
    <p>
      The <strong>union</strong> of $A$ and $B$ is the set of elements that belong
      to $A$ <em>or</em> $B$ (or both):
    </p>
    <p>$$A \\cup B = \\{x \\mid x \\in A \\text{ or } x \\in B\\}$$</p>
    <h3>Intersection: $A \\cap B$</h3>
    <p>
      The <strong>intersection</strong> is the set of elements in <em>both</em>
      $A$ and $B$:
    </p>
    <p>$$A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}$$</p>
    <h3>Difference: $A - B$</h3>
    <p>
      The <strong>set difference</strong> $A - B$ (also written $A \\setminus B$) contains
      everything in $A$ that is <em>not</em> in $B$:
    </p>
    <p>$$A - B = \\{x \\mid x \\in A \\text{ and } x \\notin B\\}$$</p>
    <h3>Subset: $A \\subseteq B$</h3>
    <p>
      We say $A$ is a <strong>subset</strong> of $B$ if every element of $A$ is also
      in $B$. Every set is a subset of itself, and $\\emptyset$ is a subset of every
      set. This last fact is vacuously true: there is no element in $\\emptyset$ that
      fails the condition.
    </p>
  `
}

const powerSetContent = {
  type: 'content',
  html: `
    <h2>The Power Set</h2>
    <p>
      Here is where sets become unexpectedly powerful. The <strong>power set</strong>
      $\\mathcal{P}(A)$ of a set $A$ is the set of <em>all subsets</em> of $A$,
      including $\\emptyset$ and $A$ itself.
    </p>
    <p>
      If $A = \\{a, b\\}$, then:
    </p>
    <p>$$\\mathcal{P}(A) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}$$</p>
    <p>
      Count them: four subsets. The original set had two elements. This is not
      a coincidence.
    </p>
    <p>
      <strong>Theorem:</strong> If $|A| = n$, then $|\\mathcal{P}(A)| = 2^n$.
    </p>
    <p>
      Why $2^n$? For each element, you have a binary choice: include it or exclude
      it. That is two choices per element, and $n$ independent choices give $2^n$
      possible subsets. This exponential growth means the power set is always
      <em>strictly larger</em> than the original set, a fact that will become
      devastating when we meet infinity in Chapter 3.
    </p>
    <p>
      For now, notice something subtle: sets can contain other sets. The power set
      is a set whose elements are themselves sets. Mathematics builds its towers
      from this single recursive trick.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Set Membership
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch01-q1',
    type: 'multiple-choice',
    title: 'Set Membership',
    prompt: `
      <p>Let $A = \\{1, 2, \\{3\\}\\}$. Which of the following is true?</p>
    `,
    options: [
      {
        label: '$3 \\notin A$ but $\\{3\\} \\in A$',
        correct: true,
        feedback: 'The element 3 by itself is not listed in A, but the set {3} is.'
      },
      {
        label: '$3 \\in A$ and $\\{3\\} \\in A$',
        correct: false,
        feedback: 'Look carefully: A contains 1, 2, and {3}. The number 3 is not the same as the set {3}.'
      },
      {
        label: '$\\{1\\} \\in A$',
        correct: false,
        feedback: 'A contains 1, not {1}. The element 1 and the set {1} are different objects.'
      },
      {
        label: '$3 \\in A$ and $\\{3\\} \\notin A$',
        correct: false,
        feedback: 'The set {3} is explicitly listed as an element. The number 3 alone is not.'
      }
    ],
    successMsg: 'Correct! Sets can contain other sets. The element {3} is a set that belongs to A, but the number 3 does not.',
    hints: [
      'List the elements of A: they are 1, 2, and {3}.',
      'An element and a set containing that element are different objects.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Set Operations
// ---------------------------------------------------------------------------

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch01-q2',
    type: 'drag-drop',
    title: 'Match the Operation',
    prompt: `
      <p>Let $A = \\{1,2,3\\}$ and $B = \\{2,3,4\\}$. Drag the correct results
      into the target area.</p>
    `,
    targetLabel: 'Results of A \u222A B',
    items: [
      { id: 'u1', label: '{1, 2, 3, 4}', correct: true },
      { id: 'u2', label: '{2, 3}', correct: false },
      { id: 'u3', label: '{1}', correct: false },
      { id: 'u4', label: '{1, 2, 3, 4, 5}', correct: false }
    ],
    successMsg: 'Correct! The union contains every element that appears in A or B (or both).',
    failMsg: 'The union A \u222A B includes all elements from both sets. No extras, no omissions.',
    hints: [
      'Union means "everything in A or B."',
      'List all distinct elements: 1, 2, 3 from A and 2, 3, 4 from B.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Membership vs Subset
// ---------------------------------------------------------------------------

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch01-q3',
    type: 'multiple-choice',
    title: 'Membership vs Subset',
    prompt: `
      <p>Let $A = \\{1, 2, 3\\}$. Which statement correctly uses $\\in$ vs $\\subseteq$?</p>
    `,
    options: [
      {
        label: '$1 \\in A$ and $\\{1, 2\\} \\subseteq A$',
        correct: true,
        feedback: '1 is an element of A, and every element of {1,2} is also in A.'
      },
      {
        label: '$\\{1\\} \\in A$ and $1 \\subseteq A$',
        correct: false,
        feedback: '{1} is a set, and it is not listed as an element. 1 is not a set, so \u2286 does not apply.'
      },
      {
        label: '$1 \\subseteq A$ and $\\{1,2\\} \\in A$',
        correct: false,
        feedback: '\u2208 is for elements, \u2286 is for sets. 1 is an element, not a subset.'
      },
      {
        label: '$\\{1, 2, 3, 4\\} \\subseteq A$',
        correct: false,
        feedback: '{1,2,3,4} is not a subset of A because 4 \u2209 A.'
      }
    ],
    successMsg: 'Correct! \u2208 relates an element to a set, while \u2286 relates a set to a set.',
    hints: [
      '\u2208 means "is an element of." \u2286 means "every element of the left set is in the right set."',
      'A number like 1 can be \u2208 a set, but not \u2286 a set (unless you treat 1 as a set in von Neumann encoding).'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Von Neumann Construction
// ---------------------------------------------------------------------------

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch01-q4',
    type: 'proof-step',
    title: 'The Von Neumann Numbers',
    prompt: 'Build the first three natural numbers from the empty set using the von Neumann construction.',
    steps: [
      {
        premise: 'In the von Neumann construction, $0$ is defined as...',
        options: [
          { label: '$0 = \\emptyset$', correct: true },
          { label: '$0 = \\{0\\}$', correct: false }
        ]
      },
      {
        premise: 'The successor of $n$ is $S(n) = n \\cup \\{n\\}$. So $1 = S(0) = $',
        options: [
          { label: '$\\{\\emptyset\\}$', correct: true },
          { label: '$\\{1\\}$', correct: false }
        ]
      },
      {
        premise: 'And $2 = S(1) = 1 \\cup \\{1\\} = $',
        options: [
          { label: '$\\{\\emptyset, \\{\\emptyset\\}\\}$', correct: true },
          { label: '$\\{\\{\\emptyset\\}, \\{\\{\\emptyset\\}\\}\\}$', correct: false }
        ]
      }
    ],
    successMsg: 'Numbers from nothing! Every natural number is a set of all smaller numbers.',
    hints: [
      'Start from nothing: 0 = \u2205.',
      'Each successor includes all previous numbers as elements.',
      '2 contains 0 and 1, which are \u2205 and {\u2205}.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Section: Interactive Visual — Venn Diagram
// ---------------------------------------------------------------------------

function renderSetVisual(container) {
  const wrapper = document.createElement('div')
  wrapper.className = 'visual-controls'

  const { canvas, ctx, width, height } = createCanvas(container, { height: 420 })

  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  const modes = ['all', 'union', 'intersection', 'difference']
  const modeLabels = {
    all: 'All Elements',
    union: 'A \u222A B',
    intersection: 'A \u2229 B',
    difference: 'A \u2212 B'
  }

  let activeMode = 'all'

  const ellipseR = Math.min(120, width * 0.16)
  const ellipseRY = Math.min(100, height * 0.22)
  const setA = { cx: width * 0.38, cy: height / 2, rx: ellipseR, ry: ellipseRY }
  const setB = { cx: width * 0.62, cy: height / 2, rx: ellipseR, ry: ellipseRY }

  const pairSpacing = 50
  let elements = [
    makeElement(setA.cx - 40, setA.cy - pairSpacing / 2, '1', '#00f0ff'),
    makeElement(setA.cx - 40, setA.cy + pairSpacing / 2, '2', '#00f0ff'),
    makeElement(width * 0.50, setA.cy - pairSpacing / 2, '3', '#00f0ff'),
    makeElement(width * 0.50, setA.cy + pairSpacing / 2, '4', '#00f0ff'),
    makeElement(setB.cx + 40, setB.cy - pairSpacing / 2, '5', '#00f0ff'),
    makeElement(setB.cx + 40, setB.cy + pairSpacing / 2, '6', '#00f0ff')
  ]

  let dragIdx = -1
  let animId = null
  let particles = Array.from({ length: 40 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.2, 0.2),
    vy: randomInRange(-0.2, 0.2),
    r: randomInRange(1, 2.5),
    alpha: randomInRange(0.05, 0.15)
  }))

  function colorForElement(el) {
    const inA = isInsideEllipse(el.x, el.y, setA.cx, setA.cy, setA.rx, setA.ry)
    const inB = isInsideEllipse(el.x, el.y, setB.cx, setB.cy, setB.rx, setB.ry)

    if (activeMode === 'all') return ACCENT
    if (activeMode === 'union') return (inA || inB) ? '#00ff88' : withAlpha(ACCENT, 0.2)
    if (activeMode === 'intersection') return (inA && inB) ? '#ffcc00' : withAlpha(ACCENT, 0.2)
    if (activeMode === 'difference') return (inA && !inB) ? '#ff6644' : withAlpha(ACCENT, 0.2)
    return ACCENT
  }

  function regionAlpha(mode, region) {
    if (mode === 'all') return 0.04
    if (mode === 'union') return (region === 'a' || region === 'b' || region === 'ab') ? 0.12 : 0.02
    if (mode === 'intersection') return region === 'ab' ? 0.15 : 0.02
    if (mode === 'difference') return region === 'a' ? 0.12 : 0.02
    return 0.04
  }

  function draw() {
    clearCanvas(ctx, width, height, BG)

    // Background particles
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

    // Set A fill
    ctx.fillStyle = withAlpha('#00f0ff', regionAlpha(activeMode, 'a'))
    ctx.beginPath()
    ctx.ellipse(setA.cx, setA.cy, setA.rx, setA.ry, 0, 0, Math.PI * 2)
    ctx.fill()

    // Set B fill
    ctx.fillStyle = withAlpha('#00f0ff', regionAlpha(activeMode, 'b'))
    ctx.beginPath()
    ctx.ellipse(setB.cx, setB.cy, setB.rx, setB.ry, 0, 0, Math.PI * 2)
    ctx.fill()

    // Set outlines
    ctx.strokeStyle = withAlpha(ACCENT, 0.5)
    ctx.lineWidth = 2
    ctx.setLineDash([6, 4])

    ctx.beginPath()
    ctx.ellipse(setA.cx, setA.cy, setA.rx, setA.ry, 0, 0, Math.PI * 2)
    ctx.stroke()

    ctx.beginPath()
    ctx.ellipse(setB.cx, setB.cy, setB.rx, setB.ry, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    // Labels — position above ellipses
    ctx.fillStyle = withAlpha(ACCENT, 0.8)
    ctx.font = '20px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('A', setA.cx, setA.cy - setA.ry - 16)
    ctx.fillText('B', setB.cx, setB.cy - setB.ry - 16)

    // Elements
    for (const el of elements) {
      const c = colorForElement(el)
      drawGlow(ctx, el.x, el.y, 22, c, 0.4)
      drawParticle(ctx, el.x, el.y, el.r, c)
      ctx.fillStyle = '#fff'
      ctx.font = '14px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(el.label, el.x, el.y + 22)
    }

    // Mode label
    ctx.fillStyle = '#fff'
    ctx.font = '16px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(modeLabels[activeMode], width / 2, 28)

    animId = requestAnimationFrame(draw)
  }

  // Mouse / touch interaction — drag elements
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { mx: clientX - rect.left, my: clientY - rect.top }
  }

  canvas.addEventListener('mousedown', e => {
    const { mx, my } = getCanvasPos(e)
    dragIdx = elements.findIndex(el => hitTest(mx, my, el.x, el.y, 18))
  })

  canvas.addEventListener('mousemove', e => {
    if (dragIdx < 0) return
    const { mx, my } = getCanvasPos(e)
    elements = elements.map((el, i) =>
      i === dragIdx ? { ...el, x: mx, y: my } : el
    )
  })

  canvas.addEventListener('mouseup', () => { dragIdx = -1 })
  canvas.addEventListener('mouseleave', () => { dragIdx = -1 })

  canvas.addEventListener('touchstart', e => {
    e.preventDefault()
    const { mx, my } = getCanvasPos(e)
    dragIdx = elements.findIndex(el => hitTest(mx, my, el.x, el.y, 24))
  }, { passive: false })

  canvas.addEventListener('touchmove', e => {
    if (dragIdx < 0) return
    e.preventDefault()
    const { mx, my } = getCanvasPos(e)
    elements = elements.map((el, i) =>
      i === dragIdx ? { ...el, x: mx, y: my } : el
    )
  }, { passive: false })

  canvas.addEventListener('touchend', () => { dragIdx = -1 })

  // Buttons
  for (const m of modes) {
    const btn = document.createElement('button')
    btn.className = 'viz-btn'
    btn.textContent = modeLabels[m]
    btn.style.cssText = `
      padding:8px 16px;border:1px solid ${ACCENT};background:transparent;
      color:${ACCENT};border-radius:4px;cursor:pointer;font-size:14px;
      transition:background 0.2s, color 0.2s;
    `
    btn.addEventListener('mouseenter', () => {
      btn.style.background = withAlpha(ACCENT, 0.15)
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.background = m === activeMode ? withAlpha(ACCENT, 0.2) : 'transparent'
    })
    btn.addEventListener('click', () => {
      activeMode = m
      for (const b of btnRow.children) {
        b.style.background = 'transparent'
      }
      btn.style.background = withAlpha(ACCENT, 0.2)
    })
    if (m === 'all') btn.style.background = withAlpha(ACCENT, 0.2)
    btnRow.appendChild(btn)
  }

  const hint = document.createElement('p')
  hint.style.cssText = 'text-align:center;color:#aaa;font-size:13px;margin-top:8px;'
  hint.textContent = 'Drag elements between sets. Use buttons to highlight operations.'

  container.appendChild(btnRow)
  container.appendChild(hint)

  animId = requestAnimationFrame(draw)

  // Store cleanup reference
  canvas._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

const visualSection = {
  type: 'visual',
  render: renderSetVisual
}

// ---------------------------------------------------------------------------
// Section: More content on subsets
// ---------------------------------------------------------------------------

const subsetsContent = {
  type: 'content',
  html: `
    <h2>Subsets and Belonging</h2>
    <p>
      There is a crucial distinction between $\\in$ and $\\subseteq$. The symbol
      $\\in$ means <em>membership</em>: an element belongs to a set. The symbol
      $\\subseteq$ means <em>inclusion</em>: every element of one set is also in
      another.
    </p>
    <p>
      Consider $A = \\{1, 2, 3\\}$. Then $1 \\in A$ (membership), and
      $\\{1, 2\\} \\subseteq A$ (inclusion). But $1 \\not\\subseteq A$ because $1$
      is not a set of elements from $A$; it <em>is</em> an element of $A$.
    </p>
    <p>
      This distinction between levels matters deeply. A library contains books.
      A book contains chapters. Chapters are not members of the library; they
      are members of books. When we confuse levels, paradoxes arise. We will
      meet those paradoxes soon enough.
    </p>
    <p>
      For now, hold this thought: mathematics is built in layers, and each layer
      collects the objects of the layer below. Sets of numbers. Sets of sets of
      numbers. Power sets of power sets. The hierarchy ascends, and at every
      rung, new structure emerges that was invisible from below.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Exercise — Power Set drag-drop
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch01-power-set',
    type: 'drag-drop',
    title: 'Power Set Recognition',
    prompt: `
      <p>Which of these are elements of the power set $\\mathcal{P}(\\{a, b\\})$?</p>
      <p>Drag the correct subsets into the target area.</p>
    `,
    targetLabel: 'Elements of P({a, b})',
    items: [
      { id: 'empty', label: '\u2205', correct: true },
      { id: 'a', label: '{a}', correct: true },
      { id: 'b', label: '{b}', correct: true },
      { id: 'ab', label: '{a, b}', correct: true },
      { id: 'abc', label: '{a, b, c}', correct: false }
    ],
    successMsg: 'Exactly right. Four subsets, because 2\u00B2 = 4. The element c is not in the original set, so {a, b, c} cannot be a subset.',
    failMsg: 'Remember: a subset can only contain elements from the original set. And don\'t forget the empty set!',
    hints: [
      'The power set of {a, b} has 2\u00B2 = 4 elements.',
      'Every subset must only contain elements that are in {a, b}.',
      'The empty set is a subset of every set.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Section: Closing reflection
// ---------------------------------------------------------------------------

const reflectionContent = {
  type: 'content',
  html: `
    <h2>Why Sets Matter</h2>
    <p>
      At first glance, sets seem almost trivially simple. Collect some things
      together, give the collection a name. But this simplicity is deceptive.
    </p>
    <p>
      Every mathematical object you have ever encountered, from numbers to
      functions to geometric spaces, can be built from sets. Natural numbers
      are sets (in the von Neumann construction, $0 = \\emptyset$,
      $1 = \\{\\emptyset\\}$, $2 = \\{\\emptyset, \\{\\emptyset\\}\\}$, and so on).
      Functions are sets of ordered pairs. Spaces are sets with additional
      structure.
    </p>
    <p>
      The act of gathering, the formation of a set, is the most primitive act
      of distinguishing <em>this</em> from <em>everything else</em>. It is the
      mathematical analog of attention: selecting some things from the background
      and binding them into a unity.
    </p>
    <p>
      We will return to this idea. For now, we move forward with our vocabulary:
      sets, elements, membership, union, intersection, subsets, power sets.
      These are the raw materials. Next, we learn what happens when sets
      <em>reach across</em> to one another.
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
        Consciousness might <em>be</em> a kind of set &mdash; experiences bundled
        together. But sets just collect. They don't explain how elements relate,
        how one experience transforms into another. For that, we need something
        that <strong>connects</strong>...
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch01',
  title: 'The Gathering',
  subtitle: 'Sets',
  theme: {
    accent: '#00f0ff',
    bg: '#050510'
  },
  heroImage: '../images/ch01.png',
  sections: [
    introContent,
    quiz1,
    operationsContent,
    quiz2,
    visualSection,
    subsetsContent,
    quiz3,
    powerSetContent,
    exerciseSection,
    reflectionContent,
    quiz4,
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
