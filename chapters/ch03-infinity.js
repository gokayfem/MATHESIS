// ch03-infinity.js — Chapter 3: The Infinite (Cantor)

import {
  createCanvas, clearCanvas, drawGlow, drawParticle,
  withAlpha, lerp, randomInRange
} from '../js/canvas-utils.js'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ACCENT = '#9966ff'
const BG = '#050510'
const DIAG_COLOR = '#ff6644'
const FLIP_COLOR = '#00ff88'
const DIM_COLOR = '#334466'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function flipBit(bit) {
  return bit === 0 ? 1 : 0
}

function generateBinaryGrid(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.round(Math.random()))
  )
}

// ---------------------------------------------------------------------------
// Sections: Content
// ---------------------------------------------------------------------------

const introContent = {
  type: 'content',
  html: `
    <h2>The Sizes of Infinity</h2>
    <p>
      We learned that a bijection between two sets means they have the same
      size. For finite sets, this is obvious: $\\{a, b, c\\}$ has three elements
      and so does $\\{1, 2, 3\\}$, and we can pair them up. But what happens
      when sets are infinite?
    </p>
    <p>
      In the late 19th century, <strong>Georg Cantor</strong> asked a question
      that shattered the mathematical world: are all infinities the same size?
    </p>
    <p>
      The answer is no. There are <em>different sizes of infinity</em>, and the
      proof is one of the most beautiful arguments ever conceived. To understand
      it, we first need to be precise about what "same size" means for infinite
      sets.
    </p>
    <p>
      <strong>Definition:</strong> Two sets have the same <strong>cardinality</strong>
      if and only if there exists a bijection between them. A set is
      <strong>countably infinite</strong> if it has the same cardinality as $\\mathbb{N}$,
      the natural numbers $\\{0, 1, 2, 3, \\ldots\\}$.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Cardinality and Bijection
// ---------------------------------------------------------------------------

const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch03-q1',
    type: 'multiple-choice',
    title: 'Same Size Means...',
    prompt: `
      <p>Two sets $A$ and $B$ have the same cardinality if and only if...</p>
    `,
    options: [
      {
        label: 'There exists a bijection $f : A \\to B$',
        correct: true,
        feedback: 'A bijection pairs every element of A with a unique element of B and vice versa.'
      },
      {
        label: 'Both sets are infinite',
        correct: false,
        feedback: 'Two infinite sets can have different cardinalities (e.g., \u2115 vs \u211D).'
      },
      {
        label: 'One is a subset of the other',
        correct: false,
        feedback: 'The even numbers are a proper subset of \u2115 yet have the same cardinality.'
      },
      {
        label: 'They share at least one element',
        correct: false,
        feedback: 'Sharing elements is neither necessary nor sufficient for equal cardinality.'
      }
    ],
    successMsg: 'Correct! Cardinality is defined entirely through the existence of bijections.',
    hints: [
      'A bijection is both injective and surjective.',
      'Even for infinite sets, the definition is the same: a perfect one-to-one pairing.'
    ]
  }
}

const countableContent = {
  type: 'content',
  html: `
    <h2>Countable Surprises</h2>
    <p>
      Infinity defies intuition. Consider the even numbers
      $E = \\{0, 2, 4, 6, \\ldots\\}$. Surely there are fewer even numbers than
      natural numbers &mdash; after all, $E$ is a proper subset of $\\mathbb{N}$.
      But define $f : \\mathbb{N} \\to E$ by $f(n) = 2n$. This is a bijection.
      Therefore $|\\mathbb{N}| = |E|$.
    </p>
    <p>
      An infinite set can be the same size as a proper part of itself. This is
      not a paradox; it is the <em>defining property</em> of infinity
      (Dedekind's definition).
    </p>
    <h3>The Rationals Are Countable</h3>
    <p>
      What about the rational numbers $\\mathbb{Q}$? There are infinitely many
      rationals between any two integers, so $\\mathbb{Q}$ seems much larger
      than $\\mathbb{N}$. Yet Cantor proved that $\\mathbb{Q}$ is countable by
      constructing a clever zigzag enumeration through a grid of fractions:
    </p>
    <p>
      Arrange all positive fractions $\\frac{p}{q}$ in a grid with $p$ along rows
      and $q$ along columns. Then traverse the grid diagonally, skipping
      fractions that simplify to ones already counted. Every rational is
      eventually reached. A bijection with $\\mathbb{N}$ exists.
    </p>
    <p>
      So the integers, the even numbers, and the rationals are all the same
      size of infinity: $\\aleph_0$ (aleph-null), the smallest infinite
      cardinal. Is every infinite set countable?
    </p>
  `
}

// ---------------------------------------------------------------------------
// Quiz: Countable Sets
// ---------------------------------------------------------------------------

const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch03-q2',
    type: 'multiple-choice',
    title: 'Which Is Countably Infinite?',
    prompt: `
      <p>Which of the following sets is countably infinite (same cardinality as $\\mathbb{N}$)?</p>
    `,
    options: [
      {
        label: 'The rational numbers $\\mathbb{Q}$',
        correct: true,
        feedback: 'Cantor\u2019s zigzag enumeration proves \u211A is countable.'
      },
      {
        label: 'The real numbers $\\mathbb{R}$',
        correct: false,
        feedback: 'The diagonal argument proves \u211D is uncountable \u2014 strictly larger than \u2115.'
      },
      {
        label: 'The power set $\\mathcal{P}(\\mathbb{N})$',
        correct: false,
        feedback: 'Cantor\u2019s theorem: the power set of any set is strictly larger.'
      },
      {
        label: 'The set of all functions $\\mathbb{N} \\to \\{0, 1\\}$',
        correct: false,
        feedback: 'This set has the same cardinality as \u211D (via binary expansions).'
      }
    ],
    successMsg: 'Correct! Despite seeming larger, \u211A can be put in bijection with \u2115 via Cantor\u2019s enumeration.',
    hints: [
      'Countable means there exists a bijection with \u2115.',
      'The rationals can be listed by zigzagging through a grid of fractions.'
    ]
  }
}

const diagonalContent = {
  type: 'content',
  html: `
    <h2>Cantor's Diagonal Argument</h2>
    <p>
      Cantor proved that the answer is <strong>no</strong>. The set of real numbers
      $\\mathbb{R}$ is <em>uncountably</em> infinite &mdash; strictly larger than
      $\\mathbb{N}$.
    </p>
    <p>
      The proof works by contradiction. Suppose someone claims to have listed
      <em>all</em> real numbers between 0 and 1 as infinite binary sequences:
    </p>
    <p>
      $$r_1 = 0.\\mathbf{d_{11}}\\, d_{12}\\, d_{13}\\, d_{14}\\, \\ldots$$
      $$r_2 = 0.d_{21}\\, \\mathbf{d_{22}}\\, d_{23}\\, d_{24}\\, \\ldots$$
      $$r_3 = 0.d_{31}\\, d_{32}\\, \\mathbf{d_{33}}\\, d_{34}\\, \\ldots$$
      $$r_4 = 0.d_{41}\\, d_{42}\\, d_{43}\\, \\mathbf{d_{44}}\\, \\ldots$$
      $$\\vdots$$
    </p>
    <p>
      Now construct a new number $s$ by looking at the <strong>diagonal</strong>
      &mdash; the $n$-th digit of the $n$-th number &mdash; and <em>flipping</em>
      each digit:
    </p>
    <p>$$s_n = 1 - d_{nn}$$</p>
    <p>
      The number $s$ differs from $r_1$ in the first digit, from $r_2$ in
      the second digit, from $r_n$ in the $n$-th digit. So $s$ is not equal
      to <em>any</em> number in the list. But $s$ is a valid real number
      between 0 and 1. Contradiction: the list was not complete.
    </p>
    <p>
      Therefore no enumeration of the reals can exist. The reals are
      <strong>uncountable</strong>. The infinity of $\\mathbb{R}$ is strictly
      greater than the infinity of $\\mathbb{N}$.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Interactive Visual — Diagonal Animation
// ---------------------------------------------------------------------------

function renderDiagonalVisual(container) {
  const GRID_SIZE = 8
  const CELL_SIZE = 44
  const PADDING_LEFT = 80
  const PADDING_TOP = 70
  const TOTAL_W = PADDING_LEFT + GRID_SIZE * CELL_SIZE + 120
  const TOTAL_H = PADDING_TOP + GRID_SIZE * CELL_SIZE + 80

  const { canvas, ctx, width, height } = createCanvas(container, {
    width: Math.min(TOTAL_W, 640),
    height: Math.min(TOTAL_H, 520)
  })

  const scale = Math.min(width / TOTAL_W, height / TOTAL_H, 1)
  const offsetX = (width - TOTAL_W * scale) / 2
  const offsetY = (height - TOTAL_H * scale) / 2

  const grid = generateBinaryGrid(GRID_SIZE, GRID_SIZE)
  const antiDiag = grid.map((row, i) => flipBit(row[i]))

  let animProgress = 0
  let animating = false
  let animDone = false
  let animId = null

  let bgParticles = Array.from({ length: 25 }, () => ({
    x: randomInRange(0, width),
    y: randomInRange(0, height),
    vx: randomInRange(-0.1, 0.1),
    vy: randomInRange(-0.1, 0.1),
    r: randomInRange(1, 2),
    alpha: randomInRange(0.03, 0.08)
  }))

  function cellX(col) { return (PADDING_LEFT + col * CELL_SIZE + CELL_SIZE / 2) * scale + offsetX }
  function cellY(row) { return (PADDING_TOP + row * CELL_SIZE + CELL_SIZE / 2) * scale + offsetY }
  function cellR() { return CELL_SIZE * 0.38 * scale }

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

    const revealedCount = animating
      ? Math.min(Math.floor(animProgress), GRID_SIZE)
      : (animDone ? GRID_SIZE : 0)

    // Row labels
    ctx.fillStyle = withAlpha(ACCENT, 0.5)
    ctx.font = `${13 * scale}px Georgia, serif`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let r = 0; r < GRID_SIZE; r++) {
      const label = `r${r + 1}`
      ctx.fillStyle = withAlpha(ACCENT, 0.5)
      ctx.fillText(`r${r + 1}`, (PADDING_LEFT - 12) * scale + offsetX, cellY(r))
    }

    // Grid cells
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cx = cellX(c)
        const cy = cellY(r)
        const isDiag = r === c
        const isRevealed = isDiag && r < revealedCount

        let cellColor = withAlpha(ACCENT, 0.15)
        let textColor = withAlpha('#ffffff', 0.7)

        if (isDiag && !isRevealed && !animDone) {
          cellColor = withAlpha(DIAG_COLOR, 0.25)
          textColor = DIAG_COLOR
        }

        if (isRevealed) {
          cellColor = withAlpha(DIAG_COLOR, 0.35)
          textColor = DIAG_COLOR
        }

        // Cell background
        ctx.fillStyle = cellColor
        ctx.beginPath()
        ctx.arc(cx, cy, cellR(), 0, Math.PI * 2)
        ctx.fill()

        // Cell digit
        ctx.fillStyle = textColor
        ctx.font = `bold ${15 * scale}px monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(grid[r][c]), cx, cy)
      }
    }

    // Anti-diagonal column
    if (revealedCount > 0) {
      const adX = cellX(GRID_SIZE) + 30 * scale
      ctx.fillStyle = withAlpha(FLIP_COLOR, 0.7)
      ctx.font = `${13 * scale}px Georgia, serif`
      ctx.textAlign = 'center'
      ctx.fillText('s =', adX, cellY(0) - 30 * scale)

      for (let i = 0; i < revealedCount; i++) {
        const cy = cellY(i)

        // Highlight connection from diagonal to anti-diagonal
        ctx.strokeStyle = withAlpha(FLIP_COLOR, 0.2)
        ctx.lineWidth = 1
        ctx.setLineDash([3, 3])
        ctx.beginPath()
        ctx.moveTo(cellX(i) + cellR() + 2, cellY(i))
        ctx.lineTo(adX - 14 * scale, cy)
        ctx.stroke()
        ctx.setLineDash([])

        // Anti-diagonal cell
        drawGlow(ctx, adX, cy, cellR() * 1.5, FLIP_COLOR, 0.3)
        ctx.fillStyle = withAlpha(FLIP_COLOR, 0.25)
        ctx.beginPath()
        ctx.arc(adX, cy, cellR(), 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = FLIP_COLOR
        ctx.font = `bold ${15 * scale}px monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(antiDiag[i]), adX, cy)
      }
    }

    // Title
    ctx.fillStyle = '#ffffff'
    ctx.font = `${14 * scale}px system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.fillText(
      animDone
        ? 's differs from every row. It cannot be in the list.'
        : 'Enumeration of real numbers as binary sequences',
      width / 2, 24 * scale + offsetY
    )

    // Progress animation
    if (animating) {
      animProgress += 0.025
      if (animProgress >= GRID_SIZE) {
        animating = false
        animDone = true
      }
    }

    animId = requestAnimationFrame(draw)
  }

  // Buttons
  const btnRow = document.createElement('div')
  btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;'

  const playBtn = document.createElement('button')
  playBtn.textContent = 'Run Diagonal Argument'
  playBtn.className = 'viz-btn'
  playBtn.style.cssText = `
    padding:8px 20px;border:1px solid ${ACCENT};background:transparent;
    color:${ACCENT};border-radius:4px;cursor:pointer;font-size:14px;
    transition:background 0.2s;
  `
  playBtn.addEventListener('mouseenter', () => {
    playBtn.style.background = withAlpha(ACCENT, 0.15)
  })
  playBtn.addEventListener('mouseleave', () => {
    playBtn.style.background = 'transparent'
  })
  playBtn.addEventListener('click', () => {
    animProgress = 0
    animating = true
    animDone = false
  })

  const resetBtn = document.createElement('button')
  resetBtn.textContent = 'New Grid'
  resetBtn.className = 'viz-btn'
  resetBtn.style.cssText = `
    padding:8px 20px;border:1px solid #ff6666;background:transparent;
    color:#ff6666;border-radius:4px;cursor:pointer;font-size:14px;
    transition:background 0.2s;
  `
  resetBtn.addEventListener('click', () => {
    const newGrid = generateBinaryGrid(GRID_SIZE, GRID_SIZE)
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        grid[r][c] = newGrid[r][c]
      }
      antiDiag[r] = flipBit(newGrid[r][r])
    }
    animProgress = 0
    animating = false
    animDone = false
  })

  btnRow.appendChild(playBtn)
  btnRow.appendChild(resetBtn)
  container.appendChild(btnRow)

  const hint = document.createElement('p')
  hint.style.cssText = 'text-align:center;color:#aaa;font-size:13px;margin-top:8px;'
  hint.textContent = 'Each diagonal digit (red) is flipped to build s (green). s differs from every row.'
  container.appendChild(hint)

  animId = requestAnimationFrame(draw)
  canvas._cleanup = () => { if (animId) cancelAnimationFrame(animId) }
}

const visualSection = {
  type: 'visual',
  render: renderDiagonalVisual
}

// ---------------------------------------------------------------------------
// Section: More content — Power set theorem
// ---------------------------------------------------------------------------

const powerSetContent = {
  type: 'content',
  html: `
    <h2>Cantor's Theorem: $|\\mathcal{P}(A)| > |A|$</h2>
    <p>
      The diagonal argument is a special case of a much more general result.
      <strong>Cantor's Theorem</strong> states that for <em>any</em> set $A$,
      the power set $\\mathcal{P}(A)$ is strictly larger than $A$:
    </p>
    <p>$$|\\mathcal{P}(A)| > |A|$$</p>
    <p>
      The proof is another diagonal construction. Suppose, for contradiction,
      that there is a surjection $f : A \\to \\mathcal{P}(A)$, meaning every
      subset of $A$ is $f(a)$ for some $a$. Now define:
    </p>
    <p>$$D = \\{a \\in A \\mid a \\notin f(a)\\}$$</p>
    <p>
      The set $D$ collects every element that is <em>not</em> a member of its own
      image. Since $f$ is supposed to be surjective, $D = f(d)$ for some
      $d \\in A$. Now ask: is $d \\in D$?
    </p>
    <p>
      If $d \\in D$, then by definition of $D$, $d \\notin f(d) = D$. Contradiction.
      If $d \\notin D$, then $d \\notin f(d)$, so by definition $d \\in D$.
      Contradiction again.
    </p>
    <p>
      Therefore no surjection from $A$ to $\\mathcal{P}(A)$ can exist, and
      $|\\mathcal{P}(A)| > |A|$ for every set. This means the hierarchy of
      infinities never ends: $|\\mathbb{N}| < |\\mathcal{P}(\\mathbb{N})| < |\\mathcal{P}(\\mathcal{P}(\\mathbb{N}))| < \\ldots$
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Exercise — Build the anti-diagonal
// ---------------------------------------------------------------------------

const exerciseSection = {
  type: 'exercise',
  config: {
    id: 'ch03-antidiagonal',
    type: 'build',
    title: 'Construct the Anti-Diagonal',
    prompt: `
      <p>Below is a 5&times;5 grid of binary digits representing an enumeration
      of five "real numbers." Click each <strong>diagonal</strong> cell to flip
      its digit, constructing the number $s$ that differs from every row.</p>
    `,
    initialHTML: (() => {
      const rows = 5
      const grid = [
        [1, 0, 1, 1, 0],
        [0, 1, 0, 0, 1],
        [1, 1, 0, 1, 0],
        [0, 0, 1, 1, 1],
        [1, 0, 0, 1, 0]
      ]
      let html = '<div class="diag-grid" style="display:inline-grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;">'
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < rows; c++) {
          const isDiag = r === c
          const val = grid[r][c]
          const bg = isDiag ? 'rgba(255,102,68,0.3)' : 'rgba(153,102,255,0.12)'
          const border = isDiag ? '2px solid #ff6644' : '1px solid rgba(153,102,255,0.3)'
          html += `<button class="diag-cell" data-row="${r}" data-col="${c}" data-val="${val}" data-flipped="false"
            style="width:48px;height:48px;background:${bg};border:${border};border-radius:6px;
            color:#fff;font-size:18px;font-family:monospace;cursor:${isDiag ? 'pointer' : 'default'};
            transition:background 0.2s,transform 0.15s;"
            ${isDiag ? '' : 'disabled'}>${val}</button>`
        }
      }
      html += '</div>'
      html += '<p style="text-align:center;margin-top:10px;color:#aaa;font-size:13px;">Click the highlighted diagonal cells to flip them.</p>'
      return html
    })(),
    onPieceClick: null,
    validate(workspace) {
      const cells = workspace.querySelectorAll('.diag-cell')
      let allFlipped = true
      for (const cell of cells) {
        const r = parseInt(cell.dataset.row, 10)
        const c = parseInt(cell.dataset.col, 10)
        if (r === c) {
          if (cell.dataset.flipped !== 'true') {
            allFlipped = false
          }
        }
      }
      if (allFlipped) {
        return { correct: true, message: 'The number s now differs from every row. No list can contain all reals.' }
      }
      return { correct: false, message: 'Flip every diagonal cell. Each flip ensures s differs from that row.' }
    },
    hints: [
      'The diagonal consists of cells where row index equals column index.',
      'Flipping means: if the digit is 0, make it 1; if 1, make it 0.',
      'You need to flip all 5 diagonal cells to complete the anti-diagonal.'
    ]
  }
}

// Attach click handlers after the exercise is built
// We use a MutationObserver pattern via the visual render approach
const exerciseVisualSetup = {
  type: 'visual',
  render(container) {
    // Wait a tick for the exercise DOM to be ready, then attach handlers
    setTimeout(() => {
      const root = container.closest('.chapter-container') || container.parentElement
      const cells = root.querySelectorAll('.diag-cell[data-row]')
      for (const cell of cells) {
        const r = parseInt(cell.dataset.row, 10)
        const c = parseInt(cell.dataset.col, 10)
        if (r !== c) continue
        cell.addEventListener('click', () => {
          const currentVal = parseInt(cell.dataset.val, 10)
          const flipped = cell.dataset.flipped === 'true'
          if (flipped) return
          const newVal = flipBit(currentVal)
          cell.textContent = String(newVal)
          cell.dataset.val = String(newVal)
          cell.dataset.flipped = 'true'
          cell.style.background = 'rgba(0,255,136,0.3)'
          cell.style.borderColor = '#00ff88'
          cell.style.transform = 'scale(1.1)'
          setTimeout(() => { cell.style.transform = 'scale(1)' }, 200)
        })
      }
    }, 100)
  }
}

// ---------------------------------------------------------------------------
// Section: Philosophical implications
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Quiz: Cantor's Theorem
// ---------------------------------------------------------------------------

const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch03-q3',
    type: 'proof-step',
    title: "Cantor's Theorem",
    prompt: 'Walk through the proof that $|\\mathcal{P}(A)| > |A|$ for any set $A$.',
    steps: [
      {
        premise: 'Suppose for contradiction that a surjection $f : A \\to \\mathcal{P}(A)$ exists. Define:',
        options: [
          { label: '$D = \\{a \\in A : a \\notin f(a)\\}$', correct: true },
          { label: '$D = \\{a \\in A : a \\in f(a)\\}$', correct: false }
        ]
      },
      {
        premise: 'Since $f$ is surjective, $D = f(d)$ for some $d \\in A$. Now ask: is $d \\in D$? If $d \\in D$...',
        options: [
          { label: 'Then $d \\notin f(d) = D$ \u2014 contradiction', correct: true },
          { label: 'Then $d \\in f(d)$, which is consistent', correct: false }
        ]
      },
      {
        premise: 'If $d \\notin D$, then $d \\notin f(d)$, so by definition...',
        options: [
          { label: '$d \\in D$ \u2014 contradiction again. No surjection can exist.', correct: true },
          { label: '$d$ is not in any subset of $A$.', correct: false }
        ]
      }
    ],
    successMsg: 'Both cases contradict. The power set is always strictly larger than the original set.',
    hints: [
      'D collects elements that are NOT in their own image under f.',
      'This is the same self-referential trick as the diagonal argument.'
    ]
  }
}

const philosophyContent = {
  type: 'content',
  html: `
    <h2>The Landscape of Infinities</h2>
    <p>
      Cantor's work reveals a dizzying hierarchy. Let $\\aleph_0 = |\\mathbb{N}|$.
      Then $|\\mathbb{R}| = 2^{\\aleph_0}$, which Cantor called $\\mathfrak{c}$
      (the cardinality of the continuum). And $|\\mathcal{P}(\\mathbb{R})| = 2^{\\mathfrak{c}}$
      is larger still.
    </p>
    <p>
      Whether any cardinality lies <em>between</em> $\\aleph_0$ and $\\mathfrak{c}$
      is the famous <strong>Continuum Hypothesis</strong>. G&ouml;del and Cohen proved
      that this question is <em>independent</em> of standard set theory: it can be
      neither proved nor refuted from the axioms of ZFC. The foundations of
      mathematics contain genuine gaps, territories that the axioms leave
      undetermined.
    </p>
    <p>
      For our journey, the key takeaway is this: infinity is not a single
      concept but an entire hierarchy. The mathematical universe is vastly
      richer than any finite mind can survey. And yet, through arguments like
      the diagonal, a finite mind can <em>prove</em> that these larger infinities
      exist. The finite grasps the infinite by logic alone.
    </p>
  `
}

const selfReferenceContent = {
  type: 'content',
  html: `
    <h2>The Logic of Self-Reference</h2>
    <p>
      Step back and notice the <em>shape</em> of the diagonal argument. A list
      tries to be complete. We use the list against itself: we read the diagonal,
      flip it, and produce something the list necessarily missed. The list's
      own structure generates its own refutation.
    </p>
    <p>
      This is <strong>self-reference</strong> in its purest mathematical form.
      The argument works because we can take an object (the list), extract
      information from it (the diagonal), and construct something that
      inherently contradicts the object's claim to completeness.
    </p>
    <p>
      We will see this pattern again and again. Russell's paradox (Chapter 4)
      uses self-reference to break naive set theory. G&ouml;del's incompleteness
      theorem (Chapter 5) uses it to break the dream of a complete formal
      system. In each case, the system tries to capture everything, but the
      act of capture creates something that escapes.
    </p>
    <p>
      Self-reference is not a bug in logic. It is a <em>feature</em> of any
      sufficiently rich system. And consciousness, as we will argue, is the
      most self-referential system of all.
    </p>
  `
}

// ---------------------------------------------------------------------------
// Section: Bridge
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Quiz: Self-Reference Pattern
// ---------------------------------------------------------------------------

const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch03-q4',
    type: 'multiple-choice',
    title: 'The Pattern of Self-Reference',
    prompt: `
      <p>What structural pattern do Cantor's diagonal argument and Russell's paradox share?</p>
    `,
    options: [
      {
        label: 'Both use a system\u2019s own structure to produce something it cannot contain',
        correct: true,
        feedback: 'The diagonal reads the list against itself; Russell reads set membership against itself.'
      },
      {
        label: 'Both prove that infinity does not exist',
        correct: false,
        feedback: 'Cantor proves there are multiple sizes of infinity, not that infinity is impossible.'
      },
      {
        label: 'Both require the axiom of choice',
        correct: false,
        feedback: 'Neither argument uses the axiom of choice.'
      },
      {
        label: 'Both show that mathematics is inconsistent',
        correct: false,
        feedback: 'Russell\u2019s paradox shows naive set theory is inconsistent. Cantor\u2019s argument works within consistent mathematics.'
      }
    ],
    successMsg: 'Correct! Self-reference is the engine: the system tries to capture everything, but the act of capture creates something that escapes.',
    hints: [
      'Both arguments construct an object by "going against" what the system claims.',
      'The diagonal flips digits; Russell defines a set by the negation of self-membership.'
    ]
  }
}

const bridgeSection = {
  type: 'bridge',
  html: `
    <blockquote class="bridge-quote">
      <p>
        The diagonal argument is self-reference in its purest form. The list
        tries to capture everything, but the act of listing creates something
        that escapes. Consciousness does the same thing &mdash; every attempt
        to fully observe your own awareness generates a new layer of awareness
        that wasn't in the observation...
      </p>
    </blockquote>
  `
}

// ---------------------------------------------------------------------------
// Chapter export
// ---------------------------------------------------------------------------

let cleanupFns = []

const chapter = {
  id: 'ch03',
  title: 'The Infinite',
  subtitle: 'Cantor',
  theme: {
    accent: '#9966ff',
    bg: '#050510'
  },
  heroImage: '../images/ch03.png',
  sections: [
    introContent,
    quiz1,
    countableContent,
    quiz2,
    diagonalContent,
    visualSection,
    exerciseSection,
    exerciseVisualSetup,
    powerSetContent,
    quiz3,
    philosophyContent,
    selfReferenceContent,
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
