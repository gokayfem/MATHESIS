// ch04-paradox.js — The Loop: Russell's Paradox and Self-Reference

import {
  createCanvas,
  clearCanvas,
  drawGlow,
  drawParticle,
  drawArrow,
  drawSet,
  animateParticles,
  hitTest,
  lerp,
  withAlpha,
  dist,
  randomInRange,
  easeInOut
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Content Sections
// ---------------------------------------------------------------------------

const introSection = {
  type: 'content',
  html: `
    <h2>The Serpent That Eats Itself</h2>
    <p>
      In the early twentieth century, mathematics seemed on the verge of a
      triumphant completion. Gottlob Frege had spent decades constructing a
      grand logical edifice — a system that would reduce all of arithmetic,
      and perhaps all of mathematics, to pure logic. The foundation was
      breathtakingly simple: sets. You could define any set by stating a
      property, and the collection of all objects satisfying that property
      would simply <em>exist</em>. This was the <strong>unrestricted
      comprehension axiom</strong>: for any property $P(x)$, the set
      $\\{x : P(x)\\}$ exists.
    </p>
    <p>
      It felt obvious. It felt safe. It was neither.
    </p>
    <p>
      In 1901, Bertrand Russell was reading Frege's work when he noticed
      something strange — a crack running through the very foundation. Not a
      minor flaw to be patched, but a fundamental fracture that would bring
      the entire structure crashing down. What Russell found was not just a
      paradox. It was a mirror held up to mathematics itself, revealing that
      self-reference — the act of a system referring to itself — carries a
      dangerous, beautiful, inescapable power.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Unrestricted Comprehension
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch04-q1',
    type: 'multiple-choice',
    title: 'The Unrestricted Comprehension Axiom',
    prompt: `
      <p>The <strong>unrestricted comprehension axiom</strong> states that...</p>
    `,
    options: [
      {
        label: 'For any property $P(x)$, the set $\\{x : P(x)\\}$ exists',
        correct: true,
        feedback: 'Any describable property defines a set. This seeming innocence leads to paradox.'
      },
      {
        label: 'Only finite sets can be defined by properties',
        correct: false,
        feedback: 'Unrestricted comprehension places no size limit \u2014 that is part of the problem.'
      },
      {
        label: 'Sets can only contain numbers, not other sets',
        correct: false,
        feedback: 'Comprehension is about what properties define sets, not what types of elements are allowed.'
      },
      {
        label: 'Every set must be a subset of some universal set',
        correct: false,
        feedback: 'This describes ZFC\u2019s separation axiom, not unrestricted comprehension.'
      }
    ],
    successMsg: 'Correct! This axiom seems natural but allows self-referential definitions that lead to contradiction.',
    hints: [
      'Frege\u2019s system allowed any well-formed property to define a set.',
      'The problem arises when the property refers to the set being defined.'
    ]
  }
}

const russellSetSection = {
  type: 'content',
  html: `
    <h2>The Forbidden Question</h2>
    <p>
      Most sets are not members of themselves. The set of all cats is not
      itself a cat. The set of all prime numbers is not itself a prime
      number. These are ordinary, well-behaved sets. Let us call them
      <em>normal</em>.
    </p>
    <p>
      But consider: is the set of all sets a set? If sets can contain other
      sets, and if we allow unrestricted comprehension, then perhaps some
      sets <em>could</em> contain themselves. The set of all abstract
      objects, for instance, is itself an abstract object.
    </p>
    <p>
      Russell's devastating move was to define a very particular set:
    </p>
    <p style="text-align:center; font-size:1.3em; margin:1.5em 0;">
      $$R = \\{x : x \\notin x\\}$$
    </p>
    <p>
      In words: $R$ is the set of all sets that do <em>not</em> contain
      themselves. Every normal set belongs to $R$. This seems perfectly
      reasonable — until you ask the fatal question:
    </p>
    <p style="text-align:center; font-size:1.2em; color:var(--accent); margin:1.2em 0;">
      <strong>Is $R$ a member of $R$?</strong>
    </p>
  `
}

const contradictionASection = {
  type: 'content',
  html: `
    <h2>Case 1: Suppose $R \\in R$</h2>
    <p>
      Assume $R$ is a member of itself. Then $R$ belongs to the collection
      $R$. But what does it <em>mean</em> to belong to $R$? By the very
      definition we wrote down, membership in $R$ requires satisfying the
      condition $x \\notin x$. So if $R \\in R$, then $R$ must satisfy
      $R \\notin R$.
    </p>
    <p>
      We assumed $R \\in R$ and derived $R \\notin R$. That is a
      <strong>contradiction</strong>.
    </p>
    <p>
      The assumption collapses under its own weight. The moment $R$ enters
      itself, the definition ejects it. It is like a door that slams shut
      the instant you walk through it — but you are already on the other
      side.
    </p>
  `
}

const contradictionBSection = {
  type: 'content',
  html: `
    <h2>Case 2: Suppose $R \\notin R$</h2>
    <p>
      Very well. Retreat to the other possibility. Assume $R$ is
      <em>not</em> a member of itself. Then $R$ does not belong to the
      set $R$. But again, look at the definition: $R$ is the set of all
      sets $x$ such that $x \\notin x$. If $R \\notin R$, then $R$
      satisfies exactly this condition. So $R$ qualifies for membership
      in $R$, which means $R \\in R$.
    </p>
    <p>
      We assumed $R \\notin R$ and derived $R \\in R$. Another
      <strong>contradiction</strong>.
    </p>
    <p>
      There is no escape. If $R$ is in, it must be out. If $R$ is out, it
      must be in. The two cases exhaust all logical possibilities, and both
      are impossible. This is not a puzzle waiting for a clever solution. It
      is a proof that <em>something in our foundations is broken</em>.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Case 2 of the Paradox
// ---------------------------------------------------------------------------

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch04-q2',
    type: 'multiple-choice',
    title: 'The Second Case',
    prompt: `
      <p>In Case 2 of Russell's paradox, we assume $R \\notin R$. What follows?</p>
    `,
    options: [
      {
        label: '$R$ satisfies $x \\notin x$, so by definition $R \\in R$ \u2014 contradiction',
        correct: true,
        feedback: 'If R is not in itself, it meets the membership condition and must be in R.'
      },
      {
        label: '$R$ is the empty set',
        correct: false,
        feedback: 'R is defined by a property, not by being empty. Many sets satisfy x \u2209 x.'
      },
      {
        label: '$R$ does not exist, so there is no contradiction',
        correct: false,
        feedback: 'That is the final conclusion, but within Case 2 we derive the contradiction first.'
      },
      {
        label: 'Nothing follows \u2014 the paradox only has one case',
        correct: false,
        feedback: 'Both R \u2208 R and R \u2209 R must be examined to show both lead to contradiction.'
      }
    ],
    successMsg: 'Correct! Both cases produce contradictions, proving the set R cannot exist under unrestricted comprehension.',
    hints: [
      'R collects all sets x where x \u2209 x.',
      'If R itself satisfies x \u2209 x, then R qualifies for membership in R.'
    ]
  }
}

const resolutionSection = {
  type: 'content',
  html: `
    <h2>Taming the Loop</h2>
    <p>
      Russell's paradox did not destroy mathematics — it <em>rebuilt</em>
      it. The response came in several forms, each reflecting a different
      philosophy about what had gone wrong.
    </p>
    <p>
      <strong>Russell's own solution: Type Theory.</strong> Russell proposed
      that mathematical objects exist in a hierarchy of <em>types</em>. At
      the bottom are individual objects (type 0). Sets of individuals are
      type 1. Sets of sets of individuals are type 2. And so on. The crucial
      rule: a set of type $n$ can only contain elements of type $n - 1$. A
      set can never contain itself because it would need to be both type $n$
      and type $n - 1$ simultaneously — which is forbidden.
    </p>
    <p>
      <strong>Zermelo-Fraenkel set theory (ZFC).</strong> Rather than types,
      Zermelo replaced unrestricted comprehension with carefully controlled
      axioms. The <em>axiom schema of separation</em> says: given an
      <em>already existing</em> set $A$, you can form the subset
      $\\{x \\in A : P(x)\\}$. You cannot conjure a set from thin air
      using any arbitrary property. Russell's $R$ requires collecting
      <em>all</em> sets satisfying $x \\notin x$ — but ZFC never gives you
      "all sets" as a starting point. The universal set does not exist.
    </p>
    <p>
      Both solutions share a common insight: <strong>self-reference must be
      controlled</strong>. Unrestricted self-reference — a system that can
      refer to itself without any guardrails — leads to paradox. Structure,
      hierarchy, and careful boundaries are not optional luxuries. They are
      the price of consistency.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Resolutions
// ---------------------------------------------------------------------------

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch04-q3',
    type: 'drag-drop',
    title: 'Type Theory vs ZFC',
    prompt: `
      <p>Drag the properties that belong to <strong>ZFC set theory</strong> into the target area.</p>
    `,
    targetLabel: 'ZFC Properties',
    items: [
      { id: 'zfc1', label: 'Separation axiom', correct: true },
      { id: 'zfc2', label: 'No universal set', correct: true },
      { id: 'tt1', label: 'Hierarchy of types', correct: false },
      { id: 'tt2', label: 'Objects have type levels', correct: false }
    ],
    successMsg: 'Correct! ZFC uses separation (subset from existing set) and forbids the universal set. Type theory uses a hierarchy of types.',
    failMsg: 'Type hierarchies belong to Russell\u2019s type theory, not ZFC.',
    hints: [
      'ZFC replaced unrestricted comprehension with restricted separation.',
      'Type theory assigns each object a level; ZFC does not use types.'
    ]
  }
}

const barberSection = {
  type: 'content',
  html: `
    <h2>The Barber of Seville</h2>
    <p>
      Russell himself offered a vivid analogy. Imagine a village with
      exactly one barber. The barber shaves all and only those villagers
      who do not shave themselves. Now ask:
    </p>
    <p style="text-align:center; font-style:italic; margin:1.2em 0;">
      Does the barber shave himself?
    </p>
    <p>
      If the barber shaves himself, then he is someone who shaves himself —
      but he only shaves those who do <em>not</em> shave themselves. So he
      cannot shave himself. But if he does not shave himself, then he falls
      into the category of villagers who do not shave themselves — and
      therefore he must shave himself.
    </p>
    <p>
      The resolution is simple: <em>no such barber can exist</em>. The
      description is self-contradictory. And this is precisely the lesson
      of Russell's paradox applied to naive set theory: the set $R$ cannot
      exist either. The fault lies not in logic but in the assumption that
      every description defines a legitimate set.
    </p>
    <p>
      Self-reference is not inherently dangerous. Sentences can refer to
      themselves. Programs can inspect their own source code. Minds can
      think about thinking. But <em>unrestricted</em> self-reference —
      without safeguards, without hierarchy, without type — opens the door
      to contradiction. The paradox is the alarm that sounds when the
      boundaries have been drawn too loosely.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Visual Section — The Oscillating Loop
// ---------------------------------------------------------------------------

function renderParadoxVisual(container) {
  const wrapper = document.createElement('div')
  wrapper.style.cssText = 'position:relative; width:100%; height:420px;'
  container.appendChild(wrapper)

  const { canvas, ctx, width, height } = createCanvas(wrapper, { height: 420 })

  const STATE_DURATION = 2200
  const TRANSITION_DURATION = 800

  let animId = null
  let startTime = -1
  let paused = false
  let manualStep = false

  const bgParticles = Array.from({ length: 40 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.3, 0.3),
    vy: randomInRange(-0.2, 0.2),
    r: randomInRange(1, 2.5),
    color: withAlpha('#ff4466', randomInRange(0.05, 0.15))
  }))

  const cx = width / 2
  const cy = height / 2
  const setRadius = 90

  const elements = [
    { x: cx - 30, y: cy - 20, r: 5, label: 'a', color: '#ff8899' },
    { x: cx + 20, y: cy, r: 5, label: 'b', color: '#ff8899' },
    { x: cx - 5, y: cy + 20, r: 5, label: 'c', color: '#ff8899' }
  ]

  function getPhase(elapsed) {
    const cycleLen = (STATE_DURATION + TRANSITION_DURATION) * 2
    const t = elapsed % cycleLen
    if (t < STATE_DURATION) {
      return { state: 'in', blend: 1 }
    }
    if (t < STATE_DURATION + TRANSITION_DURATION) {
      const p = (t - STATE_DURATION) / TRANSITION_DURATION
      return { state: 'transition-out', blend: 1 - easeInOut(p) }
    }
    if (t < STATE_DURATION * 2 + TRANSITION_DURATION) {
      return { state: 'out', blend: 0 }
    }
    const p = (t - STATE_DURATION * 2 - TRANSITION_DURATION) / TRANSITION_DURATION
    return { state: 'transition-in', blend: easeInOut(p) }
  }

  function getOverlayText(phase) {
    if (phase.state === 'in' || phase.state === 'transition-in') {
      return {
        main: 'R \u2208 R',
        detail: 'By definition, R \u2209 R \u2014 Contradiction!',
        detailAlpha: phase.state === 'in' ? 1 : 0
      }
    }
    return {
      main: 'R \u2209 R',
      detail: 'R satisfies x \u2209 x, so R \u2208 R \u2014 Contradiction!',
      detailAlpha: phase.state === 'out' ? 1 : 0
    }
  }

  function draw(time) {
    if (startTime < 0) {
      startTime = time
    }
    const elapsed = paused ? 0 : time - startTime

    clearCanvas(ctx, width, height, '#0a0508')

    animateParticles(ctx, bgParticles, (p) => {
      p.x += p.vx
      p.y += p.vy
    }, width, height)

    const phase = getPhase(elapsed)
    const blend = phase.blend

    const inColor = '#00e5ff'
    const outColor = '#ff4466'
    const currentColor = lerpHex(outColor, inColor, blend)

    drawSet(ctx, elements, {
      x: cx - setRadius,
      y: cy - setRadius,
      w: setRadius * 2,
      h: setRadius * 2
    }, currentColor, 'R')

    const arrowAngle = -Math.PI / 4
    const arrowStart = {
      x: cx + setRadius * Math.cos(arrowAngle) + 15,
      y: cy + setRadius * Math.sin(arrowAngle) - 15
    }
    const arrowEnd = {
      x: cx + setRadius * Math.cos(arrowAngle + 0.6) - 5,
      y: cy + setRadius * Math.sin(arrowAngle + 0.6) - 5
    }

    const arrowAlpha = 0.5 + blend * 0.5
    drawArrow(ctx, arrowStart.x, arrowStart.y, arrowEnd.x, arrowEnd.y, {
      color: withAlpha(currentColor, arrowAlpha),
      width: 2,
      headSize: 8,
      curve: 40
    })

    const glowIntensity = 0.3 + Math.sin(elapsed * 0.003) * 0.15
    drawGlow(ctx, cx, cy, setRadius * 1.8, currentColor, glowIntensity)

    const overlay = getOverlayText(phase)

    ctx.save()
    ctx.font = 'bold 28px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = currentColor
    ctx.fillText(overlay.main, cx, cy + setRadius + 55)

    if (overlay.detailAlpha > 0) {
      ctx.font = '15px system-ui, sans-serif'
      ctx.fillStyle = withAlpha('#ffffff', overlay.detailAlpha * 0.75)
      ctx.fillText(overlay.detail, cx, cy + setRadius + 80)
    }

    ctx.font = '12px system-ui, sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.3)'
    ctx.fillText(
      paused ? 'Click to advance' : 'Click to pause',
      cx,
      height - 18
    )
    ctx.restore()

    animId = requestAnimationFrame(draw)
  }

  canvas.addEventListener('click', () => {
    if (paused) {
      manualStep = true
      startTime = -1
      paused = false
    } else {
      paused = true
    }
  })

  animId = requestAnimationFrame(draw)

  container._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

function lerpHex(c1, c2, t) {
  const r1 = parseInt(c1.slice(1, 3), 16)
  const g1 = parseInt(c1.slice(3, 5), 16)
  const b1 = parseInt(c1.slice(5, 7), 16)
  const r2 = parseInt(c2.slice(1, 3), 16)
  const g2 = parseInt(c2.slice(3, 5), 16)
  const b2 = parseInt(c2.slice(5, 7), 16)
  const r = Math.round(lerp(r1, r2, t))
  const g = Math.round(lerp(g1, g2, t))
  const b = Math.round(lerp(b1, b2, t))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

// ---------------------------------------------------------------------------
// Quiz: Barber Paradox Resolution
// ---------------------------------------------------------------------------

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch04-q4',
    type: 'multiple-choice',
    title: 'The Barber Paradox',
    prompt: `
      <p>A village barber shaves all and only those who do not shave themselves.
      What is the resolution of this paradox?</p>
    `,
    options: [
      {
        label: 'Such a barber cannot exist \u2014 the description is self-contradictory',
        correct: true,
        feedback: 'Like Russell\u2019s set R, the description leads to contradiction, so no such entity can exist.'
      },
      {
        label: 'The barber shaves himself on alternate days',
        correct: false,
        feedback: 'The paradox is about logical possibility, not scheduling.'
      },
      {
        label: 'The barber is female and does not need to shave',
        correct: false,
        feedback: 'This is a logic puzzle. The gender of the barber does not resolve the self-referential contradiction.'
      },
      {
        label: 'The barber moves to another village',
        correct: false,
        feedback: 'Changing the scenario does not resolve the logical contradiction in the original description.'
      }
    ],
    successMsg: 'Correct! The barber paradox shows that not every description defines a possible entity \u2014 the same lesson as Russell\u2019s paradox.',
    hints: [
      'Apply the logic: if the barber shaves himself, he shouldn\u2019t. If he doesn\u2019t, he should.',
      'Sometimes the right answer is that the premise itself is impossible.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Exercise — Proof-Step: Russell's Paradox
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch04-russell-proof',
    type: 'proof-step',
    title: "Russell's Paradox: Step by Step",
    prompt: 'Walk through the paradox. At each step, choose the correct logical consequence.',
    steps: [
      {
        premise: 'Define $R = \\{x : x \\notin x\\}$. Now ask: Is $R \\in R$?',
        options: [
          { label: 'Assume $R \\in R$', correct: true },
          { label: '$R$ is undefined', correct: false }
        ]
      },
      {
        premise: 'If $R \\in R$, then by definition of $R$...',
        options: [
          { label: '$R \\notin R$ (contradiction)', correct: true },
          { label: '$R \\in R$ (confirmed)', correct: false }
        ]
      },
      {
        premise: 'So assume $R \\notin R$. Then $R$ satisfies $x \\notin x$, so...',
        options: [
          { label: '$R \\in R$ (contradiction)', correct: true },
          { label: '$R$ is empty', correct: false }
        ]
      },
      {
        premise: 'Both cases lead to contradiction. Therefore...',
        options: [
          { label: '$R$ cannot exist as defined', correct: true },
          { label: '$R$ is both $\\in$ and $\\notin$ $R$', correct: false }
        ]
      }
    ],
    successMsg: 'Proof complete. Unrestricted comprehension is inconsistent.',
    hints: [
      'Apply the definition of $R$ literally: membership means satisfying $x \\notin x$.',
      'A contradiction means our assumption (that $R$ exists) must be wrong.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Bridge Section
// ---------------------------------------------------------------------------

const bridgeSection = {
  type: 'bridge',
  html: `
    <h2>The Strange Loop</h2>
    <p>
      Consciousness <em>does</em> self-reference. You think about thinking.
      You are aware of being aware. Either consciousness is somehow exempt
      from Russell's paradox, or it lives with the contradiction, or —
      most intriguingly — consciousness <strong>is</strong> the paradox.
    </p>
    <p>
      The strange loop is not a bug. It is the feature that creates the
      inner light. When a system becomes complex enough to model itself,
      something unprecedented happens: the map <em>becomes</em> part of the
      territory. The description <em>alters</em> the thing described. In
      mathematics, we tame this with type hierarchies and restricted axioms.
      But the mind? The mind dives headfirst into the loop — and somehow,
      impossibly, comes out the other side as <em>experience</em>.
    </p>
    <p>
      Perhaps the price of self-awareness is paradox. Perhaps the strange
      loop is not merely a curiosity of formal logic but the very engine
      that generates what it feels like to be you.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Chapter Export
// ---------------------------------------------------------------------------

const chapter = {
  id: 'ch04',
  title: 'The Loop',
  subtitle: 'Paradox',
  theme: {
    accent: '#ff4466',
    bg: '#0a0508'
  },
  heroImage: '../images/ch04.png',
  sections: [
    introSection,
    quiz1,
    russellSetSection,
    contradictionASection,
    contradictionBSection,
    quiz2,
    { type: 'visual', render: renderParadoxVisual },
    resolutionSection,
    quiz3,
    barberSection,
    quiz4,
    exerciseSection,
    bridgeSection
  ],
  onEnter({ main }) {
    // Visuals self-initialize via render; nothing extra needed
  },
  onExit() {
    const viz = document.querySelector('.visual-section')
    if (viz && viz._cleanup) {
      viz._cleanup()
    }
  }
}

export default chapter
