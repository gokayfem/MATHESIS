// ch12-information.js — The Measure: Information Theory

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  hitTest, lerp, withAlpha, dist, randomInRange, easeInOut,
  lerpColor
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const ACCENT = '#dddddd'
const BG = '#0a0a0a'

function shannonEntropy(probs) {
  return probs.reduce((sum, p) => {
    if (p <= 0) return sum
    return sum - p * Math.log2(p)
  }, 0)
}

function normalizeProbs(values) {
  const total = values.reduce((s, v) => s + v, 0)
  if (total <= 0) return values.map(() => 1 / values.length)
  return values.map(v => v / total)
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

// ---------------------------------------------------------------------------
// Content Sections
// ---------------------------------------------------------------------------

const introSection = {
  type: 'content',
  html: `
    <h2>Surprise Made Precise</h2>
    <p>
      Information is surprise made precise. In 1948, Claude Shannon published
      "A Mathematical Theory of Communication," and in doing so, he
      transformed a vague intuition &mdash; that some messages carry more
      "information" than others &mdash; into a rigorous mathematical
      framework that would reshape the modern world.
    </p>
    <p>
      Shannon's key insight was radical in its simplicity: <em>information
      is the reduction of uncertainty</em>. Before you receive a message,
      there are many possible states the world could be in. After the
      message arrives, some possibilities have been eliminated. The amount
      of information in the message equals the amount of uncertainty it
      destroys.
    </p>
    <p>
      A message that tells you something you already knew carries no
      information. "The sun will rise tomorrow" is near-zero information.
      "A magnitude-9 earthquake just struck Kansas" is high information
      &mdash; it was deeply unexpected. Information, in Shannon's
      framework, has nothing to do with meaning, truth, or importance.
      It is purely about the <strong>structure of uncertainty</strong>.
    </p>
  `
}

const entropySection = {
  type: 'content',
  html: `
    <h2>Shannon Entropy</h2>
    <p>
      The centerpiece of information theory is <strong>entropy</strong>,
      denoted $H$. For a random variable $X$ with possible outcomes
      $x_1, x_2, \\ldots, x_n$ occurring with probabilities
      $p_1, p_2, \\ldots, p_n$, the entropy is:
    </p>
    <p>
      $$H(X) = -\\sum_{i=1}^{n} p_i \\log_2 p_i$$
    </p>
    <p>
      Entropy reaches its <strong>maximum</strong> when all outcomes are
      equally likely. For $n$ outcomes, the maximum is $\\log_2 n$ bits.
      This is the state of greatest uncertainty &mdash; you have no
      reason to predict one outcome over another.
    </p>
    <p>
      Entropy equals <strong>zero</strong> when one outcome has probability
      1 and all others have probability 0. There is no uncertainty at all
      &mdash; you know exactly what will happen. Every intermediate
      distribution falls somewhere between these extremes.
    </p>
    <p>
      The unit is the <strong>bit</strong>, because $\\log_2$ is the
      logarithm base 2. One bit is the information gained from a single
      fair coin flip &mdash; the resolution of one binary uncertainty.
    </p>
  `
}

const mutualInfoSection = {
  type: 'content',
  html: `
    <h2>Mutual Information</h2>
    <p>
      Entropy measures the uncertainty of a single variable. But the most
      interesting questions involve <em>relationships</em> between
      variables. How much does knowing $X$ tell you about $Y$?
    </p>
    <p>
      The answer is <strong>mutual information</strong>:
    </p>
    <p>
      $$I(X; Y) = H(X) + H(Y) - H(X, Y)$$
    </p>
    <p>
      Here $H(X, Y)$ is the <em>joint entropy</em> of $X$ and $Y$
      together. Mutual information measures the overlap &mdash; the
      shared uncertainty between two variables. If $X$ and $Y$ are
      independent, $I(X; Y) = 0$: knowing one tells you nothing about
      the other. If $X$ fully determines $Y$, then $I(X; Y) = H(Y)$:
      knowing $X$ resolves all uncertainty about $Y$.
    </p>
    <p>
      Mutual information is symmetric: $I(X; Y) = I(Y; X)$. It is always
      non-negative. And it captures a notion of <em>statistical
      dependence</em> that is far more general than correlation &mdash; it
      detects any kind of relationship, linear or nonlinear.
    </p>
  `
}

const bitSection = {
  type: 'content',
  html: `
    <h2>The Bit</h2>
    <p>
      The <strong>bit</strong> is the atom of information. A fair coin
      flip produces exactly 1 bit of information: before the flip, two
      equally likely outcomes; after the flip, one is selected. One binary
      decision resolved.
    </p>
    <p>
      A loaded coin that lands heads 90% of the time produces
      $H = -0.9 \\log_2 0.9 - 0.1 \\log_2 0.1 \\approx 0.47$ bits per
      flip. Less surprise, less information. The outcome is mostly
      predictable.
    </p>
    <p>
      A fair six-sided die produces $\\log_2 6 \\approx 2.58$ bits per
      roll. A fair eight-sided die: $\\log_2 8 = 3$ bits exactly. The
      more possible outcomes, the more information each observation
      carries &mdash; provided the outcomes are equally likely.
    </p>
    <p>
      This logarithmic measure has a beautiful property: information is
      <strong>additive</strong>. Two independent coin flips carry
      $1 + 1 = 2$ bits. A coin flip followed by a die roll carries
      $1 + 2.58 = 3.58$ bits. Independent sources of uncertainty
      combine by simple addition.
    </p>
  `
}

const physicsSection = {
  type: 'content',
  html: `
    <h2>Information and Physics</h2>
    <p>
      Shannon's theory revealed deep connections between information and
      the physical world. <strong>Data compression</strong> shows that no
      lossless encoding can reduce a message below its entropy &mdash;
      entropy sets the absolute floor on how compactly information can be
      represented.
    </p>
    <p>
      <strong>Channel capacity</strong> (the Shannon limit) determines the
      maximum rate at which information can be reliably transmitted over a
      noisy channel. Every communication system, from fiber optics to
      neural synapses, is bounded by this limit.
    </p>
    <p>
      Most provocatively, <strong>Landauer's principle</strong> connects
      information to thermodynamics: erasing one bit of information
      necessarily dissipates at least $kT \\ln 2$ joules of energy, where
      $k$ is Boltzmann's constant and $T$ is temperature. Information is
      not abstract &mdash; it is physical. Erasing a memory generates
      heat. Computation has a thermodynamic cost.
    </p>
    <p>
      This means the universe itself is, in some deep sense, an
      information-processing system. The laws of physics constrain not
      just matter and energy, but information itself.
    </p>
  `
}

const structureSection = {
  type: 'content',
  html: `
    <h2>The Structure of Uncertainty</h2>
    <p>
      Information is not about <em>meaning</em>. Shannon was emphatic
      about this: "The semantic aspects of communication are irrelevant
      to the engineering problem." A message saying "the cat is on the
      mat" and a random string of the same length carry similar amounts
      of information in Shannon's sense &mdash; the random string might
      even carry more, because it is less compressible.
    </p>
    <p>
      This deliberate blindness to meaning is both the theory's great
      strength and its limitation. It lets us reason about communication,
      compression, and computation with mathematical precision. But it
      leaves open the deepest question: what makes some information
      <em>meaningful</em>?
    </p>
    <p>
      To answer that, we need to go beyond raw information. We need to
      understand how information is <strong>structured</strong>, how parts
      relate to wholes, how the pieces of a system inform each other.
      Shannon gave us the measure. The next step is to ask: what happens
      when information is not merely transmitted, but <em>integrated</em>?
    </p>
  `
}

// ---------------------------------------------------------------------------
// Visual Section — Interactive Entropy Calculator
// ---------------------------------------------------------------------------

function renderEntropyVisual(container) {
  const { canvas, ctx, width, height } = createCanvas(container, { height: 440 })

  const NUM_OUTCOMES = 4
  const BAR_WIDTH = 50
  const BAR_GAP = 30
  const BAR_MAX_HEIGHT = 200
  const BAR_Y_BOTTOM = height - 80
  const BAR_Y_TOP = BAR_Y_BOTTOM - BAR_MAX_HEIGHT

  const totalBarsWidth = NUM_OUTCOMES * BAR_WIDTH + (NUM_OUTCOMES - 1) * BAR_GAP
  const barsStartX = (width - totalBarsWidth) / 2

  let rawValues = Array.from({ length: NUM_OUTCOMES }, () => 1)
  let dragBarIdx = -1
  let animId = null

  const bgParticles = Array.from({ length: 25 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.1, 0.1),
    vy: randomInRange(-0.1, 0.1),
    r: randomInRange(1, 2),
    alpha: randomInRange(0.03, 0.08)
  }))

  function getBarRect(i) {
    const probs = normalizeProbs(rawValues)
    const barHeight = probs[i] * BAR_MAX_HEIGHT
    const x = barsStartX + i * (BAR_WIDTH + BAR_GAP)
    return {
      x,
      y: BAR_Y_BOTTOM - barHeight,
      w: BAR_WIDTH,
      h: barHeight,
      prob: probs[i]
    }
  }

  function drawGauge(entropy, maxEntropy) {
    const gaugeX = width - 60
    const gaugeTop = 60
    const gaugeBottom = BAR_Y_BOTTOM
    const gaugeHeight = gaugeBottom - gaugeTop
    const fillRatio = maxEntropy > 0 ? entropy / maxEntropy : 0

    ctx.save()

    ctx.strokeStyle = withAlpha(ACCENT, 0.3)
    ctx.lineWidth = 2
    ctx.strokeRect(gaugeX - 12, gaugeTop, 24, gaugeHeight)

    const fillH = fillRatio * gaugeHeight
    const barColor = lerpColor('#333333', '#ffffff', fillRatio)
    ctx.fillStyle = withAlpha(barColor, 0.7)
    ctx.fillRect(gaugeX - 10, gaugeBottom - fillH, 20, fillH)

    drawGlow(ctx, gaugeX, gaugeBottom - fillH, 20, barColor, 0.4)

    ctx.fillStyle = withAlpha('#ffffff', 0.6)
    ctx.font = '11px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('H(X)', gaugeX, gaugeTop - 10)

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 14px system-ui, sans-serif'
    ctx.fillText(entropy.toFixed(2), gaugeX, gaugeBottom + 20)
    ctx.fillStyle = withAlpha('#ffffff', 0.5)
    ctx.font = '11px system-ui, sans-serif'
    ctx.fillText('bits', gaugeX, gaugeBottom + 34)

    ctx.restore()
  }

  function getEntropyLabel(entropy, maxEntropy) {
    const ratio = maxEntropy > 0 ? entropy / maxEntropy : 0
    if (ratio > 0.95) return 'Maximum Uncertainty'
    if (ratio < 0.05) return 'Complete Certainty'
    if (ratio > 0.7) return 'High Uncertainty'
    if (ratio < 0.3) return 'Low Uncertainty'
    return 'Moderate Uncertainty'
  }

  function draw() {
    clearCanvas(ctx, width, height, BG)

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

    const probs = normalizeProbs(rawValues)
    const entropy = shannonEntropy(probs)
    const maxEntropy = Math.log2(NUM_OUTCOMES)

    for (let i = 0; i < NUM_OUTCOMES; i++) {
      const bar = getBarRect(i)
      const intensity = bar.prob
      const barColor = lerpColor('#3344aa', '#ffffff', intensity)

      ctx.fillStyle = withAlpha(barColor, 0.15)
      ctx.fillRect(bar.x, BAR_Y_TOP, bar.w, BAR_MAX_HEIGHT)

      ctx.fillStyle = withAlpha(barColor, 0.7)
      ctx.fillRect(bar.x, bar.y, bar.w, bar.h)

      drawGlow(ctx, bar.x + bar.w / 2, bar.y, 30, barColor, 0.3)

      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 13px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(
        (bar.prob * 100).toFixed(0) + '%',
        bar.x + bar.w / 2,
        bar.y - 8
      )

      ctx.fillStyle = withAlpha('#ffffff', 0.5)
      ctx.font = '12px system-ui, sans-serif'
      ctx.fillText(
        `x\u2080${i + 1}`,
        bar.x + bar.w / 2,
        BAR_Y_BOTTOM + 18
      )
    }

    drawGauge(entropy, maxEntropy)

    const label = getEntropyLabel(entropy, maxEntropy)
    ctx.save()
    ctx.fillStyle = withAlpha('#ffffff', 0.8)
    ctx.font = '16px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, width / 2, 30)

    ctx.fillStyle = withAlpha('#ffffff', 0.45)
    ctx.font = '13px system-ui, sans-serif'
    ctx.fillText(
      `H(X) = -\u03A3 p\u1D62 log\u2082 p\u1D62 = ${entropy.toFixed(3)} bits`,
      width / 2,
      54
    )

    ctx.fillStyle = withAlpha('#ffffff', 0.3)
    ctx.font = '12px system-ui, sans-serif'
    ctx.fillText(
      'Drag bars up/down to adjust probabilities',
      width / 2,
      height - 14
    )
    ctx.restore()

    animId = requestAnimationFrame(draw)
  }

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { mx: clientX - rect.left, my: clientY - rect.top }
  }

  function findBarAtX(mx) {
    for (let i = 0; i < NUM_OUTCOMES; i++) {
      const bx = barsStartX + i * (BAR_WIDTH + BAR_GAP)
      if (mx >= bx && mx <= bx + BAR_WIDTH) return i
    }
    return -1
  }

  function updateBarFromY(idx, my) {
    const barHeight = clamp(BAR_Y_BOTTOM - my, 5, BAR_MAX_HEIGHT)
    const newVal = barHeight / BAR_MAX_HEIGHT
    rawValues = rawValues.map((v, i) =>
      i === idx ? Math.max(0.01, newVal) : v
    )
  }

  canvas.addEventListener('mousedown', e => {
    const { mx, my } = getCanvasPos(e)
    dragBarIdx = findBarAtX(mx)
    if (dragBarIdx >= 0) updateBarFromY(dragBarIdx, my)
  })

  canvas.addEventListener('mousemove', e => {
    if (dragBarIdx < 0) return
    const { mx, my } = getCanvasPos(e)
    updateBarFromY(dragBarIdx, my)
  })

  canvas.addEventListener('mouseup', () => { dragBarIdx = -1 })
  canvas.addEventListener('mouseleave', () => { dragBarIdx = -1 })

  canvas.addEventListener('touchstart', e => {
    e.preventDefault()
    const { mx, my } = getCanvasPos(e)
    dragBarIdx = findBarAtX(mx)
    if (dragBarIdx >= 0) updateBarFromY(dragBarIdx, my)
  }, { passive: false })

  canvas.addEventListener('touchmove', e => {
    if (dragBarIdx < 0) return
    e.preventDefault()
    const { mx, my } = getCanvasPos(e)
    updateBarFromY(dragBarIdx, my)
  }, { passive: false })

  canvas.addEventListener('touchend', () => { dragBarIdx = -1 })

  // Preset buttons
  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  const presets = [
    { label: 'Uniform', values: [1, 1, 1, 1] },
    { label: 'Certain', values: [100, 0.01, 0.01, 0.01] },
    { label: 'Skewed', values: [5, 3, 1.5, 0.5] }
  ]

  for (const preset of presets) {
    const btn = document.createElement('button')
    btn.className = 'viz-btn'
    btn.textContent = preset.label
    btn.style.cssText = `
      padding:8px 16px;border:1px solid ${ACCENT};background:transparent;
      color:${ACCENT};border-radius:4px;cursor:pointer;font-size:14px;
      transition:background 0.2s;
    `
    btn.addEventListener('mouseenter', () => {
      btn.style.background = withAlpha(ACCENT, 0.12)
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'transparent'
    })
    btn.addEventListener('click', () => {
      rawValues = [...preset.values]
    })
    btnRow.appendChild(btn)
  }

  container.appendChild(btnRow)

  animId = requestAnimationFrame(draw)

  canvas._cleanup = () => {
    if (animId) cancelAnimationFrame(animId)
  }
}

// ---------------------------------------------------------------------------
// Exercise
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch12-entropy-calc',
    type: 'multiple-choice',
    title: 'Entropy of a Fair Die',
    prompt: `
      <p>A fair 8-sided die has entropy...</p>
    `,
    options: [
      { label: '$\\log_2 8 = 3$ bits', correct: true },
      { label: '$8$ bits', correct: false },
      { label: '$\\log_2 2 = 1$ bit', correct: false },
      { label: '$0$ bits \u2014 we know it is a die', correct: false }
    ],
    successMsg: 'Correct. A fair 8-sided die has 8 equally likely outcomes, so the entropy is log\u2082(8) = 3 bits. Each roll resolves 3 binary decisions worth of uncertainty.',
    failMsg: 'Remember: for a fair n-sided die, all outcomes are equally likely, so entropy = log\u2082(n).',
    hints: [
      'Entropy is maximized when all outcomes are equally likely.',
      'For n equally likely outcomes, H = log\u2082(n).',
      'Each "bit" represents one binary (yes/no) distinction.'
    ]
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
        If consciousness carries information, how much? When you see a red
        rose, your brain distinguishes that specific experience from the
        vast space of all possible experiences. The entropy of your
        conscious state at any moment reflects the richness of that
        distinction. More entropy &mdash; more possible states &mdash;
        richer experience.
      </p>
      <p>
        But raw information is not enough. A hard drive stores terabytes
        of data with high entropy, yet it is not conscious. A camera sensor
        processes millions of bits per second, yet it experiences nothing.
        The missing ingredient is not the <em>quantity</em> of information
        but its <em>structure</em>. We need something more: not just
        information, but <strong>integration</strong>...
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Quiz Exercises
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch12-q1',
    type: 'multiple-choice',
    title: 'What Is Information?',
    prompt: '<p>According to Shannon\\'s framework, information is fundamentally...</p>',
    options: [
      {
        label: 'The reduction of uncertainty',
        correct: true,
        feedback: 'Shannon defined information as the amount of uncertainty a message resolves.'
      },
      {
        label: 'The meaning or semantics of a message',
        correct: false,
        feedback: 'Shannon explicitly excluded meaning: "The semantic aspects of communication are irrelevant to the engineering problem."'
      },
      {
        label: 'The physical size of a message',
        correct: false,
        feedback: 'A long message can carry little information (if predictable), and a short message can carry much information (if surprising).'
      },
      {
        label: 'The truth value of a statement',
        correct: false,
        feedback: 'Information theory does not distinguish true from false. It measures surprise, not truth.'
      }
    ],
    successMsg: 'Correct! Shannon\\'s key insight: information = reduction of uncertainty. A message that tells you something unexpected carries more information than one that confirms what you already knew.',
    hints: [
      'Shannon\\'s theory deliberately ignores meaning, truth, and importance.',
      'Think about what changes when you receive a message — your uncertainty about the world.'
    ]
  }
}

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch12-q2',
    type: 'multiple-choice',
    title: 'Maximum Entropy',
    prompt: '<p>Shannon entropy $H(X) = -\\sum p_i \\log_2 p_i$ is maximized when...</p>',
    options: [
      {
        label: 'All outcomes are equally likely (uniform distribution)',
        correct: true,
        feedback: 'Maximum uncertainty = maximum entropy. When you have no reason to prefer any outcome, entropy is at its peak.'
      },
      {
        label: 'One outcome has probability 1',
        correct: false,
        feedback: 'This gives entropy = 0, the minimum. There is no uncertainty at all.'
      },
      {
        label: 'There are exactly 2 outcomes',
        correct: false,
        feedback: 'The number of outcomes affects the maximum possible entropy, but for any fixed number, uniformity maximizes it.'
      },
      {
        label: 'The probabilities form a geometric sequence',
        correct: false,
        feedback: 'A geometric (exponentially decreasing) distribution has less entropy than a uniform one.'
      }
    ],
    successMsg: 'Correct! Entropy is maximized by the uniform distribution. For n equally likely outcomes, H = log\u2082(n) bits. This is the state of greatest uncertainty \u2014 you have zero basis for prediction.',
    hints: [
      'Think about when you are MOST uncertain about the outcome.',
      'When all outcomes are equally likely, you have no information to favor any prediction.'
    ]
  }
}

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch12-q3',
    type: 'multiple-choice',
    title: 'Mutual Information',
    prompt: '<p>The mutual information $I(X; Y) = H(X) + H(Y) - H(X, Y)$ measures...</p>',
    options: [
      {
        label: 'How much knowing $X$ reduces your uncertainty about $Y$ (and vice versa)',
        correct: true,
        feedback: 'Mutual information captures the shared structure \u2014 the overlap in uncertainty between two variables.'
      },
      {
        label: 'The total entropy of $X$ and $Y$ combined',
        correct: false,
        feedback: 'That would be the joint entropy H(X, Y). Mutual information is the overlap, not the total.'
      },
      {
        label: 'The probability that $X = Y$',
        correct: false,
        feedback: 'Mutual information measures statistical dependence, not equality of values.'
      },
      {
        label: 'The difference in entropy between $X$ and $Y$',
        correct: false,
        feedback: 'That would be |H(X) - H(Y)|. Mutual information involves the joint entropy, not just individual entropies.'
      }
    ],
    successMsg: 'Correct! Mutual information is the shared uncertainty between X and Y. It is symmetric (I(X;Y) = I(Y;X)), always non-negative, and detects any kind of statistical dependence \u2014 not just linear correlation.',
    hints: [
      'Think of a Venn diagram: H(X) and H(Y) are the circles, H(X,Y) is the union. What is the intersection?',
      'I(X;Y) = 0 when X and Y are independent \u2014 knowing one tells you nothing about the other.'
    ]
  }
}

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch12-q4',
    type: 'drag-drop',
    title: 'Information and Physics',
    prompt: '<p>Match each concept to its description:</p>',
    targetLabel: 'Correct description',
    items: [
      { id: 'landauer', label: 'Landauer\\'s principle', correct: 'erase-heat' },
      { id: 'capacity', label: 'Channel capacity', correct: 'max-rate' },
      { id: 'compression', label: 'Data compression limit', correct: 'entropy-floor' },
      { id: 'bit', label: 'One bit', correct: 'coin-flip' }
    ],
    successMsg: 'Correct! Landauer\\'s principle: erasing a bit generates heat (kT ln 2). Channel capacity: max reliable transmission rate. Compression limit: entropy is the floor. One bit: information from a fair coin flip.',
    failMsg: 'Review: Landauer connects erasure to heat, channel capacity is the maximum reliable rate, entropy sets the compression floor, and one bit is one binary decision.'
  }
}

// ---------------------------------------------------------------------------
// Chapter Export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch12',
  title: 'The Measure',
  subtitle: 'Information Theory',
  theme: {
    accent: '#dddddd',
    bg: '#0a0a0a'
  },
  heroImage: '../images/ch12.png',
  sections: [
    introSection,
    quiz1,
    entropySection,
    quiz2,
    mutualInfoSection,
    quiz3,
    bitSection,
    { type: 'visual', render: renderEntropyVisual },
    physicsSection,
    quiz4,
    structureSection,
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
