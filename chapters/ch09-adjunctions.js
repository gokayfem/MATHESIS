// ch09-adjunctions.js — Chapter 9: The Duality (Adjunctions)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow,
  drawCommutativeDiagram, hitTest, lerp, withAlpha, dist,
  randomInRange, easeInOut, lerpColor
} from '../js/canvas-utils.js'
import { quiz1, quiz2, quiz3, quiz4 } from './ch09-exercises.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#22aadd'
const BG = '#050510'
const BLUE = '#4488ff'
const GREEN = '#44cc88'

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

function drawDashedLine(ctx, x1, y1, x2, y2, color, alpha) {
  ctx.save()
  ctx.strokeStyle = withAlpha(color, alpha)
  ctx.lineWidth = 1.5
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()
}

function drawCategoryBox(ctx, x, y, w, h, label, color) {
  ctx.save()
  ctx.strokeStyle = withAlpha(color, 0.35)
  ctx.lineWidth = 1.5
  ctx.setLineDash([6, 4])
  const radius = 12
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = withAlpha(color, 0.7)
  ctx.font = 'bold 18px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(label, x + w / 2, y - 10)
  ctx.restore()
}

function drawLabeledObject(ctx, x, y, label, color, r) {
  const radius = r || 7
  drawGlow(ctx, x, y, 22, color, 0.4)
  drawParticle(ctx, x, y, radius, color)
  ctx.fillStyle = '#fff'
  ctx.font = '15px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, x, y - 18)
}

// ---------------------------------------------------------------------------
// Sections: Content
// ---------------------------------------------------------------------------

const introContent = {
  type: 'content',
  html: `
    <h2>The Most Important Concept</h2>
    <p>
      Saunders Mac Lane, one of the founders of category theory, wrote that
      <em>"adjoint functors arise everywhere."</em> He was not exaggerating.
      Adjunctions are arguably the single most important idea in all of abstract
      mathematics. They unify notions of free construction and forgetfulness,
      of quantification and substitution, of geometry and algebra.
    </p>
    <p>
      An <strong>adjunction</strong> consists of two functors pointing in
      opposite directions between two categories, linked by a perfect duality.
      We write $F \\dashv G$ and say that $F$ is <strong>left adjoint</strong>
      to $G$, or equivalently that $G$ is <strong>right adjoint</strong> to $F$.
    </p>
    <p>
      $$F: \\mathcal{C} \\to \\mathcal{D}, \\qquad G: \\mathcal{D} \\to \\mathcal{C}$$
    </p>
    <p>
      The two functors $F$ and $G$ are not inverses. They do not undo each other.
      Instead, they engage in something subtler: a <em>conversation</em> between
      two worlds, each translating the concerns of the other into its own language.
      The left adjoint $F$ is the "free" translator, constructing structure. The
      right adjoint $G$ is the "forgetful" translator, stripping structure away.
      Together, they form a dialogue that preserves meaning even as it transforms
      representation.
    </p>
  `
}

const bijectionContent = {
  type: 'content',
  html: `
    <h2>The Natural Bijection</h2>
    <p>
      The defining property of an adjunction $F \\dashv G$ is a <strong>natural
      bijection</strong> between hom-sets:
    </p>
    <p>
      $$\\text{Hom}_{\\mathcal{D}}(F(A),\\, B) \\;\\cong\\; \\text{Hom}_{\\mathcal{C}}(A,\\, G(B))$$
    </p>
    <p>
      Read this carefully. For every arrow $F(A) \\to B$ living in category
      $\\mathcal{D}$, there exists a unique corresponding arrow $A \\to G(B)$
      living in category $\\mathcal{C}$, and vice versa. The correspondence is
      natural in both $A$ and $B$, meaning it is not a coincidence for particular
      objects but a systematic, structurally guaranteed equivalence.
    </p>
    <p>
      This bijection is called the <strong>transposition</strong> or
      <strong>adjunct</strong>. Given a morphism $f: F(A) \\to B$ in
      $\\mathcal{D}$, its transpose $\\tilde{f}: A \\to G(B)$ in $\\mathcal{C}$
      carries exactly the same information, merely expressed in a different
      categorical language. No data is lost; no data is invented. The two
      perspectives are <em>informationally equivalent</em>.
    </p>
    <p>
      Think of it as a Rosetta Stone connecting two worlds. Every statement made
      on one side can be faithfully translated to the other. The adjunction does
      not claim the worlds are identical; it claims they are <em>perfectly
      communicable</em>.
    </p>
  `
}

const unitCounitContent = {
  type: 'content',
  html: `
    <h2>Unit and Counit</h2>
    <p>
      Every adjunction $F \\dashv G$ comes equipped with two natural transformations
      that encode its structure:
    </p>
    <p>
      $$\\eta: \\text{id}_{\\mathcal{C}} \\Rightarrow G \\circ F \\qquad
      \\text{(the unit)}$$
    </p>
    <p>
      $$\\varepsilon: F \\circ G \\Rightarrow \\text{id}_{\\mathcal{D}} \\qquad
      \\text{(the counit)}$$
    </p>
    <p>
      The <strong>unit</strong> $\\eta_A: A \\to G(F(A))$ takes an object in
      $\\mathcal{C}$ and embeds it into the round-trip through both worlds.
      It says: <em>"Here is how the original relates to the image of its free
      construction, viewed back through the forgetful lens."</em> The unit embeds.
    </p>
    <p>
      The <strong>counit</strong> $\\varepsilon_B: F(G(B)) \\to B$ does the
      reverse journey. It takes an object in $\\mathcal{D}$, forgets and freely
      reconstructs, then extracts the essential information back into $\\mathcal{D}$.
      The counit extracts.
    </p>
    <p>
      Together, $\\eta$ and $\\varepsilon$ satisfy the <strong>triangle identities
      </strong> (also called zig-zag identities):
    </p>
    <p>
      $$\\varepsilon_{F} \\circ F\\eta = \\text{id}_F \\qquad \\text{and} \\qquad
      G\\varepsilon \\circ \\eta_{G} = \\text{id}_G$$
    </p>
    <p>
      These say that the unit and counit, while individually non-trivial,
      compose to the identity when threaded through the correct functor. The
      embedding followed by extraction (or extraction followed by embedding)
      is the same as doing nothing. This is the <em>coherence</em> at the heart
      of every adjunction.
    </p>
  `
}

const freeForgetContent = {
  type: 'content',
  html: `
    <h2>Free $\\dashv$ Forgetful</h2>
    <p>
      The most illuminating example of an adjunction is the relationship between
      <strong>free constructions</strong> and <strong>forgetful functors</strong>.
    </p>
    <p>
      Consider the category $\\mathbf{Set}$ of sets and the category $\\mathbf{Grp}$
      of groups. The forgetful functor $U: \\mathbf{Grp} \\to \\mathbf{Set}$ takes
      a group and "forgets" its multiplication, identity, and inverses, returning
      only the underlying set of elements. In the opposite direction, the free
      functor $F: \\mathbf{Set} \\to \\mathbf{Grp}$ takes a set $S$ and builds the
      <strong>free group</strong> on $S$: the most general group whose generators
      are the elements of $S$, with no relations imposed beyond the group axioms.
    </p>
    <p>
      The adjunction $F \\dashv U$ then says:
    </p>
    <p>
      $$\\text{Hom}_{\\mathbf{Grp}}(F(S),\\, G) \\;\\cong\\;
      \\text{Hom}_{\\mathbf{Set}}(S,\\, U(G))$$
    </p>
    <p>
      A group homomorphism from the free group $F(S)$ to any group $G$ is
      completely determined by a function from the set $S$ to the underlying set
      of $G$. You only need to say where the generators go; the homomorphism
      extends uniquely. This is the <em>universal property</em> of free groups.
    </p>
    <p>
      Free and forgetful are two sides of one coin. To build freely is to add
      the minimal structure necessary. To forget is to peel structure away. Their
      adjunction captures the precise sense in which these operations are dual.
    </p>
  `
}

const triangleContent = {
  type: 'content',
  html: `
    <h2>The Triangle Identities</h2>
    <p>
      The triangle (or zig-zag) identities are not mere technical conditions.
      They express a profound coherence: the conversation between the two functors
      does not drift or accumulate noise over cycles.
    </p>
    <p>
      $$\\varepsilon_{F(A)} \\circ F(\\eta_A) = \\text{id}_{F(A)}$$
    </p>
    <p>
      Start with $F(A)$ in $\\mathcal{D}$. Apply the unit to $A$ (embedding
      $A \\to GF(A)$), then apply $F$ to get $F(A) \\to FGF(A)$, then apply the
      counit $\\varepsilon$ to collapse $FGF(A) \\to F(A)$. The result: you return
      exactly where you started. The round-trip through the other category and back
      is invisible.
    </p>
    <p>
      $$G(\\varepsilon_B) \\circ \\eta_{G(B)} = \\text{id}_{G(B)}$$
    </p>
    <p>
      Similarly, start with $G(B)$ in $\\mathcal{C}$. Embed via $\\eta$ into
      $GFG(B)$, then apply $G$ to the counit to collapse back to $G(B)$.
      Again: identity. No information is gained or lost in the transit.
    </p>
    <p>
      These identities are the mathematical expression of <em>perfect
      translation</em>. When you translate a sentence from English to French and
      back, you might lose nuance. But in an adjunction, the zig-zag always
      returns you to exactly where you began. The duality is lossless.
    </p>
  `
}

const philosophyContent = {
  type: 'content',
  html: `
    <h2>Translation Between Worlds</h2>
    <p>
      Every adjunction tells a story of translation between worlds with
      different amounts of structure. The left adjoint enriches; the right adjoint
      simplifies. Neither direction is privileged. Neither direction is reducible
      to the other. The adjunction is the <em>relationship itself</em>, not either
      of its components.
    </p>
    <p>
      Adjunctions appear everywhere once you learn to recognize them:
    </p>
    <ul>
      <li>$\\text{Free} \\dashv \\text{Forgetful}$ (algebra and sets)</li>
      <li>$\\exists \\dashv \\Delta \\dashv \\forall$ (quantifiers and substitution)</li>
      <li>$(-) \\times A \\dashv (-)^A$ (product and exponential)</li>
      <li>$\\text{Suspension} \\dashv \\text{Loops}$ (topology)</li>
    </ul>
    <p>
      In each case, the adjunction captures a deep structural symmetry: two
      different ways of looking at the same underlying mathematical reality.
      The particular objects change; the <em>pattern</em> of duality remains
      invariant. This is why Mac Lane called them the most important concept.
      Adjunctions do not just describe mathematical structures. They describe the
      <em>relationships between</em> mathematical structures, and it is these
      relationships that carry the deepest meaning.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Interactive Visual — Adjunction Diagram
// ---------------------------------------------------------------------------

function renderAdjunctionVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 460 })

  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  // State
  let mode = 'default' // 'default' | 'correspondence' | 'unit' | 'counit'
  let animTime = 0
  let animId = null
  let correspondenceT = 0
  let targetCorrespondenceT = 0

  // Layout
  const catCX = width * 0.25
  const catDX = width * 0.75
  const catW = width * 0.35
  const catH = height * 0.6
  const catY = (height - catH) / 2

  // Objects
  const objA = { x: catCX, y: catY + catH * 0.4, label: 'A' }
  const objGFA = { x: catCX, y: catY + catH * 0.75, label: 'G(F(A))' }
  const objGB = { x: catCX, y: catY + catH * 0.6, label: 'G(B)' }

  const objFA = { x: catDX, y: catY + catH * 0.4, label: 'F(A)' }
  const objB = { x: catDX, y: catY + catH * 0.65, label: 'B' }
  const objFGB = { x: catDX, y: catY + catH * 0.5, label: 'F(G(B))' }

  // Particles
  const particles = Array.from({ length: 30 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.15, 0.15),
    vy: randomInRange(-0.15, 0.15),
    r: randomInRange(1, 2),
    alpha: randomInRange(0.03, 0.1)
  }))

  function updateParticles() {
    return particles.map(p => {
      let nx = p.x + p.vx
      let ny = p.y + p.vy
      if (nx < 0) nx = width
      if (nx > width) nx = 0
      if (ny < 0) ny = height
      if (ny > height) ny = 0
      return { ...p, x: nx, y: ny }
    })
  }

  function drawParticlesBg(plist) {
    for (const p of plist) {
      ctx.fillStyle = withAlpha(ACCENT, p.alpha)
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  function drawFunctorArrow(fromX, toX, y, label, color, curveDir) {
    const cy = y + curveDir * 20
    ctx.save()
    ctx.strokeStyle = withAlpha(color, 0.8)
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(fromX + 10, y)
    ctx.quadraticCurveTo((fromX + toX) / 2, cy, toX - 10, y)
    ctx.stroke()

    // arrowhead
    const angle = Math.atan2(y - cy, toX - 10 - (fromX + toX) / 2)
    ctx.fillStyle = withAlpha(color, 0.8)
    ctx.beginPath()
    ctx.moveTo(toX - 10, y)
    ctx.lineTo(toX - 10 - 8 * Math.cos(angle - 0.3), y - 8 * Math.sin(angle - 0.3))
    ctx.lineTo(toX - 10 - 8 * Math.cos(angle + 0.3), y - 8 * Math.sin(angle + 0.3))
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = withAlpha(color, 0.9)
    ctx.font = 'italic 16px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, (fromX + toX) / 2, cy + curveDir * 14)
    ctx.restore()
  }

  function draw(time) {
    const dt = time ? (time - animTime) / 1000 : 0
    animTime = time || 0

    // Animate correspondence
    if (mode === 'correspondence') {
      correspondenceT = lerp(correspondenceT, 1, dt * 2.5)
    } else {
      correspondenceT = lerp(correspondenceT, 0, dt * 3)
    }

    clearCanvas(ctx, width, height, BG)

    // Update and draw bg particles (mutating local copy for animation)
    const updatedParticles = updateParticles()
    for (let i = 0; i < particles.length; i++) {
      particles[i] = { ...particles[i], x: updatedParticles[i].x, y: updatedParticles[i].y }
    }
    drawParticlesBg(particles)

    // Category boxes
    const boxLeft = catCX - catW / 2
    const boxRight = catDX - catW / 2
    drawCategoryBox(ctx, boxLeft, catY, catW, catH, 'C', ACCENT)
    drawCategoryBox(ctx, boxRight, catY, catW, catH, 'D', ACCENT)

    // Functor arrows between categories
    const fArrowY = catY - 2
    drawFunctorArrow(catCX + catW * 0.3, catDX - catW * 0.3, fArrowY, 'F', BLUE, -1)
    drawFunctorArrow(catDX - catW * 0.3, catCX + catW * 0.3, fArrowY + 22, 'G', GREEN, 1)

    // Draw objects
    drawLabeledObject(ctx, objA.x, objA.y, objA.label, withAlpha('#fff', 0.9))
    drawLabeledObject(ctx, objFA.x, objFA.y, objFA.label, withAlpha(BLUE, 0.9))
    drawLabeledObject(ctx, objB.x, objB.y, objB.label, withAlpha('#fff', 0.9))
    drawLabeledObject(ctx, objGB.x, objGB.y, objGB.label, withAlpha(GREEN, 0.9))

    // Correspondence mode
    if (correspondenceT > 0.01) {
      const t = easeInOut(Math.min(correspondenceT, 1))

      // Arrow F(A) -> B in D
      const arrowAlpha = t
      drawArrow(ctx, objFA.x, objFA.y + 10, objB.x, objB.y - 10, {
        color: withAlpha(BLUE, arrowAlpha),
        width: 2,
        headSize: 8
      })
      ctx.fillStyle = withAlpha(BLUE, arrowAlpha)
      ctx.font = 'italic 14px Georgia, serif'
      ctx.textAlign = 'left'
      ctx.fillText('f', objFA.x + 12, (objFA.y + objB.y) / 2)

      // Arrow A -> G(B) in C
      drawArrow(ctx, objA.x, objA.y + 10, objGB.x, objGB.y - 10, {
        color: withAlpha(GREEN, arrowAlpha),
        width: 2,
        headSize: 8
      })
      ctx.fillStyle = withAlpha(GREEN, arrowAlpha)
      ctx.font = 'italic 14px Georgia, serif'
      ctx.textAlign = 'right'
      ctx.fillText('\u0192\u0303', objA.x - 12, (objA.y + objGB.y) / 2)

      // Dashed correspondence line
      const dashAlpha = t * 0.5
      const midLeftX = (objFA.x + objB.x) / 2
      const midLeftY = (objFA.y + objB.y) / 2
      const midRightX = (objA.x + objGB.x) / 2
      const midRightY = (objA.y + objGB.y) / 2
      drawDashedLine(ctx, midLeftX, midLeftY, midRightX, midRightY, '#ffcc44', dashAlpha)

      // Bijection symbol
      ctx.fillStyle = withAlpha('#ffcc44', t * 0.9)
      ctx.font = '18px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText('\u2245', width / 2, (midLeftY + midRightY) / 2 - 8)
    }

    // Unit mode
    if (mode === 'unit') {
      const pulse = 0.7 + 0.3 * Math.sin(animTime * 0.003)

      drawLabeledObject(ctx, objGFA.x, objGFA.y, objGFA.label, withAlpha('#ffaa33', pulse))

      drawArrow(ctx, objA.x + 8, objA.y + 12, objGFA.x + 8, objGFA.y - 12, {
        color: withAlpha('#ffaa33', 0.9),
        width: 2.5,
        headSize: 9,
        curve: 25
      })
      ctx.fillStyle = withAlpha('#ffaa33', 0.9)
      ctx.font = 'italic 16px Georgia, serif'
      ctx.textAlign = 'left'
      ctx.fillText('\u03B7\u2090', objA.x + 30, (objA.y + objGFA.y) / 2)

      // Label
      ctx.fillStyle = withAlpha('#ffaa33', 0.8)
      ctx.font = '14px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Unit: A \u2192 G(F(A))', width / 2, height - 20)
      ctx.fillText('"The unit embeds"', width / 2, height - 4)
    }

    // Counit mode
    if (mode === 'counit') {
      const pulse = 0.7 + 0.3 * Math.sin(animTime * 0.003)

      drawLabeledObject(ctx, objFGB.x, objFGB.y, objFGB.label, withAlpha('#cc66ff', pulse))

      drawArrow(ctx, objFGB.x - 8, objFGB.y + 12, objB.x - 8, objB.y - 12, {
        color: withAlpha('#cc66ff', 0.9),
        width: 2.5,
        headSize: 9,
        curve: -25
      })
      ctx.fillStyle = withAlpha('#cc66ff', 0.9)
      ctx.font = 'italic 16px Georgia, serif'
      ctx.textAlign = 'right'
      ctx.fillText('\u03B5\u1D47', objFGB.x - 20, (objFGB.y + objB.y) / 2)

      // Label
      ctx.fillStyle = withAlpha('#cc66ff', 0.8)
      ctx.font = '14px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Counit: F(G(B)) \u2192 B', width / 2, height - 20)
      ctx.fillText('"The counit extracts"', width / 2, height - 4)
    }

    animId = requestAnimationFrame(draw)
  }

  // Buttons
  const modes = [
    { key: 'default', label: 'Overview' },
    { key: 'correspondence', label: 'Show Correspondence' },
    { key: 'unit', label: 'Unit \u03B7' },
    { key: 'counit', label: 'Counit \u03B5' }
  ]

  const buttons = modes.map(m => {
    const btn = makeButton(m.label, ACCENT)
    btn.addEventListener('click', () => {
      mode = m.key
      buttons.forEach(b => setButtonActive(b, false, ACCENT))
      setButtonActive(btn, true, ACCENT)
    })
    if (m.key === 'default') setButtonActive(btn, true, ACCENT)
    btnRow.appendChild(btn)
    return btn
  })

  const hint = document.createElement('p')
  hint.style.cssText = 'text-align:center;color:#aaa;font-size:13px;margin-top:8px;'
  hint.textContent = 'Toggle views to see the correspondence, unit, and counit.'

  container.appendChild(btnRow)
  container.appendChild(hint)

  animId = requestAnimationFrame(draw)

  canvas._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

const visualSection = {
  type: 'visual',
  render: renderAdjunctionVisual
}

// ---------------------------------------------------------------------------
// Section: Exercise
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch09-adjunction-free-forgetful',
    type: 'multiple-choice',
    title: 'The Free-Forgetful Adjunction',
    prompt: `
      <p>
        In the adjunction $\\text{Free} \\dashv \\text{Forgetful}$ between
        $\\mathbf{Set}$ and $\\mathbf{Grp}$, a group homomorphism from
        $\\text{Free}(S)$ to $G$ corresponds to...
      </p>
    `,
    options: [
      {
        label: 'A function from the set $S$ to the underlying set of $G$',
        correct: true,
        feedback: 'This is the universal property of the free group.'
      },
      {
        label: 'A group homomorphism from $S$ to $G$',
        correct: false,
        feedback: '$S$ is a set, not a group, so "group homomorphism from $S$" is not well-defined.'
      },
      {
        label: 'A functor from $S$ to $G$',
        correct: false,
        feedback: 'Functors operate between categories, not between sets or groups.'
      },
      {
        label: 'Nothing \u2014 they are in different categories',
        correct: false,
        feedback: 'The adjunction provides exactly the bridge between the two categories.'
      }
    ],
    successMsg: 'Correct! A group homomorphism from Free(S) to G is uniquely determined by where the generators (elements of S) are sent, which is just a set-function S \u2192 U(G). This is the natural bijection at the heart of the Free \u22A3 Forgetful adjunction.',
    hints: [
      'Think about what data you need to define a group homomorphism from a free group.',
      'A free group on S has the elements of S as generators. A homomorphism is determined by where generators go.',
      'The forgetful functor U strips the group structure, leaving just the underlying set.'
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
        Brain $\\dashv$ Experience.
      </p>
      <p>
        Not reduction, not dualism &mdash; <em>structural duality</em>. For every
        physical process $F(A) \\to B$, there is a corresponding experiential flow
        $A \\to G(B)$. The adjunction does not say they are the same thing. It says
        they are perfectly <strong>dual</strong> &mdash; two views of one reality,
        connected by the unit and counit of consciousness.
      </p>
      <p>
        The unit $\\eta$ is the moment raw physics becomes felt experience: the
        embedding of stimulus into the space of qualia. The counit $\\varepsilon$ is
        the moment intention becomes action: experiential will extracted into
        physical movement. Neither direction is fundamental. The adjunction
        <em>is</em> the fundamental thing.
      </p>
      <p>
        And every adjunction gives rise to something else &mdash; a structure that
        captures computation within context, wrapping and flattening, the very
        pattern of thought folding upon itself...
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch09',
  title: 'The Duality',
  subtitle: 'Adjunctions',
  theme: {
    accent: '#22aadd',
    bg: '#050510'
  },
  heroImage: '../images/ch09.png',
  sections: [
    introContent,
    quiz1,
    bijectionContent,
    quiz2,
    unitCounitContent,
    quiz3,
    freeForgetContent,
    visualSection,
    triangleContent,
    quiz4,
    philosophyContent,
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
