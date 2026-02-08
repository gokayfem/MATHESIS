// ch07-functors.js — Chapter 7: The Translation — Functors

import {
  createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow,
  drawCommutativeDiagram, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'

const ACCENT = '#44bb88'
const ACCENT_DIM = '#338866'
const MAPPED_COLOR = '#88ddbb'
const DASHED_COLOR = '#997744'
const BG = '#050510'

// ---------------------------------------------------------------------------
// Helpers (immutable)
// ---------------------------------------------------------------------------

function objectNode(label, x, y, color) {
  return { label, x, y, r: 22, color: color || ACCENT }
}

function arrow(from, to, label, opts) {
  return { from, to, label, ...(opts || {}) }
}

function buildCategoryC(cx, cy) {
  const spread = 135
  return {
    label: 'C',
    objects: [
      objectNode('A', cx, cy - spread * 2 / 3, ACCENT),
      objectNode('B', cx + 100, cy + spread / 3, ACCENT),
      objectNode('C', cx - 100, cy + spread / 3, ACCENT)
    ],
    morphisms: [
      arrow('A', 'B', 'f'),
      arrow('B', 'C', 'g'),
      arrow('A', 'C', 'g\u2218f')
    ]
  }
}

function buildCategoryD(cx, cy) {
  const spread = 135
  return {
    label: 'D',
    objects: [
      objectNode('F(A)', cx, cy - spread * 2 / 3, MAPPED_COLOR),
      objectNode('F(B)', cx + 100, cy + spread / 3, MAPPED_COLOR),
      objectNode('F(C)', cx - 100, cy + spread / 3, MAPPED_COLOR)
    ],
    morphisms: [
      arrow('F(A)', 'F(B)', 'F(f)'),
      arrow('F(B)', 'F(C)', 'F(g)'),
      arrow('F(A)', 'F(C)', 'F(g\u2218f)')
    ]
  }
}

function findObjByLabel(objects, label) {
  return objects.find(o => o.label === label)
}

// ---------------------------------------------------------------------------
// Visual: Functor mapping between two categories
// ---------------------------------------------------------------------------

function renderFunctorVisual(container) {
  const instructions = document.createElement('div')
  instructions.style.cssText = 'font:13px/1.5 Georgia,serif;color:#aaa;padding:8px 0;'
  instructions.innerHTML =
    'Hover over objects or morphisms in category <strong style="color:#44bb88">C</strong> to see their images glow in <strong style="color:#88ddbb">D</strong>. ' +
    'Click <em>Verify Functor</em> to check the structure-preservation law.'

  const btnVerify = document.createElement('button')
  btnVerify.className = 'check-btn'
  btnVerify.textContent = 'Verify Functor'
  btnVerify.style.marginTop = '8px'

  const feedback = document.createElement('div')
  feedback.style.cssText = 'font:14px/1.6 Georgia,serif;color:#aaa;padding:8px 0;min-height:24px;'

  container.appendChild(instructions)
  container.appendChild(btnVerify)
  container.appendChild(feedback)

  const { canvas, ctx } = createCanvas(container, { height: 420 })

  const w = canvas.width / (window.devicePixelRatio || 1)
  const h = canvas.height / (window.devicePixelRatio || 1)

  const catC = buildCategoryC(w * 0.25, h * 0.5)
  const catD = buildCategoryD(w * 0.75, h * 0.5)

  const objectMapping = [
    { from: 'A', to: 'F(A)' },
    { from: 'B', to: 'F(B)' },
    { from: 'C', to: 'F(C)' }
  ]

  let hoverObj = null
  let hoverMorphism = null
  let verified = false
  let animTime = 0
  let animId = null

  function morphismMidpoint(objects, m, curveOffset) {
    const from = findObjByLabel(objects, m.from)
    const to = findObjByLabel(objects, m.to)
    if (!from || !to) return { x: 0, y: 0 }
    return {
      x: (from.x + to.x) / 2 + (curveOffset || 0),
      y: (from.y + to.y) / 2
    }
  }

  function isMorphismHovered(objects, m, mx, my) {
    const mid = morphismMidpoint(objects, m, 0)
    return dist(mx, my, mid.x, mid.y) < 20
  }

  function getMappedMorphismLabel(mLabel) {
    if (mLabel === 'f') return 'F(f)'
    if (mLabel === 'g') return 'F(g)'
    if (mLabel === 'g\u2218f') return 'F(g\u2218f)'
    return null
  }

  function drawCategory(category, highlightObjs, highlightMorphisms, isTarget) {
    const { objects, morphisms, label } = category

    // Category boundary
    ctx.save()
    ctx.strokeStyle = withAlpha(isTarget ? MAPPED_COLOR : ACCENT, 0.15)
    ctx.lineWidth = 1
    ctx.setLineDash([6, 4])
    const cx = objects.reduce((s, o) => s + o.x, 0) / objects.length
    const cy = objects.reduce((s, o) => s + o.y, 0) / objects.length
    ctx.beginPath()
    ctx.ellipse(cx, cy, 150, 140, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    // Category label
    ctx.fillStyle = withAlpha(isTarget ? MAPPED_COLOR : ACCENT, 0.5)
    ctx.font = 'bold 20px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, cx, cy - 150)
    ctx.restore()

    // Morphisms
    for (const m of morphisms) {
      const from = findObjByLabel(objects, m.from)
      const to = findObjByLabel(objects, m.to)
      if (!from || !to) continue

      const isHighlighted = highlightMorphisms.includes(m.label)
      const glowAmt = isHighlighted ? 0.6 + Math.sin(animTime * 4) * 0.3 : 0
      const color = isHighlighted
        ? lerpColor(isTarget ? MAPPED_COLOR : ACCENT, '#ffffff', glowAmt)
        : withAlpha(isTarget ? MAPPED_COLOR : ACCENT, 0.5)

      const dx = to.x - from.x
      const dy = to.y - from.y
      const len = Math.sqrt(dx * dx + dy * dy)
      const nx = dx / len
      const ny = dy / len

      drawArrow(ctx, from.x + nx * from.r, from.y + ny * from.r,
        to.x - nx * to.r, to.y - ny * to.r, {
          color,
          width: isHighlighted ? 2.5 : 1.5,
          headSize: 8
        })

      const midX = (from.x + to.x) / 2 - ny * 14
      const midY = (from.y + to.y) / 2 + nx * 14
      ctx.fillStyle = color
      ctx.font = 'italic 13px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText(m.label, midX, midY)
    }

    // Objects
    for (const obj of objects) {
      const isHighlighted = highlightObjs.includes(obj.label)
      const pulse = isHighlighted ? 0.6 + Math.sin(animTime * 4) * 0.3 : 0
      const baseColor = obj.color || ACCENT
      const color = isHighlighted ? lerpColor(baseColor, '#ffffff', pulse) : baseColor

      drawGlow(ctx, obj.x, obj.y, isHighlighted ? 36 : 24, color,
        isHighlighted ? 0.7 : 0.3)

      ctx.fillStyle = withAlpha(color, 0.15)
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.r, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = color
      ctx.lineWidth = isHighlighted ? 2.5 : 1.5
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.r, 0, Math.PI * 2)
      ctx.stroke()

      ctx.fillStyle = '#fff'
      ctx.font = `${isHighlighted ? 'bold ' : ''}15px Georgia, serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(obj.label, obj.x, obj.y)
    }
  }

  function drawMappingLines() {
    for (const map of objectMapping) {
      const from = findObjByLabel(catC.objects, map.from)
      const to = findObjByLabel(catD.objects, map.to)
      if (!from || !to) continue

      const isActive = hoverObj === map.from
      const alpha = isActive ? 0.6 : 0.12
      ctx.save()
      ctx.strokeStyle = withAlpha(DASHED_COLOR, alpha)
      ctx.lineWidth = isActive ? 1.8 : 1
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(from.x + from.r + 4, from.y)
      ctx.lineTo(to.x - to.r - 4, to.y)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()
    }
  }

  function getHighlights() {
    const cObjs = []
    const cMorphisms = []
    const dObjs = []
    const dMorphisms = []

    if (hoverObj) {
      cObjs.push(hoverObj)
      const mapped = objectMapping.find(m => m.from === hoverObj)
      if (mapped) dObjs.push(mapped.to)
    }
    if (hoverMorphism) {
      cMorphisms.push(hoverMorphism)
      const mapped = getMappedMorphismLabel(hoverMorphism)
      if (mapped) dMorphisms.push(mapped)
    }
    return { cObjs, cMorphisms, dObjs, dMorphisms }
  }

  function draw() {
    animTime += 0.016
    clearCanvas(ctx, w, h, BG)

    const hl = getHighlights()
    drawMappingLines()
    drawCategory(catC, hl.cObjs, hl.cMorphisms, false)
    drawCategory(catD, hl.dObjs, hl.dMorphisms, true)

    animId = requestAnimationFrame(draw)
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top

    hoverObj = null
    hoverMorphism = null

    for (const obj of catC.objects) {
      if (hitTest(mx, my, obj.x, obj.y, obj.r + 6)) {
        hoverObj = obj.label
        break
      }
    }

    if (!hoverObj) {
      for (const m of catC.morphisms) {
        if (isMorphismHovered(catC.objects, m, mx, my)) {
          hoverMorphism = m.label
          break
        }
      }
    }

    canvas.style.cursor = (hoverObj || hoverMorphism) ? 'pointer' : 'default'
  })

  canvas.addEventListener('mouseleave', () => {
    hoverObj = null
    hoverMorphism = null
  })

  btnVerify.addEventListener('click', () => {
    if (verified) return
    verified = true
    feedback.innerHTML =
      '<span style="color:#44bb88">Functor verified.</span> ' +
      '$F(g \\circ f) = F(g) \\circ F(f)$ &mdash; composition is preserved. ' +
      'The structure in <strong>C</strong> is faithfully translated into <strong>D</strong>.'
    // Trigger math rendering on feedback
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(feedback)
    }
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
    id: 'ch07-q1',
    type: 'multiple-choice',
    title: 'What Must a Functor Preserve?',
    prompt: '<p>A functor $F: \\mathcal{C} \\to \\mathcal{D}$ must...</p>',
    options: [
      {
        label: 'Map objects to objects, morphisms to morphisms, preserving composition and identities',
        correct: true,
        feedback: 'Both functor laws (identity and composition preservation) are required.'
      },
      {
        label: 'Map objects to objects only',
        correct: false,
        feedback: 'A functor must also map morphisms, and those mappings must respect the categorical structure.'
      },
      {
        label: 'Preserve the number of morphisms between any two objects',
        correct: false,
        feedback: 'A functor can collapse multiple morphisms. It must preserve composition, not cardinality.'
      },
      {
        label: 'Be bijective on objects',
        correct: false,
        feedback: 'Functors need not be injective or surjective on objects. Faithfulness and fullness are separate properties.'
      }
    ],
    successMsg: 'Correct! A functor is a structure-preserving map: it respects composition and identities.',
    hints: [
      'The two functor laws are: F(id_A) = id_{F(A)} and F(g \u2218 f) = F(g) \u2218 F(f).',
      'Preserving composition is the key requirement \u2014 it ensures the pattern of arrows is maintained.'
    ]
  }
}

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch07-q2',
    type: 'proof-step',
    title: 'Forgetful Functor Laws',
    prompt: 'Verify that the forgetful functor $U: \\mathbf{Grp} \\to \\mathbf{Set}$ satisfies the functor laws.',
    steps: [
      {
        premise: '$U$ maps a group $G$ to its underlying set $U(G)$, and a homomorphism $\\phi$ to itself viewed as a function. Does $U$ preserve identities?',
        options: [
          { label: 'Yes: $U(\\mathrm{id}_G) = \\mathrm{id}_{U(G)}$ because the identity homomorphism IS the identity function', correct: true },
          { label: 'No: group identity and set identity are different', correct: false }
        ]
      },
      {
        premise: 'Does $U$ preserve composition? Given homomorphisms $\\phi: G \\to H$ and $\\psi: H \\to K$:',
        options: [
          { label: '$U(\\psi \\circ \\phi) = U(\\psi) \\circ U(\\phi)$ because composition of homomorphisms IS composition of functions', correct: true },
          { label: 'Only if the groups are abelian', correct: false }
        ]
      },
      {
        premise: 'Therefore the forgetful functor is:',
        options: [
          { label: 'A valid functor \u2014 it trivially satisfies both laws by forgetting extra structure', correct: true },
          { label: 'Not a functor because it loses information', correct: false }
        ]
      }
    ],
    successMsg: 'The forgetful functor satisfies both laws automatically because homomorphisms are already functions.',
    hints: [
      'Forgetting structure does not violate functor laws \u2014 it is a perfectly valid (and common) operation.',
      'The composition of homomorphisms, when viewed as plain functions, composes in the same way.'
    ]
  }
}

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch07-q3',
    type: 'drag-drop',
    title: 'Which Are Functors?',
    prompt: '<p>Drag the valid <strong>functors</strong> into the target area.</p>',
    targetLabel: 'Valid functors',
    items: [
      { id: 'fn1', label: 'Power set P: Set \u2192 Set', correct: true },
      { id: 'fn2', label: 'Forgetful U: Grp \u2192 Set', correct: true },
      { id: 'fn3', label: 'Free F: Set \u2192 Grp', correct: true },
      { id: 'fn4', label: 'Map that scrambles composition order', correct: false }
    ],
    successMsg: 'Correct! Power set, forgetful, and free functors all preserve composition. Scrambling composition violates the functor law.',
    failMsg: 'A functor must satisfy F(g \u2218 f) = F(g) \u2218 F(f). Any map that scrambles this is not a functor.',
    hints: [
      'The power set functor sends f: A \u2192 B to the direct image map P(A) \u2192 P(B).',
      'Any map that does not preserve composition order is disqualified.'
    ]
  }
}

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch07-q4',
    type: 'multiple-choice',
    title: 'Contravariant Functors',
    prompt: '<p>A contravariant functor differs from a covariant one in that it...</p>',
    options: [
      {
        label: 'Reverses the direction of morphisms: $f: A \\to B$ becomes $F(f): F(B) \\to F(A)$',
        correct: true,
        feedback: 'Contravariant means arrow-reversing. The composition law becomes F(g \u2218 f) = F(f) \u2218 F(g).'
      },
      {
        label: 'Maps objects to morphisms instead of objects to objects',
        correct: false,
        feedback: 'Both covariant and contravariant functors map objects to objects and morphisms to morphisms.'
      },
      {
        label: 'Does not need to preserve identity morphisms',
        correct: false,
        feedback: 'Both types must preserve identities: F(id_A) = id_{F(A)}.'
      },
      {
        label: 'Can only be applied to finite categories',
        correct: false,
        feedback: 'Contravariance has nothing to do with finiteness. It is purely about arrow direction.'
      }
    ],
    successMsg: 'Correct! Contravariant = arrow-reversing. Equivalently, it is a covariant functor from the opposite category.',
    hints: [
      'Think of the dual space in linear algebra: a linear map V \u2192 W induces a map W* \u2192 V*.',
      'The prefix "contra-" means "against" \u2014 against the direction of the original arrow.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

const chapter = {
  id: 'ch07',
  title: 'The Translation',
  subtitle: 'Functors',
  theme: {
    accent: ACCENT,
    bg: BG
  },
  heroImage: '../images/ch07.png',
  sections: [
    // --- Section 1: Introduction ---
    {
      type: 'content',
      html: `
        <h2>A Translation Between Worlds</h2>
        <p>
          We have seen that a category is a universe of objects and arrows,
          governed by composition and identity. But mathematics rarely studies
          a single structure in isolation. The deepest insights come from
          <em>comparing</em> structures &mdash; from asking how one category
          relates to another.
        </p>
        <p>
          A <strong>functor</strong> is the answer. It is a systematic
          translation from one category to another that preserves the
          essential structure: the arrows and their composition. If categories
          are worlds, functors are the bridges between them &mdash; bridges
          that carry not just objects but the entire web of relationships
          intact.
        </p>
        <p>
          Formally, a functor $F: \\mathcal{C} \\to \\mathcal{D}$ assigns to
          each object $A$ in $\\mathcal{C}$ an object $F(A)$ in
          $\\mathcal{D}$, and to each morphism $f: A \\to B$ a morphism
          $F(f): F(A) \\to F(B)$.
        </p>
      `
    },

    quiz1,

    // --- Section 2: The Functor Laws ---
    {
      type: 'content',
      html: `
        <h2>The Functor Laws</h2>
        <p>
          Not every mapping between categories is a functor. A functor must
          respect the categorical structure &mdash; it must obey two laws:
        </p>
        <h3>Preservation of Identity</h3>
        $$F(\\mathrm{id}_A) = \\mathrm{id}_{F(A)}$$
        <p>
          The image of &ldquo;doing nothing&rdquo; is &ldquo;doing nothing.&rdquo;
          Stillness maps to stillness. This ensures that the functor does not
          introduce spurious structure where none existed.
        </p>
        <h3>Preservation of Composition</h3>
        $$F(g \\circ f) = F(g) \\circ F(f)$$
        <p>
          The image of a composite is the composite of the images. This is
          the crucial law: it says that the functor preserves the
          <em>process</em> of combining arrows, not just the arrows
          themselves. The pattern of composition &mdash; the very skeleton
          of categorical structure &mdash; survives the translation.
        </p>
      `
    },

    quiz2,

    // --- Section 3: Composition is Essential ---
    {
      type: 'content',
      html: `
        <h2>Preserving the Essential</h2>
        <p>
          Why are these two laws so important? Because they guarantee that
          everything built from composition in the source category has a
          faithful counterpart in the target.
        </p>
        <p>
          If you can prove a theorem in $\\mathcal{C}$ using only the
          language of objects, morphisms, and composition, then that theorem
          automatically holds for the image under $F$ in $\\mathcal{D}$.
          The functor carries not just data but <strong>truth</strong>
          across the bridge.
        </p>
        <p>
          This is the categorical version of a deep philosophical principle:
          <em>structure is more fundamental than substance</em>. What matters
          is not what the objects are made of, but how they compose. And
          functors are the maps that honor composition above all else.
        </p>
      `
    },

    // --- Section 4: Examples ---
    {
      type: 'content',
      html: `
        <h2>Functors in the Wild</h2>
        <h3>The Forgetful Functor</h3>
        <p>
          The functor $U: \\mathbf{Grp} \\to \\mathbf{Set}$ takes a group
          and &ldquo;forgets&rdquo; its operation, leaving only the
          underlying set. It takes a group homomorphism and views it as
          merely a function. Structure is discarded &mdash; deliberately.
          $U$ preserves composition because the composition of
          homomorphisms, viewed as functions, is just function composition.
        </p>
        <h3>The Free Functor</h3>
        <p>
          Going the other direction, $F: \\mathbf{Set} \\to \\mathbf{Grp}$
          takes a set and generates the <em>free group</em> on that set
          &mdash; a group with no relations other than those forced by the
          group axioms. Where the forgetful functor strips away structure,
          the free functor adds it freely.
        </p>
        <h3>The Power Set Functor</h3>
        <p>
          $\\mathcal{P}: \\mathbf{Set} \\to \\mathbf{Set}$ sends each set
          $A$ to its power set $\\mathcal{P}(A)$, and each function
          $f: A \\to B$ to the &ldquo;direct image&rdquo; function
          $\\mathcal{P}(f): \\mathcal{P}(A) \\to \\mathcal{P}(B)$ defined
          by $S \\mapsto \\{f(x) : x \\in S\\}$.
        </p>
      `
    },

    quiz3,

    // --- Section 5: Covariant vs Contravariant ---
    {
      type: 'content',
      html: `
        <h2>Direction Matters</h2>
        <p>
          All the functors above are <strong>covariant</strong>: they
          preserve the direction of arrows. If $f: A \\to B$, then
          $F(f): F(A) \\to F(B)$ &mdash; the arrow still points the same
          way.
        </p>
        <p>
          A <strong>contravariant functor</strong> reverses arrows. Given
          $f: A \\to B$, a contravariant functor $F$ produces
          $F(f): F(B) \\to F(A)$. The composition law becomes:
        </p>
        $$F(g \\circ f) = F(f) \\circ F(g)$$
        <p>
          The order reverses. Contravariant functors are ubiquitous: the
          dual space in linear algebra, the contravariant power set functor
          (via preimage), and the $\\mathrm{Hom}$ functor in its first
          argument are all contravariant.
        </p>
        <p>
          Formally, a contravariant functor $\\mathcal{C} \\to \\mathcal{D}$
          is the same as a covariant functor
          $\\mathcal{C}^{\\mathrm{op}} \\to \\mathcal{D}$, where
          $\\mathcal{C}^{\\mathrm{op}}$ is the &ldquo;opposite category&rdquo;
          with all arrows reversed. Duality is not a separate concept &mdash;
          it is built into the framework.
        </p>
      `
    },

    quiz4,

    // --- Section 6: Climbing the Ladder ---
    {
      type: 'content',
      html: `
        <h2>Morphisms Between Categories</h2>
        <p>
          Here is the stunning recursive insight: <strong>functors are
          morphisms between categories</strong>. We have climbed a level of
          abstraction.
        </p>
        <p>
          Objects in a category are connected by morphisms. Categories
          themselves are connected by functors. And if functors are
          morphisms, then the collection of all (small) categories and
          functors between them forms a category of its own:
          $\\mathbf{Cat}$.
        </p>
        <p>
          The pattern is self-similar. At every level of abstraction,
          we find the same structure: things, arrows between things, and
          composition. Category theory does not merely describe mathematical
          structure &mdash; it <em>is</em> mathematical structure, all the
          way up and all the way down.
        </p>
      `
    },

    // --- Visual ---
    {
      type: 'visual',
      render: renderFunctorVisual
    },

    // --- Exercise ---
    {
      type: 'exercise',
      config: {
        id: 'ch07-functor-law',
        type: 'multiple-choice',
        title: 'The Functor Law',
        prompt: `
          <p>A functor $F$ maps $f: A \\to B$ and $g: B \\to C$.</p>
          <p>If $F(g \\circ f) \\neq F(g) \\circ F(f)$, what goes wrong?</p>
        `,
        options: [
          {
            label: '$F$ fails to preserve structure &mdash; it is not a functor',
            correct: true,
            feedback: 'Correct! The composition law is the defining property. Without it, the mapping does not faithfully translate the categorical structure.'
          },
          {
            label: 'The categories are isomorphic',
            correct: false,
            feedback: 'Isomorphism requires a much stronger condition: a pair of functors that compose to identities. This failure tells us $F$ is not even a functor.'
          },
          {
            label: 'Composition is not defined in $\\mathcal{D}$',
            correct: false,
            feedback: 'Composition is always defined in a category by axiom. The issue is that $F$ does not respect it.'
          },
          {
            label: 'Nothing &mdash; this is perfectly fine',
            correct: false,
            feedback: 'This violates the fundamental law of functors. A mapping that breaks composition is not structure-preserving.'
          }
        ],
        successMsg: 'A functor without composition-preservation is no functor at all. Structure must be honored.',
        hints: [
          'The composition law $F(g \\circ f) = F(g) \\circ F(f)$ is one of the two defining axioms of a functor.',
          'If this law fails, the translation "scrambles" the pattern of composition.'
        ]
      }
    },

    // --- Bridge ---
    {
      type: 'bridge',
      html: `
        <blockquote>
          <p>
            A consciousness functor would map brain states to experiences
            while preserving structure.
          </p>
          <p>
            If process $A$ followed by process $B$ in the brain produces
            the same experience as the composition of their individual
            experiences &mdash; <strong>that&rsquo;s functoriality</strong>.
            The structure of physical causation would be faithfully
            translated into the structure of phenomenal experience&hellip;
          </p>
          <p>
            Not a mysterious emergence. Not an inexplicable leap. A
            <em>structure-preserving map</em> from one category of
            description to another.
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
