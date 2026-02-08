// ch05-godel.js — The Limit: Godel's Incompleteness Theorems

import {
  createCanvas,
  clearCanvas,
  drawGlow,
  drawParticle,
  drawArrow,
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
    <h2>The Architecture of Proof</h2>
    <p>
      A <em>formal system</em> is mathematics made mechanical. It begins
      with a set of <strong>axioms</strong> — statements accepted without
      proof, chosen because they seem self-evidently true or because they
      capture the essence of the structure we wish to study. From these
      axioms, we derive <strong>theorems</strong> by applying
      <strong>rules of inference</strong> — precise, unambiguous
      transformations that preserve truth.
    </p>
    <p>
      Think of it as a factory. Raw materials (axioms) enter. Machines
      (inference rules) process them. Finished products (theorems) emerge.
      The factory is <em>deterministic</em>: anyone following the same
      rules from the same axioms will produce the same theorems. There is
      no ambiguity, no intuition, no creativity required — only the
      relentless grinding of symbolic manipulation.
    </p>
    <p>
      David Hilbert, the towering mathematician of the early twentieth
      century, dreamed that all of mathematics could be captured in such
      a system. His program had three goals: <strong>completeness</strong>
      (every true statement is provable), <strong>consistency</strong>
      (no contradictions can be derived), and
      <strong>decidability</strong> (an algorithm exists to determine the
      truth of any statement). It was a magnificent vision — a mathematics
      that could, in principle, answer every question posed in its language.
    </p>
    <p>
      In 1931, a quiet, meticulous logician named Kurt Godel shattered
      this dream forever.
    </p>
  `
}

const godelNumberingSection = {
  type: 'content',
  html: `
    <h2>The Mirror of Numbers</h2>
    <p>
      Godel's first stroke of genius was an encoding scheme so elegant it
      feels like a magic trick. He realized that the symbols, formulas,
      and proofs of any formal system can be represented as
      <em>natural numbers</em>. Each symbol receives a code. Sequences
      of symbols (formulas) are encoded via prime factorization. Sequences
      of formulas (proofs) are encoded the same way, one level up.
    </p>
    <p>
      The result: every statement <em>about</em> the formal system
      corresponds to a statement <em>within</em> arithmetic. The system
      can talk about itself — not through some mystical self-awareness, but
      through the simple, mechanical fact that numbers can encode anything,
      including descriptions of the very system that manipulates them.
    </p>
    <p>
      Here is the core idea. Suppose our system uses symbols like
      $0, S, +, \\times, =, \\forall, \\exists, (, )$, and variables.
      Assign each a unique number:
    </p>
    <p style="text-align:center; margin:1em 0;">
      $0 \\mapsto 1, \\quad S \\mapsto 2, \\quad + \\mapsto 3, \\quad
      = \\mapsto 5, \\quad \\forall \\mapsto 7, \\quad \\ldots$
    </p>
    <p>
      A formula like $\\forall x (x = x)$ becomes a sequence of codes.
      That sequence is then compressed into a single number using the
      prime-power technique: $2^{a_1} \\cdot 3^{a_2} \\cdot 5^{a_3}
      \\cdots$ where $a_i$ are the symbol codes. This number — the
      <strong>Godel number</strong> — uniquely identifies the formula.
      And crucially, operations on formulas (substitution, checking
      whether a sequence is a valid proof) correspond to
      <em>arithmetic operations</em> on Godel numbers.
    </p>
    <p>
      The mirror is complete. The system can see its own reflection in
      the numbers it was built to study.
    </p>
  `
}

const keyMoveSection = {
  type: 'content',
  html: `
    <h2>The Self-Referential Sentence</h2>
    <p>
      With Godel numbering in hand, the decisive construction becomes
      possible. Godel built a sentence $G$ within the formal system $S$
      that, when decoded, says:
    </p>
    <p style="text-align:center; font-size:1.25em; margin:1.5em 0; color:var(--accent);">
      <strong>"$G$ is not provable in $S$"</strong>
    </p>
    <p>
      This is not a vague philosophical statement. It is a precise
      arithmetic assertion. $G$ is a formula with a specific Godel number.
      "Provable in $S$" is an arithmetic property — it means there exists
      a number encoding a valid proof whose conclusion is $G$. So $G$
      says, in the language of arithmetic: "There is no number that
      encodes a proof of the formula with Godel number $\\ulcorner G \\urcorner$."
    </p>
    <p>
      The construction uses a technique called <em>diagonalization</em> —
      a cousin of the trick Cantor used to prove the uncountability of the
      reals. Godel takes a formula with a free variable, substitutes its
      own Godel number into that variable, and obtains a fixed point: a
      sentence that refers to itself. The self-reference is not mysterious
      or paradoxical. It is a straightforward consequence of the ability
      of arithmetic to encode its own syntax.
    </p>
  `
}

const twoCasesSection = {
  type: 'content',
  html: `
    <h2>The Two Horns</h2>
    <p>
      Now the trap closes. There are exactly two possibilities for $G$:
      either $G$ is provable in $S$, or it is not.
    </p>
    <h3>Horn 1: $G$ is provable</h3>
    <p>
      If there exists a proof of $G$ in $S$, then $G$ is a theorem of
      $S$. But $G$ <em>says</em> "I am not provable in $S$." So $G$ is
      false — we have proved a false statement. That means $S$ is
      <strong>inconsistent</strong>: it proves things that are not true.
      For any system we trust, this is catastrophic.
    </p>
    <h3>Horn 2: $G$ is not provable</h3>
    <p>
      If no proof of $G$ exists in $S$, then what $G$ asserts is
      <em>true</em> — there really is no proof of $G$. So $G$ is a
      true statement that $S$ cannot prove. The system is
      <strong>incomplete</strong>: there are truths in its domain that
      lie beyond its reach.
    </p>
    <p>
      If $S$ is consistent (which we desperately want), then we are
      forced onto Horn 2. The sentence $G$ is true but unprovable.
      This is not a deficiency of $S$ that could be repaired by adding
      more axioms — Godel showed that <em>any</em> consistent extension
      of $S$ (strong enough to do arithmetic) will have its own unprovable
      sentence. The incompleteness is <strong>intrinsic</strong>.
    </p>
  `
}

const conclusionSection = {
  type: 'content',
  html: `
    <h2>The Stunning Conclusion</h2>
    <p>
      <strong>Godel's First Incompleteness Theorem:</strong> Any consistent
      formal system $S$ that is capable of expressing basic arithmetic
      contains true statements that are not provable within $S$.
    </p>
    <p>
      What does "sufficiently powerful" mean? Not much, it turns out. The
      system needs to be able to represent the natural numbers and the
      operations of addition and multiplication. Peano arithmetic qualifies.
      Any system that can simulate a Turing machine qualifies. The bar is
      remarkably low — and almost every formal system mathematicians
      actually use clears it easily.
    </p>
    <p>
      The theorem does not say mathematics is unreliable. It says
      mathematics is <em>inexhaustible</em>. No finite set of axioms
      will ever capture all truths, even about something as concrete as
      the natural numbers. There will always be more to discover, and
      some of those discoveries will require genuinely new ideas —
      ideas that cannot be mechanically derived from what came before.
    </p>
  `
}

const secondTheoremSection = {
  type: 'content',
  html: `
    <h2>The Deeper Abyss</h2>
    <p>
      As if the first theorem were not enough, Godel proved a second
      result that cuts even deeper.
    </p>
    <p>
      <strong>Godel's Second Incompleteness Theorem:</strong> If $S$ is
      consistent and sufficiently powerful, then $S$ cannot prove its own
      consistency.
    </p>
    <p>
      The statement "$S$ is consistent" can itself be expressed as an
      arithmetic sentence (roughly: "there is no number encoding a proof
      of $0 = 1$ in $S$"). Godel showed that this consistency statement,
      call it $\\text{Con}(S)$, is among the truths that $S$ cannot
      prove — assuming $S$ is in fact consistent.
    </p>
    <p>
      This was the final blow to Hilbert's program. Hilbert wanted to
      prove, using only "safe" finitistic methods, that the powerful
      systems of higher mathematics were free from contradiction. Godel
      showed this is impossible: the safety certificate can never be
      issued from within the system it is meant to certify. To prove
      the consistency of $S$, you need a <em>stronger</em> system —
      whose own consistency is then in question.
    </p>
    <p>
      It is turtles all the way down.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Visual Section — Self-Referential Construction
// ---------------------------------------------------------------------------

function renderGodelVisual(container) {
  const wrapper = document.createElement('div')
  wrapper.style.cssText = 'position:relative; width:100%; height:440px;'
  container.appendChild(wrapper)

  const { canvas, ctx, width, height } = createCanvas(wrapper, { height: 440 })

  let animId = null
  let startTime = -1

  const bgParticles = Array.from({ length: 35 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.2, 0.2),
    vy: randomInRange(-0.15, 0.15),
    r: randomInRange(1, 2),
    color: withAlpha('#ffaa00', randomInRange(0.04, 0.12))
  }))

  const fullText = 'This statement is not provable within this system.'
  const words = fullText.split(' ')
  const cx = width / 2
  const textY = height * 0.25

  const godelDigits = '2^7 * 3^12 * 5^4 * 7^9 * 11^2 * 13^15 * ...'

  function drawTextConstruction(ctx, t, w, h) {
    const wordsToShow = Math.min(
      words.length,
      Math.floor(t * (words.length + 1))
    )
    const visibleText = words.slice(0, wordsToShow).join(' ')

    ctx.save()
    ctx.font = 'italic 22px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    if (wordsToShow > 0) {
      const metrics = ctx.measureText(visibleText)
      const tw = metrics.width
      const th = 30
      const tx = cx - tw / 2 - 10
      const ty = textY - th / 2 - 5

      ctx.fillStyle = withAlpha('#ffaa00', 0.06)
      ctx.beginPath()
      roundRect(ctx, tx, ty, tw + 20, th + 10, 6)
      ctx.fill()
    }

    const lastWordAlpha = wordsToShow > 0 ? 1 : 0
    ctx.fillStyle = withAlpha('#ffdd44', lastWordAlpha)

    if (wordsToShow > 0 && wordsToShow <= words.length) {
      const glow = 0.4 + Math.sin(t * 12) * 0.2
      drawGlow(ctx, cx, textY, 180, '#ffaa00', glow * 0.15)
    }

    ctx.fillStyle = '#ffdd44'
    ctx.fillText(visibleText, cx, textY)

    if (wordsToShow > 0 && wordsToShow < words.length) {
      const cursorX = cx + ctx.measureText(visibleText).width / 2 + 4
      const blink = Math.sin(t * 8) > 0 ? 1 : 0.2
      ctx.fillStyle = withAlpha('#ffaa00', blink)
      ctx.fillRect(cursorX, textY - 12, 2, 24)
    }

    ctx.restore()
  }

  function drawGodelMapping(ctx, t, w, h) {
    const mappingT = Math.max(0, Math.min(1, (t - 1) * 1.5))
    if (mappingT <= 0) return

    const alpha = easeInOut(mappingT)

    const numberY = height * 0.50
    const arrowStartY = textY + 22
    const arrowEndY = numberY - 18

    ctx.save()
    ctx.globalAlpha = alpha

    drawArrow(ctx, cx - 40, arrowStartY, cx - 40, arrowEndY, {
      color: withAlpha('#ffaa00', 0.6),
      width: 1.5,
      headSize: 7
    })

    ctx.font = '13px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillStyle = withAlpha('#ffffff', 0.4)
    ctx.fillText('encode', cx - 33, (arrowStartY + arrowEndY) / 2 + 4)

    ctx.font = '16px "Courier New", monospace'
    ctx.textAlign = 'center'
    ctx.fillStyle = withAlpha('#ffcc66', alpha)

    const numDisplay = godelDigits
    ctx.fillText(numDisplay, cx, numberY)

    const loopT = Math.max(0, Math.min(1, (t - 1.8) * 1.2))
    if (loopT > 0) {
      const loopAlpha = easeInOut(loopT)
      ctx.globalAlpha = loopAlpha

      const loopStartX = cx + 140
      const loopEndX = cx + 140
      const loopStartY = numberY + 8
      const loopEndY = textY - 2

      drawArrow(ctx, loopStartX, loopStartY, loopEndX, loopEndY, {
        color: withAlpha('#ffaa00', 0.5),
        width: 1.5,
        headSize: 7,
        curve: 60
      })

      ctx.font = '13px system-ui, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillStyle = withAlpha('#ffffff', 0.4)
      ctx.fillText('decode', loopStartX + 25, (loopStartY + loopEndY) / 2 + 4)

      drawGlow(ctx, cx, (textY + numberY) / 2, 120, '#ffaa00', 0.08 * loopAlpha)
    }

    ctx.restore()
  }

  function drawSelfReferenceLoop(ctx, t, w, h) {
    const loopPhase = Math.max(0, (t - 2.5) * 0.8)
    if (loopPhase <= 0) return

    const alpha = Math.min(1, loopPhase)
    const labelY = height * 0.73

    ctx.save()
    ctx.globalAlpha = alpha

    ctx.font = '15px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = withAlpha('#ffaa00', 0.9)
    ctx.fillText('G refers to its own Godel number', cx, labelY)

    ctx.font = '13px system-ui, sans-serif'
    ctx.fillStyle = withAlpha('#ffffff', 0.45)
    ctx.fillText('The sentence asserts its own unprovability', cx, labelY + 24)

    const pulse = 0.3 + Math.sin(loopPhase * 3) * 0.15
    drawGlow(ctx, cx, labelY - 30, 200, '#ffaa00', pulse * 0.08)

    ctx.restore()
  }

  function draw(time) {
    if (startTime < 0) {
      startTime = time
    }
    const elapsed = (time - startTime) * 0.001
    const cycleDuration = 6
    const t = (elapsed % cycleDuration) / cycleDuration * 3.5

    clearCanvas(ctx, width, height, '#0a0805')

    const particleUpdate = (p) => {
      p.x += p.vx
      p.y += p.vy
    }

    ctx.save()
    for (const p of bgParticles) {
      particleUpdate(p)
      if (p.x < -50) p.x = width + 50
      if (p.x > width + 50) p.x = -50
      if (p.y < -50) p.y = height + 50
      if (p.y > height + 50) p.y = -50
      drawParticle(ctx, p.x, p.y, p.r, p.color)
    }
    ctx.restore()

    drawTextConstruction(ctx, t, width, height)
    drawGodelMapping(ctx, t, width, height)
    drawSelfReferenceLoop(ctx, t, width, height)

    ctx.save()
    ctx.font = '11px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(255,255,255,0.25)'
    ctx.fillText('Statement \u2192 Number \u2192 Statement : the self-referential loop', cx, height - 14)
    ctx.restore()

    animId = requestAnimationFrame(draw)
  }

  animId = requestAnimationFrame(draw)

  container._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, y + h - r)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.lineTo(x + r, y + h)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
}

// ---------------------------------------------------------------------------
// Quiz: Hilbert's Program
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch05-q1',
    type: 'multiple-choice',
    title: "Hilbert's Program",
    prompt: `
      <p>Which of the following was <strong>NOT</strong> a goal of Hilbert's program?</p>
    `,
    options: [
      {
        label: 'Prove that arithmetic is incomplete',
        correct: true,
        feedback: 'Hilbert wanted to prove completeness. Incompleteness was Gödel\u2019s devastating discovery.'
      },
      {
        label: 'Prove that arithmetic is consistent (free of contradictions)',
        correct: false,
        feedback: 'This was a central goal. Hilbert wanted a finitary proof of consistency.'
      },
      {
        label: 'Formalize all of mathematics in a single axiomatic system',
        correct: false,
        feedback: 'This was the core ambition: reduce all math to formal logic.'
      },
      {
        label: 'Show that every mathematical statement is decidable',
        correct: false,
        feedback: 'Decidability (the Entscheidungsproblem) was another key goal.'
      }
    ],
    successMsg: 'Correct! Hilbert sought completeness, consistency, and decidability. Gödel showed the first is impossible for sufficiently powerful systems.',
    hints: [
      'Hilbert believed all mathematical truths could be derived from axioms.',
      'Gödel\u2019s theorems were a direct blow to Hilbert\u2019s optimism.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Gödel Encoding
// ---------------------------------------------------------------------------

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch05-q2',
    type: 'drag-drop',
    title: 'What Can Be Encoded?',
    prompt: `
      <p>Gödel numbering assigns unique numbers to formal objects.
      Drag the items that <strong>can</strong> be Gödel-encoded into the target area.</p>
    `,
    targetLabel: 'Can be Gödel-encoded',
    items: [
      { id: 'enc1', label: 'A formula', correct: true },
      { id: 'enc2', label: 'A proof (sequence of formulas)', correct: true },
      { id: 'enc3', label: 'A symbol', correct: true },
      { id: 'enc4', label: 'A theorem (provable formula)', correct: true },
      { id: 'enc5', label: 'The "meaning" of a sentence', correct: false }
    ],
    successMsg: 'Correct! Syntax (symbols, formulas, proofs, theorems) can be encoded. Semantics (meaning) cannot.',
    failMsg: 'Gödel encoding works on syntactic objects. Meaning is not a formal object.',
    hints: [
      'Gödel numbering encodes the syntax of a formal system, not its semantics.',
      'Any finite string of symbols can be assigned a unique number.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: First Incompleteness Theorem
// ---------------------------------------------------------------------------

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch05-q3',
    type: 'multiple-choice',
    title: 'If G Is Provable...',
    prompt: `
      <p>In Gödel's proof, sentence $G$ says "G has no proof in $S$."
      If $G$ <em>were</em> provable in a consistent system $S$, what would follow?</p>
    `,
    options: [
      {
        label: '$S$ would be inconsistent (it proves a false statement)',
        correct: true,
        feedback: 'If G is provable, there is a proof of G. But G says there is no proof of G. Contradiction with consistency.'
      },
      {
        label: '$G$ would be both true and false',
        correct: false,
        feedback: 'In a consistent system, no statement is both true and false. The conclusion is that S must be inconsistent.'
      },
      {
        label: '$G$ would be a tautology',
        correct: false,
        feedback: 'G is a specific arithmetic statement about its own provability, not a logical tautology.'
      },
      {
        label: 'Nothing unusual — self-referential statements can be proved',
        correct: false,
        feedback: 'The self-reference is precisely what creates the problem: provability contradicts what G asserts.'
      }
    ],
    successMsg: 'Correct! Provability of G in consistent S leads to contradiction, so G must be unprovable.',
    hints: [
      'G says "I have no proof in S." If it does have a proof, what does that say about S?',
      'A consistent system cannot prove false statements.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Quiz: Second Incompleteness Theorem
// ---------------------------------------------------------------------------

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch05-q4',
    type: 'multiple-choice',
    title: 'The Second Theorem',
    prompt: `
      <p>Gödel's Second Incompleteness Theorem states that...</p>
    `,
    options: [
      {
        label: 'A consistent system strong enough for arithmetic cannot prove its own consistency',
        correct: true,
        feedback: 'The system can express "I am consistent" but cannot prove it from within.'
      },
      {
        label: 'No mathematical system can be consistent',
        correct: false,
        feedback: 'Systems can be consistent. They just cannot prove their own consistency internally.'
      },
      {
        label: 'Arithmetic itself is inconsistent',
        correct: false,
        feedback: 'Gödel\u2019s theorem assumes consistency and derives a consequence of it.'
      },
      {
        label: 'Every true statement about arithmetic is provable in ZFC',
        correct: false,
        feedback: 'This is the opposite of what Gödel showed. ZFC itself has unprovable truths.'
      }
    ],
    successMsg: 'Correct! The consistency of a system is one of those truths that cannot be established from within the system itself.',
    hints: [
      'The first theorem gives an unprovable true sentence. The second theorem identifies a specific one: the consistency statement.',
      'To prove consistency of S, you need a stronger system — whose own consistency is then in question.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Exercise — Proof-Step: Incompleteness Argument
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch05-godel-proof',
    type: 'proof-step',
    title: 'The Incompleteness Argument',
    prompt: 'Follow the logical chain of Godel\'s First Incompleteness Theorem.',
    steps: [
      {
        premise: 'We have a formal system $S$ that can express arithmetic. We encode statements as numbers. Now construct $G$...',
        options: [
          { label: '$G$ says "G has no proof in $S$"', correct: true },
          { label: '$G$ says "G is true"', correct: false }
        ]
      },
      {
        premise: 'Suppose $G$ IS provable in $S$. Then there exists a proof of $G$. But $G$ says...',
        options: [
          { label: '$G$ has no proof \u2014 contradiction with consistency', correct: true },
          { label: '$G$ is true', correct: false }
        ]
      },
      {
        premise: 'So $G$ is NOT provable. But that is exactly what $G$ claims. So $G$ is...',
        options: [
          { label: 'True but unprovable \u2014 $S$ is incomplete', correct: true },
          { label: 'False and unprovable', correct: false }
        ]
      },
      {
        premise: 'This means any consistent system containing arithmetic...',
        options: [
          { label: 'Has true statements it cannot prove', correct: true },
          { label: 'Is necessarily inconsistent', correct: false }
        ]
      }
    ],
    successMsg: 'You have traced the incompleteness theorem. No consistent system escapes.',
    hints: [
      '$G$ is carefully constructed so its meaning is about its own provability, not its truth.',
      'If $S$ is consistent, it cannot prove false statements \u2014 so the "provable" case fails.',
      'Incompleteness is not about our ignorance. It is a structural limitation of formal systems.'
    ]
  }
}

// ---------------------------------------------------------------------------
// Bridge Section
// ---------------------------------------------------------------------------

const bridgeSection = {
  type: 'bridge',
  html: `
    <h2>The Blind Spot Within</h2>
    <p>
      Now map it onto the mind. Formal system \u2192 your brain. Statements
      \u2192 thoughts. Proofs \u2192 things you can access through
      introspection. Godel tells us: there are truths about your experience
      that your introspective system cannot reach. Not because you are not
      smart enough \u2014 because of the <strong>structure</strong> of
      self-reference.
    </p>
    <p>
      Your mind is powerful enough to model arithmetic. It can represent
      its own states as thoughts. It can reason about its own reasoning.
      And therefore \u2014 by the inexorable logic of Godel's proof \u2014
      there exist truths about your own mind that you cannot, even in
      principle, derive from within.
    </p>
    <p>
      The blind spot is not an accident. It is a <em>theorem</em>. Every
      sufficiently powerful system that looks inward will find a horizon it
      cannot see past. The question that haunts us now is: what lives on
      the other side of that horizon? And is consciousness itself one of
      those unprovable truths \u2014 real, undeniable, yet forever beyond
      the reach of any formal account we could give of it?
    </p>
  `
}

// ---------------------------------------------------------------------------
// Chapter Export
// ---------------------------------------------------------------------------

const chapter = {
  id: 'ch05',
  title: 'The Limit',
  subtitle: 'Godel',
  theme: {
    accent: '#ffaa00',
    bg: '#0a0805'
  },
  heroImage: '../images/ch05.png',
  sections: [
    introSection,
    quiz1,
    godelNumberingSection,
    quiz2,
    keyMoveSection,
    twoCasesSection,
    quiz3,
    conclusionSection,
    secondTheoremSection,
    quiz4,
    { type: 'visual', render: renderGodelVisual },
    exerciseSection,
    bridgeSection
  ],
  onEnter({ main }) {
    // Visual self-initializes via its render function
  },
  onExit() {
    const viz = document.querySelector('.visual-section')
    if (viz && viz._cleanup) {
      viz._cleanup()
    }
  }
}

export default chapter
