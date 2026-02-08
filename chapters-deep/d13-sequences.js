import { createCanvas, clearCanvas, drawGrid, drawFunctionGraph, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd13',
  title: 'The Limit',
  subtitle: 'Sequences & Limits',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d13.png',
  sections: [
    // ========== INTRODUCTION ==========
    {
      type: 'content',
      html: `
        <h2>The Infinite Approach</h2>
        <p>
          We have constructed the real numbers, explored their structure, and studied continuous functions.
          Now we turn to one of the most fundamental concepts in analysis: <strong>the limit</strong>.
          Limits allow us to reason about infinite processes, to understand what happens "at infinity,"
          and to make precise the intuitive notion of "getting arbitrarily close."
        </p>
        <p>
          The theory of sequences and their limits is the foundation upon which calculus, differential equations,
          and modern analysis are built. It transforms vague ideas about "approaching" into rigorous mathematical statements.
        </p>
      `
    },

    // ========== COMPLETENESS OF ℝ ==========
    {
      type: 'content',
      html: `
        <h2>Completeness of the Real Numbers</h2>
        <p>
          Before we study sequences, we need to understand what makes $\\mathbb{R}$ special.
          The real numbers have a <em>completeness property</em> that distinguishes them from $\\mathbb{Q}$.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Upper Bound)</span>
          Let $S \\subseteq \\mathbb{R}$ be nonempty. A number $M \\in \\mathbb{R}$ is an <strong>upper bound</strong>
          for $S$ if $x \\le M$ for all $x \\in S$. If $S$ has an upper bound, we say $S$ is <strong>bounded above</strong>.
          <br><br>
          The <strong>least upper bound</strong> (or <strong>supremum</strong>) of $S$, denoted $\\sup S$, is an upper bound
          $M$ such that no smaller number is an upper bound. Formally: $M = \\sup S$ if:
          <ul>
            <li>$x \\le M$ for all $x \\in S$</li>
            <li>For any $\\epsilon > 0$, there exists $x \\in S$ with $x > M - \\epsilon$</li>
          </ul>
        </div>

        <div class="theorem-block">
          <span class="block-label">Axiom (Completeness / LUB Property)</span>
          Every nonempty subset of $\\mathbb{R}$ that is bounded above has a least upper bound in $\\mathbb{R}$.
        </div>

        <p>
          This is the <strong>completeness axiom</strong>. It says there are "no gaps" in $\\mathbb{R}$.
          In contrast, $\\mathbb{Q}$ has gaps: the set $\\{x \\in \\mathbb{Q} : x^2 < 2\\}$ is bounded above
          but has no least upper bound in $\\mathbb{Q}$ (it would be $\\sqrt{2}$, which is irrational).
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Archimedean Property)</span>
          For any $x \\in \\mathbb{R}$, there exists $n \\in \\mathbb{N}$ such that $n > x$.
          Equivalently: $\\mathbb{N}$ is unbounded in $\\mathbb{R}$.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof</span>
          Suppose not: $\\mathbb{N}$ is bounded above. By completeness, $M = \\sup \\mathbb{N}$ exists.
          Then $M - 1$ is not an upper bound, so there exists $n \\in \\mathbb{N}$ with $n > M - 1$.
          Thus $n + 1 > M$, contradicting that $M$ is an upper bound. $\\square$
        </div>

        <p>
          The Archimedean property tells us that we can always find a natural number bigger than any real number—there
          are no "infinitely large" real numbers.
        </p>
      `
    },

    // ========== SEQUENCES ==========
    {
      type: 'content',
      html: `
        <h2>Sequences</h2>
        <p>
          A <strong>sequence</strong> is an infinite ordered list of real numbers.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Sequence)</span>
          A <strong>sequence</strong> in $\\mathbb{R}$ is a function $a : \\mathbb{N} \\to \\mathbb{R}$.
          We write $a_n$ for $a(n)$ and denote the sequence as $(a_n)_{n=1}^\\infty$ or simply $(a_n)$.
        </div>

        <div class="example-block">
          <span class="block-label">Examples</span>
          <ul>
            <li>$a_n = \\frac{1}{n}$: The sequence $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$</li>
            <li>$a_n = \\frac{n}{n+1}$: The sequence $\\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}, \\frac{4}{5}, \\ldots$</li>
            <li>$a_n = (-1)^n$: The sequence $-1, 1, -1, 1, \\ldots$ (oscillates)</li>
            <li>$a_n = n^2$: The sequence $1, 4, 9, 16, \\ldots$ (grows without bound)</li>
          </ul>
        </div>

        <p>
          Intuitively, we say a sequence <em>converges</em> to a limit $L$ if the terms $a_n$ get arbitrarily close
          to $L$ as $n$ increases. Here is the precise definition:
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Convergence)</span>
          A sequence $(a_n)$ <strong>converges</strong> to $L \\in \\mathbb{R}$ if for every $\\epsilon > 0$,
          there exists $N \\in \\mathbb{N}$ such that for all $n \\ge N$:
          $$
            |a_n - L| < \\epsilon
          $$
          We write $\\lim_{n \\to \\infty} a_n = L$ or $a_n \\to L$.
          <br><br>
          If no such $L$ exists, we say $(a_n)$ <strong>diverges</strong>.
        </div>

        <p>
          This is the famous <strong>$\\epsilon$-$N$ definition</strong>. It captures the idea that no matter how small
          a tolerance $\\epsilon$ we choose, eventually all terms (past some index $N$) are within that tolerance of $L$.
        </p>

        <div class="example-block">
          <span class="block-label">Example</span>
          Prove that $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$.
          <br><br>
          <em>Proof:</em> Let $\\epsilon > 0$. By the Archimedean property, there exists $N \\in \\mathbb{N}$
          with $N > \\frac{1}{\\epsilon}$. Then for all $n \\ge N$:
          $$
            \\left|\\frac{1}{n} - 0\\right| = \\frac{1}{n} \\le \\frac{1}{N} < \\epsilon
          $$
          Thus $\\frac{1}{n} \\to 0$. $\\square$
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Uniqueness of Limits)</span>
          If $(a_n)$ converges, its limit is unique.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof</span>
          Suppose $a_n \\to L$ and $a_n \\to M$. Let $\\epsilon > 0$. Choose $N_1$ such that $|a_n - L| < \\epsilon/2$
          for $n \\ge N_1$, and $N_2$ such that $|a_n - M| < \\epsilon/2$ for $n \\ge N_2$. Let $N = \\max(N_1, N_2)$.
          Then for $n \\ge N$:
          $$
            |L - M| = |L - a_n + a_n - M| \\le |a_n - L| + |a_n - M| < \\frac{\\epsilon}{2} + \\frac{\\epsilon}{2} = \\epsilon
          $$
          Since this holds for all $\\epsilon > 0$, we have $L = M$. $\\square$
        </div>
      `
    },

    // ========== VISUALIZATION ==========
    {
      type: 'visual',
      render(container) {
        container.innerHTML = `
          <h3>Interactive Sequence Plotter</h3>
          <p>
            Choose a sequence and adjust the $\\epsilon$ band to see the $\\epsilon$-$N$ definition in action.
            Drag the orange band to change $\\epsilon$.
          </p>
          <div style="margin: 10px 0;">
            <button id="seq-btn-1">1/n → 0</button>
            <button id="seq-btn-2">(-1)ⁿ/n → 0</button>
            <button id="seq-btn-3">n/(n+1) → 1</button>
          </div>
          <canvas></canvas>
          <div id="seq-info" style="margin-top: 10px; color: #ffaa00; font-size: 14px;"></div>
        `

        const canvas = container.querySelector('canvas')
        const info = container.querySelector('#seq-info')
        const btn1 = container.querySelector('#seq-btn-1')
        const btn2 = container.querySelector('#seq-btn-2')
        const btn3 = container.querySelector('#seq-btn-3')

        const sequences = {
          seq1: { fn: n => 1/n, limit: 0, name: '1/n → 0' },
          seq2: { fn: n => Math.pow(-1, n)/n, limit: 0, name: '(-1)ⁿ/n → 0' },
          seq3: { fn: n => n/(n+1), limit: 1, name: 'n/(n+1) → 1' }
        }

        let currentSeq = 'seq1'
        let epsilon = 0.15
        let dragging = false
        let dragType = null // 'upper' or 'lower'

        const { ctx, width, height } = createCanvas(canvas, container, { height: 420 })

        const xMin = 0
        const xMax = 50
        const yMin = -0.5
        const yMax = 1.5

        function toScreen(x, y) {
          const px = 40 + ((x - xMin) / (xMax - xMin)) * (width - 80)
          const py = height - 40 - ((y - yMin) / (yMax - yMin)) * (height - 80)
          return { x: px, y: py }
        }

        function fromScreen(px, py) {
          const x = xMin + ((px - 40) / (width - 80)) * (xMax - xMin)
          const y = yMin + ((height - 40 - py) / (height - 80)) * (yMax - yMin)
          return { x, y }
        }

        function draw() {
          clearCanvas(ctx, width, height, '#050510')
          drawGrid(ctx, width, height, { color: '#ffffff11' })

          const seq = sequences[currentSeq]
          const L = seq.limit

          // Draw epsilon band
          const upper = toScreen(xMin, L + epsilon)
          const lower = toScreen(xMin, L - epsilon)
          ctx.fillStyle = withAlpha('#ffaa00', 0.15)
          ctx.fillRect(40, upper.y, width - 80, lower.y - upper.y)

          // Draw band edges
          ctx.strokeStyle = '#ffaa00'
          ctx.lineWidth = 2
          ctx.setLineDash([5, 5])
          ctx.beginPath()
          ctx.moveTo(40, upper.y)
          ctx.lineTo(width - 40, upper.y)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(40, lower.y)
          ctx.lineTo(width - 40, lower.y)
          ctx.stroke()
          ctx.setLineDash([])

          // Draw limit line
          const limitY = toScreen(xMin, L).y
          ctx.strokeStyle = '#00ffaa'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(40, limitY)
          ctx.lineTo(width - 40, limitY)
          ctx.stroke()

          // Label limit
          ctx.fillStyle = '#00ffaa'
          ctx.font = '14px sans-serif'
          ctx.fillText(`L = ${L}`, width - 70, limitY - 8)

          // Draw sequence terms
          let firstN = null
          for (let n = 1; n <= xMax; n++) {
            const val = seq.fn(n)
            if (val > yMax || val < yMin) continue
            const pt = toScreen(n, val)
            const inBand = Math.abs(val - L) < epsilon

            if (inBand && firstN === null && n > 1) {
              // Check if all subsequent terms are also in band
              let allIn = true
              for (let m = n; m <= xMax; m++) {
                const testVal = seq.fn(m)
                if (Math.abs(testVal - L) >= epsilon) {
                  allIn = false
                  break
                }
              }
              if (allIn) firstN = n
            }

            ctx.fillStyle = inBand ? '#00ff00' : '#ff6600'
            ctx.beginPath()
            ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2)
            ctx.fill()
          }

          // Draw N marker
          if (firstN !== null) {
            const nX = toScreen(firstN, yMin).x
            ctx.strokeStyle = '#00ff00'
            ctx.lineWidth = 2
            ctx.setLineDash([3, 3])
            ctx.beginPath()
            ctx.moveTo(nX, 40)
            ctx.lineTo(nX, height - 40)
            ctx.stroke()
            ctx.setLineDash([])

            ctx.fillStyle = '#00ff00'
            ctx.font = '14px sans-serif'
            ctx.fillText(`N = ${firstN}`, nX + 5, 60)
          }

          // Axes labels
          ctx.fillStyle = '#ffffff'
          ctx.font = '12px sans-serif'
          ctx.fillText('n', width - 30, height - 20)
          ctx.fillText('aₙ', 10, 30)

          // Update info
          const firstNText = firstN !== null ? firstN : 'N/A'
          info.innerHTML = `
            <strong>${seq.name}</strong> |
            ε = ${epsilon.toFixed(3)} |
            N = ${firstNText} (all terms past N are within ε of L)
          `
        }

        function onMouseDown(e) {
          const rect = canvas.getBoundingClientRect()
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top

          const seq = sequences[currentSeq]
          const L = seq.limit
          const upper = toScreen(xMin, L + epsilon)
          const lower = toScreen(xMin, L - epsilon)

          // Check if near upper or lower band edge
          if (Math.abs(my - upper.y) < 10) {
            dragging = true
            dragType = 'upper'
          } else if (Math.abs(my - lower.y) < 10) {
            dragging = true
            dragType = 'lower'
          }
        }

        function onMouseMove(e) {
          if (!dragging) return
          const rect = canvas.getBoundingClientRect()
          const my = e.clientY - rect.top
          const { y } = fromScreen(0, my)

          const seq = sequences[currentSeq]
          const L = seq.limit

          if (dragType === 'upper') {
            epsilon = Math.max(0.01, Math.min(0.5, y - L))
          } else if (dragType === 'lower') {
            epsilon = Math.max(0.01, Math.min(0.5, L - y))
          }

          draw()
        }

        function onMouseUp() {
          dragging = false
          dragType = null
        }

        btn1.addEventListener('click', () => {
          currentSeq = 'seq1'
          epsilon = 0.15
          draw()
        })
        btn2.addEventListener('click', () => {
          currentSeq = 'seq2'
          epsilon = 0.15
          draw()
        })
        btn3.addEventListener('click', () => {
          currentSeq = 'seq3'
          epsilon = 0.1
          draw()
        })

        canvas.addEventListener('mousedown', onMouseDown)
        canvas.addEventListener('mousemove', onMouseMove)
        canvas.addEventListener('mouseup', onMouseUp)
        canvas.addEventListener('mouseleave', onMouseUp)

        draw()

        canvas._cleanup = () => {
          canvas.removeEventListener('mousedown', onMouseDown)
          canvas.removeEventListener('mousemove', onMouseMove)
          canvas.removeEventListener('mouseup', onMouseUp)
          canvas.removeEventListener('mouseleave', onMouseUp)
        }
      }
    },

    // ========== LIMIT LAWS ==========
    {
      type: 'content',
      html: `
        <h2>Limit Laws</h2>
        <p>
          Once we know two sequences converge, we can combine them in various ways and predict the limit of the result.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Limit Laws)</span>
          Suppose $a_n \\to A$ and $b_n \\to B$. Then:
          <ol>
            <li><strong>Sum:</strong> $a_n + b_n \\to A + B$</li>
            <li><strong>Difference:</strong> $a_n - b_n \\to A - B$</li>
            <li><strong>Product:</strong> $a_n \\cdot b_n \\to A \\cdot B$</li>
            <li><strong>Quotient:</strong> If $B \\ne 0$ and $b_n \\ne 0$ for all $n$, then $\\frac{a_n}{b_n} \\to \\frac{A}{B}$</li>
            <li><strong>Scalar multiple:</strong> For $c \\in \\mathbb{R}$, $c \\cdot a_n \\to c \\cdot A$</li>
          </ol>
        </div>

        <div class="proof-block">
          <span class="block-label">Proof (Sum)</span>
          Let $\\epsilon > 0$. Choose $N_1$ such that $|a_n - A| < \\epsilon/2$ for $n \\ge N_1$, and $N_2$ such that
          $|b_n - B| < \\epsilon/2$ for $n \\ge N_2$. Let $N = \\max(N_1, N_2)$. For $n \\ge N$:
          $$
            |(a_n + b_n) - (A + B)| = |(a_n - A) + (b_n - B)| \\le |a_n - A| + |b_n - B| < \\frac{\\epsilon}{2} + \\frac{\\epsilon}{2} = \\epsilon
          $$
          Thus $a_n + b_n \\to A + B$. $\\square$
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          Find $\\lim_{n \\to \\infty} \\frac{3n^2 + 5n + 1}{2n^2 - n}$.
          <br><br>
          <em>Solution:</em> Divide numerator and denominator by $n^2$:
          $$
            \\frac{3n^2 + 5n + 1}{2n^2 - n} = \\frac{3 + \\frac{5}{n} + \\frac{1}{n^2}}{2 - \\frac{1}{n}}
          $$
          Since $\\frac{1}{n} \\to 0$ and $\\frac{1}{n^2} \\to 0$, by limit laws:
          $$
            \\lim_{n \\to \\infty} \\frac{3n^2 + 5n + 1}{2n^2 - n} = \\frac{3 + 0 + 0}{2 - 0} = \\frac{3}{2}
          $$
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Squeeze Theorem)</span>
          If $a_n \\le b_n \\le c_n$ for all $n$ and $a_n \\to L$ and $c_n \\to L$, then $b_n \\to L$.
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          Show $\\lim_{n \\to \\infty} \\frac{\\sin n}{n} = 0$.
          <br><br>
          <em>Solution:</em> We have $-1 \\le \\sin n \\le 1$, so:
          $$
            -\\frac{1}{n} \\le \\frac{\\sin n}{n} \\le \\frac{1}{n}
          $$
          Since $-\\frac{1}{n} \\to 0$ and $\\frac{1}{n} \\to 0$, by the Squeeze Theorem, $\\frac{\\sin n}{n} \\to 0$.
        </div>
      `
    },

    // ========== EXERCISE 1 ==========
    {
      type: 'exercise',
      id: 'd13-q1',
      config: {
        type: 'multiple-choice',
        prompt: 'What is $\\displaystyle\\lim_{n \\to \\infty} \\frac{4n^3 + 2n}{n^3 - 5}$?',
        options: [
          { id: 'a', text: '$0$' },
          { id: 'b', text: '$2$' },
          { id: 'c', text: '$4$' },
          { id: 'd', text: 'The limit does not exist' }
        ],
        correctId: 'c',
        explanation: 'Divide numerator and denominator by $n^3$: $$\\frac{4 + \\frac{2}{n^2}}{1 - \\frac{5}{n^3}} \\to \\frac{4 + 0}{1 - 0} = 4$$'
      }
    },

    // ========== MONOTONE CONVERGENCE ==========
    {
      type: 'content',
      html: `
        <h2>Monotone Convergence Theorem</h2>
        <p>
          A sequence is <strong>monotone increasing</strong> if $a_n \\le a_{n+1}$ for all $n$, and
          <strong>monotone decreasing</strong> if $a_n \\ge a_{n+1}$ for all $n$.
          A sequence is <strong>bounded</strong> if there exist $M, m \\in \\mathbb{R}$ with $m \\le a_n \\le M$ for all $n$.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Monotone Convergence)</span>
          Every bounded monotone sequence converges.
          <br><br>
          More precisely:
          <ul>
            <li>If $(a_n)$ is monotone increasing and bounded above, then $a_n \\to \\sup\\{a_n : n \\in \\mathbb{N}\\}$.</li>
            <li>If $(a_n)$ is monotone decreasing and bounded below, then $a_n \\to \\inf\\{a_n : n \\in \\mathbb{N}\\}$.</li>
          </ul>
        </div>

        <div class="proof-block">
          <span class="block-label">Proof (Increasing Case)</span>
          Let $L = \\sup\\{a_n : n \\in \\mathbb{N}\\}$ (exists by completeness). Let $\\epsilon > 0$.
          By definition of supremum, there exists $N$ such that $a_N > L - \\epsilon$. Since $(a_n)$ is increasing,
          for all $n \\ge N$:
          $$
            L - \\epsilon < a_N \\le a_n \\le L < L + \\epsilon
          $$
          Thus $|a_n - L| < \\epsilon$, so $a_n \\to L$. $\\square$
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          Define $a_1 = 1$ and $a_{n+1} = \\sqrt{2 + a_n}$. Show $(a_n)$ converges and find the limit.
          <br><br>
          <em>Solution:</em> First, show by induction that $a_n < 2$ for all $n$:
          <ul>
            <li>Base: $a_1 = 1 < 2$ ✓</li>
            <li>Step: If $a_n < 2$, then $a_{n+1} = \\sqrt{2 + a_n} < \\sqrt{2 + 2} = 2$ ✓</li>
          </ul>
          Next, show $(a_n)$ is increasing:
          $$
            a_{n+1} - a_n = \\sqrt{2 + a_n} - a_n = \\frac{(2 + a_n) - a_n^2}{\\sqrt{2 + a_n} + a_n} = \\frac{2 - a_n(a_n - 1)}{\\sqrt{2 + a_n} + a_n}
          $$
          Since $a_n < 2$, we have $a_n(a_n - 1) < 2$, so $a_{n+1} > a_n$.
          <br><br>
          By the Monotone Convergence Theorem, $(a_n)$ converges to some $L \\le 2$. Taking the limit in the recurrence:
          $$
            L = \\sqrt{2 + L} \\implies L^2 = 2 + L \\implies L^2 - L - 2 = 0 \\implies L = 2 \\text{ or } L = -1
          $$
          Since $a_n > 0$, we have $L = 2$.
        </div>
      `
    },

    // ========== EXERCISE 2 ==========
    {
      type: 'exercise',
      id: 'd13-q2',
      config: {
        type: 'proof-steps',
        prompt: 'Complete the $\\epsilon$-$N$ proof that $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$.',
        steps: [
          { id: 's1', text: 'Let $\\epsilon > 0$ be given.' },
          { id: 's2', text: 'By the Archimedean property, choose $N \\in \\mathbb{N}$ with $N > \\frac{1}{\\epsilon}$.', blank: true },
          { id: 's3', text: 'Then for all $n \\ge N$, we have $\\frac{1}{n} \\le \\frac{1}{N} < \\epsilon$.', blank: true },
          { id: 's4', text: 'Since $\\left|\\frac{1}{n} - 0\\right| = \\frac{1}{n} < \\epsilon$, we conclude $\\frac{1}{n} \\to 0$.' }
        ],
        options: [
          { id: 'o1', text: 'By the Archimedean property, choose $N \\in \\mathbb{N}$ with $N > \\frac{1}{\\epsilon}$.' },
          { id: 'o2', text: 'Then for all $n \\ge N$, we have $\\frac{1}{n} \\le \\frac{1}{N} < \\epsilon$.' },
          { id: 'o3', text: 'Choose $N = \\lceil \\epsilon \\rceil$.' },
          { id: 'o4', text: 'Then for all $n < N$, we have $\\frac{1}{n} > \\epsilon$.' }
        ],
        correctMapping: { s2: 'o1', s3: 'o2' },
        explanation: 'The key is to use the Archimedean property to find $N > \\frac{1}{\\epsilon}$, which ensures $\\frac{1}{N} < \\epsilon$.'
      }
    },

    // ========== BOLZANO-WEIERSTRASS ==========
    {
      type: 'content',
      html: `
        <h2>Bolzano-Weierstrass Theorem</h2>
        <p>
          Not every bounded sequence converges (e.g., $(-1)^n$ is bounded but oscillates). However, every bounded
          sequence has a <em>convergent subsequence</em>.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Subsequence)</span>
          A <strong>subsequence</strong> of $(a_n)$ is a sequence $(a_{n_k})$ where $n_1 < n_2 < n_3 < \\cdots$ is
          a strictly increasing sequence of indices.
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          For $a_n = (-1)^n$, the subsequence $a_{2k} = (-1)^{2k} = 1$ converges to $1$, and $a_{2k+1} = -1$ converges to $-1$.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Bolzano-Weierstrass)</span>
          Every bounded sequence in $\\mathbb{R}$ has a convergent subsequence.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof Sketch</span>
          Divide $[a, b]$ (the interval containing all terms) into two halves. One half contains infinitely many terms.
          Recurse, creating nested intervals $I_1 \\supseteq I_2 \\supseteq I_3 \\supseteq \\cdots$, each containing
          infinitely many terms. By the Nested Interval Property (a consequence of completeness), $\\bigcap I_k = \\{L\\}$.
          Choose $n_k$ such that $a_{n_k} \\in I_k$. Then $a_{n_k} \\to L$. $\\square$
        </div>

        <p>
          The Bolzano-Weierstrass theorem is a powerful compactness result. It tells us that in $\\mathbb{R}$, bounded
          sets have "accumulation points"—places where the sequence clusters infinitely often.
        </p>
      `
    },

    // ========== EXERCISE 3 ==========
    {
      type: 'exercise',
      id: 'd13-q3',
      config: {
        type: 'multiple-choice',
        prompt: 'Which of the following sequences is <strong>Cauchy</strong>? (A sequence $(a_n)$ is Cauchy if for all $\\epsilon > 0$, there exists $N$ such that $|a_n - a_m| < \\epsilon$ for all $n, m \\ge N$.)',
        options: [
          { id: 'a', text: '$a_n = n$' },
          { id: 'b', text: '$a_n = (-1)^n$' },
          { id: 'c', text: '$a_n = \\frac{1}{n}$' },
          { id: 'd', text: '$a_n = \\sin(n)$' }
        ],
        correctId: 'c',
        explanation: 'Only $a_n = \\frac{1}{n}$ converges (to $0$), and every convergent sequence is Cauchy. The others diverge or oscillate without converging.'
      }
    },

    // ========== CAUCHY SEQUENCES ==========
    {
      type: 'content',
      html: `
        <h2>Cauchy Sequences</h2>
        <p>
          A <strong>Cauchy sequence</strong> is one whose terms get arbitrarily close to <em>each other</em>,
          without necessarily knowing the limit in advance.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Cauchy Sequence)</span>
          A sequence $(a_n)$ is <strong>Cauchy</strong> if for every $\\epsilon > 0$, there exists $N \\in \\mathbb{N}$
          such that for all $n, m \\ge N$:
          $$
            |a_n - a_m| < \\epsilon
          $$
        </div>

        <p>
          Intuitively, a Cauchy sequence is one where the terms eventually cluster together. The key difference from
          convergence is that we don't need to know the limit $L$ in advance—we only require that terms become close to each other.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Cauchy ⟹ Bounded)</span>
          Every Cauchy sequence is bounded.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof</span>
          Let $(a_n)$ be Cauchy. Choose $N$ such that $|a_n - a_m| < 1$ for all $n, m \\ge N$.
          In particular, $|a_n - a_N| < 1$ for $n \\ge N$, so $|a_n| < |a_N| + 1$ for $n \\ge N$.
          Let $M = \\max\\{|a_1|, |a_2|, \\ldots, |a_{N-1}|, |a_N| + 1\\}$. Then $|a_n| \\le M$ for all $n$. $\\square$
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Completeness of ℝ)</span>
          In $\\mathbb{R}$, every Cauchy sequence converges.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof Sketch</span>
          Let $(a_n)$ be Cauchy. By the previous theorem, $(a_n)$ is bounded. By Bolzano-Weierstrass, $(a_n)$ has
          a convergent subsequence $(a_{n_k}) \\to L$. Show that the full sequence $(a_n) \\to L$ using the Cauchy property:
          $$
            |a_n - L| = |a_n - a_{n_k} + a_{n_k} - L| \\le |a_n - a_{n_k}| + |a_{n_k} - L|
          $$
          For large $n$ and $k$, both terms are small. $\\square$
        </div>

        <p>
          This theorem is another manifestation of the completeness of $\\mathbb{R}$. In $\\mathbb{Q}$, there exist
          Cauchy sequences (e.g., decimal approximations to $\\sqrt{2}$) that do not converge within $\\mathbb{Q}$.
          In $\\mathbb{R}$, every Cauchy sequence converges, meaning there are no "gaps."
        </p>

        <p>
          The Cauchy criterion is often easier to verify than convergence, since we don't need to guess the limit.
        </p>
      `
    },

    // ========== SERIES ==========
    {
      type: 'content',
      html: `
        <h2>Series</h2>
        <p>
          A <strong>series</strong> is the sum of the terms of a sequence. We write $\\sum_{n=1}^\\infty a_n$ to denote
          the infinite sum $a_1 + a_2 + a_3 + \\cdots$.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Series Convergence)</span>
          The <strong>$n$-th partial sum</strong> of the series $\\sum_{k=1}^\\infty a_k$ is:
          $$
            S_n = \\sum_{k=1}^n a_k = a_1 + a_2 + \\cdots + a_n
          $$
          The series <strong>converges</strong> if the sequence of partial sums $(S_n)$ converges. We write:
          $$
            \\sum_{k=1}^\\infty a_k = \\lim_{n \\to \\infty} S_n
          $$
          If $(S_n)$ diverges, the series <strong>diverges</strong>.
        </div>

        <div class="example-block">
          <span class="block-label">Example (Geometric Series)</span>
          The series $\\sum_{n=0}^\\infty r^n = 1 + r + r^2 + r^3 + \\cdots$ converges if $|r| < 1$ and:
          $$
            \\sum_{n=0}^\\infty r^n = \\frac{1}{1 - r}
          $$
          <em>Proof:</em> The $n$-th partial sum is:
          $$
            S_n = 1 + r + r^2 + \\cdots + r^{n-1} = \\frac{1 - r^n}{1 - r}
          $$
          If $|r| < 1$, then $r^n \\to 0$, so $S_n \\to \\frac{1}{1 - r}$. If $|r| \\ge 1$, the series diverges.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Necessary Condition for Convergence)</span>
          If $\\sum_{n=1}^\\infty a_n$ converges, then $a_n \\to 0$.
        </div>

        <div class="proof-block">
          <span class="block-label">Proof</span>
          Let $S_n = \\sum_{k=1}^n a_k$ and $S = \\lim_{n \\to \\infty} S_n$. Then:
          $$
            a_n = S_n - S_{n-1} \\to S - S = 0 \\quad \\square
          $$
        </div>

        <p>
          <strong>Warning:</strong> The converse is false! $a_n \\to 0$ does <em>not</em> imply $\\sum a_n$ converges.
          Example: the <strong>harmonic series</strong> $\\sum \\frac{1}{n}$ diverges even though $\\frac{1}{n} \\to 0$.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Comparison Test)</span>
          Suppose $0 \\le a_n \\le b_n$ for all $n$.
          <ul>
            <li>If $\\sum b_n$ converges, then $\\sum a_n$ converges.</li>
            <li>If $\\sum a_n$ diverges, then $\\sum b_n$ diverges.</li>
          </ul>
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Ratio Test)</span>
          Let $(a_n)$ be a sequence of positive terms and suppose:
          $$
            L = \\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n}
          $$
          <ul>
            <li>If $L < 1$, then $\\sum a_n$ converges.</li>
            <li>If $L > 1$ (or $L = \\infty$), then $\\sum a_n$ diverges.</li>
            <li>If $L = 1$, the test is inconclusive.</li>
          </ul>
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          Test the convergence of $\\sum_{n=1}^\\infty \\frac{n^2}{2^n}$.
          <br><br>
          <em>Solution:</em> Apply the ratio test:
          $$
            \\frac{a_{n+1}}{a_n} = \\frac{(n+1)^2 / 2^{n+1}}{n^2 / 2^n} = \\frac{(n+1)^2}{n^2} \\cdot \\frac{1}{2} = \\frac{(1 + 1/n)^2}{2} \\to \\frac{1}{2} < 1
          $$
          By the ratio test, the series converges.
        </div>

        <div class="definition-block">
          <span class="block-label">Definition (Absolute Convergence)</span>
          A series $\\sum a_n$ <strong>converges absolutely</strong> if $\\sum |a_n|$ converges.
          If $\\sum a_n$ converges but $\\sum |a_n|$ diverges, we say $\\sum a_n$ <strong>converges conditionally</strong>.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          If $\\sum a_n$ converges absolutely, then $\\sum a_n$ converges.
        </div>

        <div class="example-block">
          <span class="block-label">Example</span>
          The series $\\sum_{n=1}^\\infty \\frac{(-1)^n}{n} = -1 + \\frac{1}{2} - \\frac{1}{3} + \\frac{1}{4} - \\cdots$
          converges conditionally (by the alternating series test), but $\\sum \\frac{1}{n}$ diverges, so it does not
          converge absolutely.
        </div>
      `
    },

    // ========== EXERCISE 4 ==========
    {
      type: 'exercise',
      id: 'd13-q4',
      config: {
        type: 'drag-drop',
        prompt: 'Match each series to the appropriate convergence test that would be most useful for determining its behavior.',
        pairs: [
          { id: 'p1', left: '$\\sum \\frac{1}{n^2}$', right: 'Comparison test (compare to $p$-series)' },
          { id: 'p2', left: '$\\sum \\frac{n!}{n^n}$', right: 'Ratio test' },
          { id: 'p3', left: '$\\sum \\frac{(-1)^n}{n}$', right: 'Alternating series test' },
          { id: 'p4', left: '$\\sum \\frac{1}{n \\ln n}$', right: 'Integral test' }
        ],
        explanation: 'The comparison test is useful for $\\sum \\frac{1}{n^2}$ (compare to convergent $p$-series with $p=2$). The ratio test works well for series involving factorials. The alternating series test applies to $\\sum \\frac{(-1)^n}{n}$. The integral test is effective for $\\sum \\frac{1}{n \\ln n}$.'
      }
    },

    // ========== EXERCISE 5 ==========
    {
      type: 'exercise',
      id: 'd13-q5',
      config: {
        type: 'multiple-choice',
        prompt: 'Consider the sequence $a_n = \\sin(n)$. Which of the following is TRUE by the Bolzano-Weierstrass theorem?',
        options: [
          { id: 'a', text: 'The sequence $(a_n)$ converges.' },
          { id: 'b', text: 'The sequence $(a_n)$ has a convergent subsequence.' },
          { id: 'c', text: 'The sequence $(a_n)$ is unbounded.' },
          { id: 'd', text: 'The sequence $(a_n)$ is Cauchy.' }
        ],
        correctId: 'b',
        explanation: 'Since $|\\sin(n)| \\le 1$ for all $n$, the sequence is bounded. By Bolzano-Weierstrass, every bounded sequence has a convergent subsequence. The full sequence does not converge (it oscillates), so (a) and (d) are false. (c) is false because the sequence is bounded.'
      }
    },

    // ========== BRIDGE ==========
    {
      type: 'bridge',
      html: `
        <h2>The Bridge Between Finite and Infinite</h2>
        <p>
          The theory of limits is the great unifying principle of analysis. It allows us to make precise the intuitive
          notion of "getting arbitrarily close," to define derivatives and integrals, and to reason about infinite processes
          with the same rigor we apply to finite ones.
        </p>
        <p>
          Sequences and series are the simplest instances of limits, but the ideas generalize: limits of functions,
          continuity, differentiability, and integrability all rest on the $\\epsilon$-$\\delta$ framework pioneered here.
          The completeness of $\\mathbb{R}$—manifested in the Monotone Convergence Theorem, Bolzano-Weierstrass,
          and the Cauchy criterion—ensures that our infinite constructions have well-defined finite outcomes.
        </p>
        <p>
          In the next chapters, we will see how these limit concepts extend to functions, giving us the tools to analyze
          change, accumulation, and approximation—the core ideas of calculus and beyond.
        </p>
        <p style="text-align: center; margin-top: 20px; font-style: italic; color: #ffaa00;">
          The limit is not the end—it is the beginning of infinity.
        </p>
      `
    }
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
      try { fn() } catch {}
    }
    cleanupFns = []
  }
}

export default chapter
