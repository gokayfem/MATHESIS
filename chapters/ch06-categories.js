// ch06-categories.js — Chapter 6: The Pattern — Categories

import {
  createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow,
  drawCommutativeDiagram, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'

const ACCENT = '#4488ff'
const ACCENT_ALT = '#66aaff'
const COMPOSITE_COLOR = '#ff8844'
const IDENTITY_COLOR = '#44ff88'
const BG = '#050510'

// ---------------------------------------------------------------------------
// Helpers (immutable)
// ---------------------------------------------------------------------------

function makeObject(label, x, y) {
  return { label, x, y, r: 24 }
}

function makeMorphism(fromLabel, toLabel, label) {
  return { from: fromLabel, to: toLabel, label }
}

function findObject(objects, x, y) {
  return objects.find(o => dist(x, y, o.x, o.y) < o.r + 8)
}

function compositeLabel(m1, m2) {
  return `${m2.label}\u2218${m1.label}`
}

function morphismExists(morphisms, from, to) {
  return morphisms.some(m => m.from === from && m.to === to)
}

function findCompositions(morphisms) {
  const results = []
  for (const m1 of morphisms) {
    for (const m2 of morphisms) {
      if (m1.to === m2.from && m1.from !== m2.to) {
        const compLabel = compositeLabel(m1, m2)
        const exists = morphisms.some(
          m => m.from === m1.from && m.to === m2.to
        )
        results.push({
          first: m1,
          second: m2,
          from: m1.from,
          to: m2.to,
          label: compLabel,
          alreadyExists: exists
        })
      }
    }
  }
  return results
}

// ---------------------------------------------------------------------------
// Visual: Interactive Commutative Diagram Builder
// ---------------------------------------------------------------------------

function renderCategoryVisual(container) {
  const wrapper = document.createElement('div')
  wrapper.style.cssText = 'position:relative;width:100%;'

  const controls = document.createElement('div')
  controls.style.cssText =
    'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;align-items:center;'

  const btnCheck = document.createElement('button')
  btnCheck.className = 'check-btn'
  btnCheck.textContent = 'Check Composition'

  const btnIdentity = document.createElement('button')
  btnIdentity.className = 'check-btn'
  btnIdentity.textContent = 'Add Identities'

  const btnReset = document.createElement('button')
  btnReset.className = 'check-btn'
  btnReset.textContent = 'Reset'

  controls.appendChild(btnCheck)
  controls.appendChild(btnIdentity)
  controls.appendChild(btnReset)

  const infoPanel = document.createElement('div')
  infoPanel.style.cssText =
    'font:13px/1.5 Georgia,serif;color:#aaa;padding:10px 0;min-height:40px;'

  wrapper.appendChild(controls)
  wrapper.appendChild(infoPanel)
  container.appendChild(wrapper)

  const { canvas, ctx } = createCanvas(container, { height: 400 })

  let state = buildInitialState(canvas.width / (window.devicePixelRatio || 1),
    canvas.height / (window.devicePixelRatio || 1))

  function buildInitialState(w, h) {
    const cx = w / 2
    const cy = h / 2
    return {
      objects: [
        makeObject('A', cx - 140, cy - 100),
        makeObject('B', cx + 140, cy - 100),
        makeObject('C', cx + 140, cy + 100),
        makeObject('D', cx - 140, cy + 100)
      ],
      morphisms: [],
      selected: null,
      composites: [],
      identities: false,
      message: 'Click two objects to add a morphism (arrow) between them.'
    }
  }

  function updateInfo() {
    if (state.morphisms.length === 0) {
      infoPanel.innerHTML = '<em>No morphisms yet. Click two objects to connect them.</em>'
      return
    }
    const lines = state.morphisms.map(m => {
      const isComp = state.composites.some(
        c => c.from === m.from && c.to === m.to
      )
      const isId = m.from === m.to
      const style = isComp ? `color:${COMPOSITE_COLOR}` :
        isId ? `color:${IDENTITY_COLOR}` : `color:${ACCENT_ALT}`
      return `<span style="${style}">${m.label}: ${m.from} \u2192 ${m.to}</span>`
    })
    infoPanel.innerHTML = lines.join(' &nbsp;|&nbsp; ')
  }

  function draw() {
    const w = canvas.width / (window.devicePixelRatio || 1)
    const h = canvas.height / (window.devicePixelRatio || 1)
    clearCanvas(ctx, w, h, BG)

    // Draw morphism arrows
    for (const m of state.morphisms) {
      const from = state.objects.find(o => o.label === m.from)
      const to = state.objects.find(o => o.label === m.to)
      if (!from || !to) continue

      const isComposite = state.composites.some(
        c => c.from === m.from && c.to === m.to
      )
      const isIdentity = m.from === m.to

      if (isIdentity) {
        drawIdentityLoop(ctx, from, IDENTITY_COLOR, m.label)
      } else {
        const parallel = state.morphisms.filter(
          other => other.from === m.from && other.to === m.to
        )
        const idx = parallel.indexOf(m)
        const curve = parallel.length > 1 ? (idx - (parallel.length - 1) / 2) * 40 : 0

        const color = isComposite ? COMPOSITE_COLOR : ACCENT
        const dx = to.x - from.x
        const dy = to.y - from.y
        const len = Math.sqrt(dx * dx + dy * dy)
        const nx = dx / len
        const ny = dy / len
        const startX = from.x + nx * from.r
        const startY = from.y + ny * from.r
        const endX = to.x - nx * to.r
        const endY = to.y - ny * to.r

        drawArrow(ctx, startX, startY, endX, endY, {
          color,
          width: isComposite ? 2.5 : 1.8,
          curve,
          headSize: 9
        })

        const mx = (startX + endX) / 2 + (curve ? curve * 0.6 * (-ny) : 0)
        const my = (startY + endY) / 2 + (curve ? curve * 0.6 * nx : 0)
        ctx.fillStyle = isComposite ? COMPOSITE_COLOR : '#ccc'
        ctx.font = 'italic 14px Georgia, serif'
        ctx.textAlign = 'center'
        ctx.fillText(m.label, mx, my - 8)
      }
    }

    // Draw objects
    for (const obj of state.objects) {
      const isSelected = state.selected === obj.label
      const glowR = isSelected ? 36 : 26
      const glowIntensity = isSelected ? 0.8 : 0.4
      drawGlow(ctx, obj.x, obj.y, glowR, ACCENT, glowIntensity)

      ctx.fillStyle = isSelected ? '#fff' : ACCENT
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.r, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = isSelected ? ACCENT : '#fff'
      ctx.font = 'bold 18px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(obj.label, obj.x, obj.y)
    }

    // Message
    if (state.message) {
      ctx.fillStyle = withAlpha('#ffffff', 0.5)
      ctx.font = '12px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(state.message, w / 2, h - 16)
    }
  }

  function drawIdentityLoop(context, obj, color, label) {
    context.save()
    context.strokeStyle = color
    context.lineWidth = 1.8
    context.beginPath()
    context.arc(obj.x, obj.y - obj.r - 14, 14, 0.3 * Math.PI, 2.7 * Math.PI)
    context.stroke()
    context.fillStyle = color
    context.font = 'italic 12px Georgia, serif'
    context.textAlign = 'center'
    context.fillText(label, obj.x, obj.y - obj.r - 34)
    context.restore()
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const clicked = findObject(state.objects, mx, my)

    if (!clicked) {
      state = { ...state, selected: null, message: '' }
    } else if (state.selected === null) {
      state = { ...state, selected: clicked.label, message: `Selected ${clicked.label}. Click another object to add morphism.` }
    } else {
      const from = state.selected
      const to = clicked.label
      if (from !== to && !morphismExists(state.morphisms, from, to)) {
        const count = state.morphisms.filter(m => m.from !== m.to).length
        const label = ['f', 'g', 'h', 'k', 'p', 'q'][count] || `m${count}`
        state = {
          ...state,
          morphisms: [...state.morphisms, makeMorphism(from, to, label)],
          selected: null,
          message: `Added ${label}: ${from} \u2192 ${to}`
        }
      } else {
        state = { ...state, selected: null, message: from === to ? 'Use "Add Identities" for self-loops.' : 'Morphism already exists.' }
      }
    }
    draw()
    updateInfo()
  })

  btnCheck.addEventListener('click', () => {
    const comps = findCompositions(state.morphisms)
    if (comps.length === 0) {
      state = { ...state, composites: [], message: 'No composable pairs found. Add more morphisms.' }
    } else {
      const newMorphisms = []
      const newComposites = []
      for (const c of comps) {
        if (!c.alreadyExists) {
          newMorphisms.push(makeMorphism(c.from, c.to, c.label))
        }
        newComposites.push({ from: c.from, to: c.to })
      }
      state = {
        ...state,
        morphisms: [...state.morphisms, ...newMorphisms],
        composites: newComposites,
        message: `Found ${comps.length} composition(s). Composites shown in orange.`
      }
    }
    draw()
    updateInfo()
  })

  btnIdentity.addEventListener('click', () => {
    if (state.identities) return
    const ids = state.objects.map(o =>
      makeMorphism(o.label, o.label, `id\u2091${o.label.toLowerCase()}`)
    )
    state = {
      ...state,
      morphisms: [...state.morphisms, ...ids],
      identities: true,
      message: 'Identity morphisms added (green loops).'
    }
    draw()
    updateInfo()
  })

  btnReset.addEventListener('click', () => {
    const w = canvas.width / (window.devicePixelRatio || 1)
    const h = canvas.height / (window.devicePixelRatio || 1)
    state = buildInitialState(w, h)
    draw()
    updateInfo()
  })

  draw()
  updateInfo()

  // Redraw after createCanvas's ResizeObserver clears the canvas buffer
  new ResizeObserver(() => {
    const w = canvas.width / (window.devicePixelRatio || 1)
    const h = canvas.height / (window.devicePixelRatio || 1)
    state = {
      ...buildInitialState(w, h),
      morphisms: state.morphisms,
      composites: state.composites,
      identities: state.identities,
      selected: state.selected,
      message: state.message
    }
    draw()
  }).observe(canvas)
}

// ---------------------------------------------------------------------------
// Quizzes
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch06-q1',
    type: 'multiple-choice',
    title: 'What Makes a Category?',
    prompt: '<p>A category consists of which components?</p>',
    options: [
      {
        label: 'Objects, morphisms, composition, and identity morphisms',
        correct: true,
        feedback: 'These are the four ingredients. The laws (associativity and identity) govern how they interact.'
      },
      {
        label: 'Objects and elements',
        correct: false,
        feedback: 'Categories do not reference elements. Objects are opaque — only morphisms reveal structure.'
      },
      {
        label: 'Sets and functions only',
        correct: false,
        feedback: 'Set is one example of a category, but the definition is far more general.'
      },
      {
        label: 'Morphisms only — objects are optional',
        correct: false,
        feedback: 'While objects can sometimes be recovered from morphisms, the standard definition includes them.'
      }
    ],
    successMsg: 'Correct! Objects, morphisms, composition, and identities — governed by associativity and the identity law.',
    hints: [
      'Think about what the definition section listed: three collections plus one special morphism per object.',
      'The laws are associativity of composition and neutral behavior of identity morphisms.'
    ]
  }
}

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch06-q2',
    type: 'proof-step',
    title: 'Associativity in a Category',
    prompt: 'Verify that the associativity law holds for three composable morphisms.',
    steps: [
      {
        premise: 'Given $f: A \\to B$, $g: B \\to C$, $h: C \\to D$. The associativity law states:',
        options: [
          { label: '$h \\circ (g \\circ f) = (h \\circ g) \\circ f$', correct: true },
          { label: '$f \\circ (g \\circ h) = (f \\circ g) \\circ h$', correct: false }
        ]
      },
      {
        premise: 'This means parenthesization does not matter. We can unambiguously write:',
        options: [
          { label: '$h \\circ g \\circ f$ without parentheses', correct: true },
          { label: 'Only $(h \\circ g) \\circ f$ is valid', correct: false }
        ]
      },
      {
        premise: 'This is analogous to which property of ordinary arithmetic?',
        options: [
          { label: 'Associativity of multiplication: $(ab)c = a(bc)$', correct: true },
          { label: 'Commutativity: $ab = ba$', correct: false }
        ]
      }
    ],
    successMsg: 'Associativity ensures composition is well-defined regardless of grouping.',
    hints: [
      'Composition reads right-to-left: first f, then g, then h.',
      'Commutativity is NOT required in categories — only associativity.'
    ]
  }
}

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch06-q3',
    type: 'drag-drop',
    title: 'Categories in Disguise',
    prompt: '<p>Drag the categories whose <strong>morphisms are functions/homomorphisms</strong> (not just order relations) into the target.</p>',
    targetLabel: 'Morphisms are functions',
    items: [
      { id: 'cat1', label: 'Set (sets & functions)', correct: true },
      { id: 'cat2', label: 'Grp (groups & homomorphisms)', correct: true },
      { id: 'cat3', label: 'Poset (elements & ≤)', correct: false },
      { id: 'cat4', label: 'A monoid (one object, elements as arrows)', correct: false }
    ],
    successMsg: 'Correct! In Set and Grp, morphisms are functions. In posets and monoids, morphisms encode different relationships.',
    failMsg: 'In a poset, morphisms represent the order relation, not functions. A monoid viewed as a category has one object with elements as morphisms.',
    hints: [
      'A poset has at most one morphism between any two objects — that morphism encodes a ≤ b.',
      'Set and Grp are the classic "concrete" categories where morphisms are structure-preserving functions.'
    ]
  }
}

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch06-q4',
    type: 'multiple-choice',
    title: 'Isomorphism',
    prompt: '<p>An isomorphism between objects $A$ and $B$ requires...</p>',
    options: [
      {
        label: 'Morphisms $f: A \\to B$ and $g: B \\to A$ with $g \\circ f = \\mathrm{id}_A$ and $f \\circ g = \\mathrm{id}_B$',
        correct: true,
        feedback: 'Both composites must be identity. This ensures perfect mutual undoing.'
      },
      {
        label: 'Any morphism $f: A \\to B$',
        correct: false,
        feedback: 'A morphism alone does not establish equivalence — it must have a two-sided inverse.'
      },
      {
        label: '$A$ and $B$ have the same number of morphisms',
        correct: false,
        feedback: 'Having the same number of morphisms is neither necessary nor sufficient for isomorphism.'
      },
      {
        label: 'Only $g \\circ f = \\mathrm{id}_A$ (one-sided inverse is enough)',
        correct: false,
        feedback: 'A one-sided inverse gives a section or retraction, not an isomorphism. Both directions are needed.'
      }
    ],
    successMsg: 'Correct! Isomorphism requires a two-sided inverse: two morphisms that perfectly undo each other.',
    hints: [
      'Think of it as a perfect round-trip: A → B → A = staying at A, and B → A → B = staying at B.',
      'A bijection between sets is the Set-category version of an isomorphism.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

const chapter = {
  id: 'ch06',
  title: 'The Pattern',
  subtitle: 'Categories',
  theme: {
    accent: ACCENT,
    bg: BG
  },
  heroImage: '../images/ch06.png',
  sections: [
    // --- Section 1: Introduction ---
    {
      type: 'content',
      html: `
        <h2>Forget What Things Are</h2>
        <p>
          We have spent five chapters asking what mathematical objects <em>are</em>
          &mdash; sets, functions, infinities, paradoxes, limits of formal systems.
          Now we make a radical move: we stop asking what things are and start asking
          how they <strong>relate</strong>.
        </p>
        <p>
          Category theory, born in the 1940s from the work of Eilenberg and Mac Lane,
          is often called &ldquo;the mathematics of mathematics.&rdquo; It provides a
          language so general that nearly every branch of mathematics can be expressed
          within it &mdash; not by describing the internal structure of objects, but by
          describing the <em>arrows</em> between them.
        </p>
        <p>
          This is not mere abstraction for its own sake. It is a philosophical stance:
          <strong>identity is relational</strong>. An object is completely characterized
          by how it relates to every other object. Strip away the internal details and
          what remains is pure pattern.
        </p>
      `
    },

    // --- Section 2: The Definition ---
    {
      type: 'content',
      html: `
        <h2>What Is a Category?</h2>
        <p>A <strong>category</strong> $\\mathcal{C}$ consists of three things:</p>
        <ol>
          <li>
            A collection of <strong>objects</strong>: $A, B, C, \\ldots$
            &mdash; these are the &ldquo;nodes&rdquo; in our universe.
          </li>
          <li>
            For every pair of objects $A$ and $B$, a collection of
            <strong>morphisms</strong> (or <em>arrows</em>)
            $f: A \\to B$ &mdash; these are the &ldquo;relationships.&rdquo;
          </li>
          <li>
            A <strong>composition</strong> operation: given $f: A \\to B$ and
            $g: B \\to C$, there exists a composite $g \\circ f: A \\to C$.
          </li>
        </ol>
        <p>
          And for every object $A$, there is an <strong>identity morphism</strong>
          $\\mathrm{id}_A: A \\to A$ &mdash; an arrow that &ldquo;does nothing,&rdquo;
          the structural equivalent of standing still.
        </p>
        <p>
          Notice what is <em>absent</em> from this definition: any mention of what
          objects &ldquo;contain.&rdquo; A set has elements; a group has operations.
          A categorical object has only its arrows. It is defined entirely by its
          relationships.
        </p>
      `
    },

    // --- Quiz 1: What Makes a Category? ---
    quiz1,

    // --- Section 3: The Laws ---
    {
      type: 'content',
      html: `
        <h2>The Laws of Composition</h2>
        <p>
          Not every system of objects and arrows is a category. The arrows must
          obey two fundamental laws &mdash; axioms so natural they feel inevitable:
        </p>
        <h3>Associativity</h3>
        <p>
          For any three composable morphisms $f: A \\to B$, $g: B \\to C$,
          $h: C \\to D$:
        </p>
        $$h \\circ (g \\circ f) = (h \\circ g) \\circ f$$
        <p>
          It doesn&rsquo;t matter how you parenthesize. Composition is
          <em>associative</em> &mdash; the order of evaluation is irrelevant,
          only the order of arrows matters.
        </p>
        <h3>Identity</h3>
        <p>For any morphism $f: A \\to B$:</p>
        $$f \\circ \\mathrm{id}_A = f = \\mathrm{id}_B \\circ f$$
        <p>
          The identity morphism is the neutral element of composition, the
          arrow that composes with anything and changes nothing. Every object
          must have one.
        </p>
        <p>
          These two laws &mdash; associativity and identity &mdash; are the
          entire axiomatic content of category theory. Everything else is
          built from these foundations.
        </p>
      `
    },

    // --- Quiz 2: Associativity ---
    quiz2,

    // --- Section 4: Examples ---
    {
      type: 'content',
      html: `
        <h2>Categories Everywhere</h2>
        <p>
          The power of category theory lies in its universality. Here are
          categories hiding in plain sight:
        </p>
        <h3>$\\mathbf{Set}$ &mdash; The Category of Sets</h3>
        <p>
          Objects are sets. Morphisms are functions between sets. Composition
          is function composition. The identity morphism on a set $A$ is the
          identity function $\\mathrm{id}_A(x) = x$.
        </p>
        <h3>$\\mathbf{Grp}$ &mdash; The Category of Groups</h3>
        <p>
          Objects are groups. Morphisms are group homomorphisms &mdash;
          functions that preserve the group operation. Every group has an
          identity homomorphism.
        </p>
        <h3>Posets as Categories</h3>
        <p>
          A partially ordered set $(P, \\leq)$ is a category where objects
          are elements and there is exactly one morphism $a \\to b$ whenever
          $a \\leq b$. Reflexivity gives identity arrows. Transitivity gives
          composition.
        </p>
        <p>
          The same pattern, expressed three ways. Category theory sees all
          three as instances of a single idea.
        </p>
      `
    },

    // --- Quiz 3: Categories in Disguise ---
    quiz3,

    // --- Section 5: Isomorphism ---
    {
      type: 'content',
      html: `
        <h2>Isomorphism: Structural Equivalence</h2>
        <p>
          In a category, we never peek inside an object. So when are two
          objects &ldquo;the same&rdquo;? When they are
          <strong>isomorphic</strong>: connected by arrows that perfectly
          undo each other.
        </p>
        <p>
          An <strong>isomorphism</strong> between $A$ and $B$ is a pair of
          morphisms $f: A \\to B$ and $g: B \\to A$ such that:
        </p>
        $$g \\circ f = \\mathrm{id}_A \\quad \\text{and} \\quad f \\circ g = \\mathrm{id}_B$$
        <p>
          The morphism $f$ perfectly &ldquo;translates&rdquo; $A$ into $B$,
          and $g$ perfectly translates back. No information is lost. The two
          objects are structurally indistinguishable from the category&rsquo;s
          perspective &mdash; they occupy the same &ldquo;role&rdquo; in the
          web of relationships.
        </p>
        <p>
          This is a profound idea: <em>identity as interchangeability</em>.
          Two things are &ldquo;the same&rdquo; not because they share
          internal substance, but because every arrow into and out of them
          behaves identically.
        </p>
      `
    },

    // --- Quiz 4: Isomorphism ---
    quiz4,

    // --- Section 6: Philosophical Closing ---
    {
      type: 'content',
      html: `
        <h2>The World Through Morphisms</h2>
        <p>
          Categories see the world through morphisms, not objects. An object
          in isolation &mdash; disconnected from all arrows &mdash; is
          mathematically invisible. It has no properties, no character, no
          identity. Only through its relationships does it acquire meaning.
        </p>
        <p>
          This is not a limitation but a liberation. By abandoning the
          question &ldquo;what is it made of?&rdquo; we gain the ability to
          see patterns that repeat across utterly different domains. The
          same categorical structure appears in sets, in logic, in topology,
          in computation &mdash; and perhaps, as we shall see, in
          consciousness itself.
        </p>
      `
    },

    // --- Visual: Interactive Diagram Builder ---
    {
      type: 'visual',
      render: renderCategoryVisual
    },

    // --- Exercise ---
    {
      type: 'exercise',
      config: {
        id: 'ch06-commutative',
        type: 'multiple-choice',
        title: 'Commutative Diagrams',
        prompt: `
          <p>Consider objects $A$, $B$, $C$ with morphisms
          $f: A \\to B$, $g: B \\to C$, and $h: A \\to C$.</p>
          <p>For this diagram to <strong>commute</strong>, what must be true?</p>
        `,
        options: [
          {
            label: '$h = g \\circ f$',
            correct: true,
            feedback: 'Correct! A diagram commutes when all paths with the same start and end yield the same composite morphism.'
          },
          {
            label: '$f = g \\circ h$',
            correct: false,
            feedback: 'Not quite. Check the domains and codomains: $g: B \\to C$ and $h: A \\to C$, so $g \\circ h$ is not well-typed.'
          },
          {
            label: '$g = h \\circ f$',
            correct: false,
            feedback: 'This would require $h \\circ f: A \\to C \\to ?$, but $f: A \\to B$, so the composition is not well-defined.'
          },
          {
            label: 'All morphisms are identity morphisms',
            correct: false,
            feedback: 'Identity morphisms are a special case. Commutativity is about paths yielding the same composite, not about identities.'
          }
        ],
        successMsg: 'Exactly right. A commutative diagram asserts that composing along any path gives the same result.',
        hints: [
          'A diagram commutes when every pair of paths with the same source and target give equal composites.',
          'The two paths from $A$ to $C$ are: directly via $h$, or via $B$ using $g \\circ f$.'
        ]
      }
    },

    // --- Bridge ---
    {
      type: 'bridge',
      html: `
        <blockquote>
          <p>
            Category theory strips away content and reveals pure pattern.
          </p>
          <p>
            What if consciousness isn&rsquo;t a thing or a substance &mdash;
            but a <strong>pattern of relationships</strong>? Not the neurons,
            not the signals, but the structure of how information transforms
            into information. The pattern that remains when you strip
            everything else away&hellip;
          </p>
        </blockquote>
      `
    }
  ],

  onEnter({ main }) {
    // no-op: visuals initialize on render
  },

  onExit() {
    // no-op: canvas cleanup handled by ResizeObserver disconnect
  }
}

export default chapter
