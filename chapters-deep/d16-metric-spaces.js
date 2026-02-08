import { createCanvas, clearCanvas, drawGrid, drawGlow, drawParticle, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd16',
  title: 'The Metric',
  subtitle: 'Metric Spaces',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d16.png',

  sections: [
    {
      id: 'd16-intro',
      title: 'Introduction',
      content: `
        <p>
          In mathematics, we constantly measure <em>distance</em>. The distance between two numbers,
          the distance between two points in space, even the distance between two functions.
          But what exactly <em>is</em> distance? What properties must a notion of distance satisfy
          to be useful?
        </p>
        <p>
          A <strong>metric space</strong> is a set equipped with a function that measures distance
          between elements, satisfying certain axioms. This abstraction unifies countless examples
          from geometry, analysis, and topology, providing a common language for discussing
          convergence, continuity, and compactness.
        </p>
        <div class="definition-block">
          <strong>Definition (Metric Space):</strong>
          A <em>metric space</em> is a pair \\((X, d)\\) where \\(X\\) is a set and
          \\(d: X \\times X \\to \\mathbb{R}\\) is a function (called a <em>metric</em> or
          <em>distance function</em>) satisfying:
          <ol>
            <li><strong>Non-negativity:</strong> \\(d(x,y) \\geq 0\\) for all \\(x, y \\in X\\)</li>
            <li><strong>Identity of indiscernibles:</strong> \\(d(x,y) = 0\\) if and only if \\(x = y\\)</li>
            <li><strong>Symmetry:</strong> \\(d(x,y) = d(y,x)\\) for all \\(x, y \\in X\\)</li>
            <li><strong>Triangle inequality:</strong> \\(d(x,z) \\leq d(x,y) + d(y,z)\\) for all \\(x, y, z \\in X\\)</li>
          </ol>
        </div>
        <p>
          These four axioms capture our intuition about distance: distances are non-negative,
          coinciding points have zero distance, distance doesn't depend on direction, and
          taking a detour can't make your journey shorter.
        </p>
      `
    },

    {
      id: 'd16-examples',
      title: 'Examples of Metrics',
      content: `
        <p>
          The power of metric spaces lies in their generality. Let's explore several fundamental examples.
        </p>

        <div class="definition-block">
          <strong>Example 1 (Euclidean Metric):</strong>
          On \\(\\mathbb{R}^n\\), the <em>Euclidean metric</em> is defined by:
          $$d_2(x, y) = \\sqrt{\\sum_{i=1}^n (x_i - y_i)^2}$$
          This is the familiar "straight-line distance" from high school geometry.
        </div>

        <div class="definition-block">
          <strong>Example 2 (Manhattan Metric):</strong>
          On \\(\\mathbb{R}^n\\), the <em>Manhattan</em> or <em>taxicab metric</em> is:
          $$d_1(x, y) = \\sum_{i=1}^n |x_i - y_i|$$
          Named after the grid layout of Manhattan streets, this measures distance as the sum
          of coordinate-wise differences.
        </div>

        <div class="definition-block">
          <strong>Example 3 (Chebyshev Metric):</strong>
          On \\(\\mathbb{R}^n\\), the <em>Chebyshev</em> or <em>maximum metric</em> is:
          $$d_\\infty(x, y) = \\max_{1 \\leq i \\leq n} |x_i - y_i|$$
          This measures distance as the largest coordinate-wise difference.
        </div>

        <div class="definition-block">
          <strong>Example 4 (Discrete Metric):</strong>
          On any set \\(X\\), the <em>discrete metric</em> is defined by:
          $$d(x, y) = \\begin{cases} 0 & \\text{if } x = y \\\\ 1 & \\text{if } x \\neq y \\end{cases}$$
          Every distinct pair of points is exactly distance 1 apart.
        </div>

        <div class="definition-block">
          <strong>Example 5 (Function Space Metric):</strong>
          On \\(C[a,b]\\), the space of continuous functions on \\([a,b]\\), we can define:
          $$d_\\infty(f, g) = \\sup_{x \\in [a,b]} |f(x) - g(x)|$$
          This measures the maximum vertical distance between two function graphs.
        </div>

        <p>
          Use the interactive visualization below to explore how different metrics shape
          the geometry of space.
        </p>
      `
    },

    {
      id: 'd16-viz',
      title: 'Metric Ball Explorer',
      content: `
        <p>
          Click on the canvas to place a center point, then drag to set the radius.
          Toggle between different metrics to see how they define different notions of "closeness."
        </p>
        <div id="metric-ball-container"></div>
      `,
      onMount(container) {
        const controls = document.createElement('div')
        controls.style.cssText = 'margin: 1rem 0; display: flex; gap: 0.5rem; flex-wrap: wrap;'
        controls.innerHTML = `
          <button id="metric-euclidean" class="metric-btn active">Euclidean (L²)</button>
          <button id="metric-manhattan" class="metric-btn">Manhattan (L¹)</button>
          <button id="metric-chebyshev" class="metric-btn">Chebyshev (L∞)</button>
        `

        const vizContainer = container.querySelector('#metric-ball-container')
        vizContainer.appendChild(controls)

        const { canvas, ctx } = createCanvas(vizContainer, { height: 420 })
        const w = canvas.width
        const h = canvas.height

        let metricType = 'euclidean'
        let center = null
        let radius = 0
        let dragging = false

        // Metric functions
        const metrics = {
          euclidean: (x1, y1, x2, y2) => Math.sqrt((x2-x1)**2 + (y2-y1)**2),
          manhattan: (x1, y1, x2, y2) => Math.abs(x2-x1) + Math.abs(y2-y1),
          chebyshev: (x1, y1, x2, y2) => Math.max(Math.abs(x2-x1), Math.abs(y2-y1))
        }

        // Button handlers
        const buttons = {
          'metric-euclidean': 'euclidean',
          'metric-manhattan': 'manhattan',
          'metric-chebyshev': 'chebyshev'
        }

        for (const [id, type] of Object.entries(buttons)) {
          document.getElementById(id)?.addEventListener('click', () => {
            metricType = type
            document.querySelectorAll('.metric-btn').forEach(b => b.classList.remove('active'))
            document.getElementById(id)?.classList.add('active')
          })
        }

        // Mouse handlers
        const getMousePos = (e) => {
          const rect = canvas.getBoundingClientRect()
          return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
          }
        }

        canvas.addEventListener('mousedown', (e) => {
          const pos = getMousePos(e)
          if (!center) {
            center = pos
            radius = 0
          }
          dragging = true
        })

        canvas.addEventListener('mousemove', (e) => {
          if (dragging && center) {
            const pos = getMousePos(e)
            radius = metrics[metricType](center.x, center.y, pos.x, pos.y)
          }
        })

        canvas.addEventListener('mouseup', () => {
          dragging = false
        })

        canvas.addEventListener('mouseleave', () => {
          dragging = false
        })

        // Drawing functions
        const drawMetricBall = () => {
          if (!center || radius === 0) return

          ctx.strokeStyle = withAlpha('#ffaa00', 0.8)
          ctx.fillStyle = withAlpha('#ffaa00', 0.15)
          ctx.lineWidth = 2

          if (metricType === 'euclidean') {
            // Draw circle
            ctx.beginPath()
            ctx.arc(center.x, center.y, radius, 0, Math.PI * 2)
            ctx.fill()
            ctx.stroke()
          } else if (metricType === 'manhattan') {
            // Draw diamond
            ctx.beginPath()
            ctx.moveTo(center.x + radius, center.y)
            ctx.lineTo(center.x, center.y + radius)
            ctx.lineTo(center.x - radius, center.y)
            ctx.lineTo(center.x, center.y - radius)
            ctx.closePath()
            ctx.fill()
            ctx.stroke()
          } else if (metricType === 'chebyshev') {
            // Draw square
            ctx.beginPath()
            ctx.rect(center.x - radius, center.y - radius, radius * 2, radius * 2)
            ctx.fill()
            ctx.stroke()
          }

          // Draw center point
          drawGlow(ctx, center.x, center.y, 6, '#ffaa00')
          drawParticle(ctx, center.x, center.y, 4, '#ffaa00')

          // Draw radius label
          ctx.fillStyle = '#ffaa00'
          ctx.font = '14px monospace'
          ctx.fillText('r = ' + radius.toFixed(1), center.x + 10, center.y - 10)
        }

        const drawBoundaryPoints = () => {
          if (!center || radius === 0) return

          // Draw some boundary points to illustrate the ball
          const numPoints = 8
          ctx.fillStyle = withAlpha('#ffaa00', 0.6)

          if (metricType === 'euclidean') {
            for (let i = 0; i < numPoints; i++) {
              const angle = (i / numPoints) * Math.PI * 2
              const x = center.x + radius * Math.cos(angle)
              const y = center.y + radius * Math.sin(angle)
              drawParticle(ctx, x, y, 3, '#ffaa00')
            }
          } else if (metricType === 'manhattan') {
            // Points on diamond edges
            const points = [
              { x: center.x + radius, y: center.y },
              { x: center.x + radius/2, y: center.y + radius/2 },
              { x: center.x, y: center.y + radius },
              { x: center.x - radius/2, y: center.y + radius/2 },
              { x: center.x - radius, y: center.y },
              { x: center.x - radius/2, y: center.y - radius/2 },
              { x: center.x, y: center.y - radius },
              { x: center.x + radius/2, y: center.y - radius/2 }
            ]
            points.forEach(p => drawParticle(ctx, p.x, p.y, 3, '#ffaa00'))
          } else if (metricType === 'chebyshev') {
            // Points on square edges
            const points = [
              { x: center.x + radius, y: center.y + radius },
              { x: center.x + radius, y: center.y },
              { x: center.x + radius, y: center.y - radius },
              { x: center.x, y: center.y - radius },
              { x: center.x - radius, y: center.y - radius },
              { x: center.x - radius, y: center.y },
              { x: center.x - radius, y: center.y + radius },
              { x: center.x, y: center.y + radius }
            ]
            points.forEach(p => drawParticle(ctx, p.x, p.y, 3, '#ffaa00'))
          }
        }

        const render = () => {
          clearCanvas(ctx, w, h, '#050510')
          drawGrid(ctx, w, h, 40, withAlpha('#ffffff', 0.03))

          drawMetricBall()
          drawBoundaryPoints()

          // Instructions
          ctx.fillStyle = withAlpha('#ffffff', 0.5)
          ctx.font = '14px sans-serif'
          if (!center) {
            ctx.fillText('Click to place center, drag to set radius', 10, 20)
          } else {
            ctx.fillText('Metric: ' + metricType, 10, 20)
          }
        }

        let animId
        const animate = () => {
          render()
          animId = requestAnimationFrame(animate)
        }
        animate()

        canvas._cleanup = () => {
          cancelAnimationFrame(animId)
        }
        cleanupFns.push(canvas._cleanup)
      }
    },

    {
      id: 'd16-topology',
      title: 'Open and Closed Sets',
      content: `
        <p>
          Every metric induces a <em>topology</em> on its space through the notion of open balls.
        </p>

        <div class="definition-block">
          <strong>Definition (Open Ball):</strong>
          Let \\((X, d)\\) be a metric space. The <em>open ball</em> of radius \\(r > 0\\)
          centered at \\(x \\in X\\) is:
          $$B(x, r) = \\{y \\in X : d(x, y) < r\\}$$
        </div>

        <div class="definition-block">
          <strong>Definition (Open Set):</strong>
          A set \\(U \\subseteq X\\) is <em>open</em> if for every \\(x \\in U\\), there exists
          \\(r > 0\\) such that \\(B(x, r) \\subseteq U\\).
          <br><br>
          In other words, \\(U\\) is open if every point in \\(U\\) has a "neighborhood"
          entirely contained in \\(U\\).
        </div>

        <div class="definition-block">
          <strong>Definition (Closed Set):</strong>
          A set \\(F \\subseteq X\\) is <em>closed</em> if its complement \\(X \\setminus F\\) is open.
        </div>

        <div class="theorem-block">
          <strong>Theorem:</strong>
          In any metric space:
          <ol>
            <li>The empty set \\(\\emptyset\\) and the whole space \\(X\\) are both open and closed</li>
            <li>Arbitrary unions of open sets are open</li>
            <li>Finite intersections of open sets are open</li>
            <li>Arbitrary intersections of closed sets are closed</li>
            <li>Finite unions of closed sets are closed</li>
          </ol>
        </div>

        <div class="definition-block">
          <strong>Definition (Interior, Closure, Boundary):</strong>
          For a set \\(A \\subseteq X\\):
          <ul>
            <li>The <em>interior</em> \\(\\text{int}(A)\\) is the largest open set contained in \\(A\\)</li>
            <li>The <em>closure</em> \\(\\overline{A}\\) is the smallest closed set containing \\(A\\)</li>
            <li>The <em>boundary</em> \\(\\partial A = \\overline{A} \\setminus \\text{int}(A)\\)</li>
          </ul>
        </div>

        <p>
          <strong>Example:</strong> In \\(\\mathbb{R}\\), the interval \\((0, 1)\\) is open,
          \\([0, 1]\\) is closed, and \\([0, 1)\\) is neither open nor closed.
          The interior of \\([0, 1]\\) is \\((0, 1)\\), its closure is \\([0, 1]\\),
          and its boundary is \\(\\{0, 1\\}\\).
        </p>
      `
    },

    {
      id: 'd16-compactness',
      title: 'Compactness',
      content: `
        <p>
          Compactness is one of the most important concepts in analysis, generalizing
          the notion of a set being "closed and bounded."
        </p>

        <div class="definition-block">
          <strong>Definition (Open Cover):</strong>
          An <em>open cover</em> of a set \\(K \\subseteq X\\) is a collection
          \\(\\{U_\\alpha\\}_{\\alpha \\in I}\\) of open sets such that:
          $$K \\subseteq \\bigcup_{\\alpha \\in I} U_\\alpha$$
        </div>

        <div class="definition-block">
          <strong>Definition (Compact Set):</strong>
          A set \\(K \\subseteq X\\) is <em>compact</em> if every open cover of \\(K\\)
          has a finite subcover. That is, from every collection of open sets covering \\(K\\),
          we can select finitely many that still cover \\(K\\).
        </div>

        <p>
          Compactness captures the idea that a set is "not too large" and "has no gaps."
          It's a topological property that generalizes finiteness.
        </p>

        <div class="definition-block">
          <strong>Definition (Sequentially Compact):</strong>
          A set \\(K\\) is <em>sequentially compact</em> if every sequence in \\(K\\)
          has a convergent subsequence whose limit is in \\(K\\).
        </div>

        <div class="theorem-block">
          <strong>Theorem (Equivalence in Metric Spaces):</strong>
          In a metric space, the following are equivalent:
          <ol>
            <li>\\(K\\) is compact</li>
            <li>\\(K\\) is sequentially compact</li>
            <li>\\(K\\) is complete and totally bounded</li>
          </ol>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Properties of Compact Sets):</strong>
          <ol>
            <li>Compact sets are closed and bounded</li>
            <li>Closed subsets of compact sets are compact</li>
            <li>Continuous images of compact sets are compact</li>
            <li>If \\(K_1 \\supseteq K_2 \\supseteq K_3 \\supseteq \\cdots\\) is a nested sequence
                of nonempty compact sets, then \\(\\bigcap_{n=1}^\\infty K_n \\neq \\emptyset\\)</li>
          </ol>
        </div>
      `
    },

    {
      id: 'd16-heine-borel',
      title: 'Heine-Borel Theorem',
      content: `
        <p>
          One of the most elegant results in real analysis characterizes compact sets in
          Euclidean space.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Heine-Borel):</strong>
          A subset of \\(\\mathbb{R}^n\\) is compact if and only if it is closed and bounded.
        </div>

        <div class="proof-block">
          <strong>Proof sketch:</strong>
          <p>
            (⇒) If \\(K\\) is compact, then \\(K\\) is closed (compact sets in Hausdorff spaces
            are closed) and bounded (the open cover \\(\\{B(0, n)\\}_{n=1}^\\infty\\) has a finite
            subcover).
          </p>
          <p>
            (⇐) Suppose \\(K\\) is closed and bounded. Being bounded, \\(K\\) is contained in
            some large cube \\([−M, M]^n\\). This cube is compact (product of compact intervals).
            Since \\(K\\) is a closed subset of a compact set, \\(K\\) is compact. ∎
          </p>
        </div>

        <p>
          <strong>Warning:</strong> The Heine-Borel theorem is <em>specific to \\(\\mathbb{R}^n\\)</em>!
          In general metric spaces, closed and bounded does not imply compact.
        </p>

        <div class="definition-block">
          <strong>Counterexample:</strong>
          Consider the metric space \\(\\ell^\\infty\\) of bounded sequences with the supremum metric.
          The closed unit ball is closed and bounded but not compact (it fails to be totally bounded).
        </div>

        <div class="theorem-block">
          <strong>Theorem (Extreme Value Theorem):</strong>
          If \\(f: K \\to \\mathbb{R}\\) is continuous and \\(K\\) is compact, then \\(f\\)
          attains its maximum and minimum on \\(K\\).
        </div>

        <p>
          This is a powerful tool: continuous functions on compact sets are automatically bounded
          and achieve their bounds.
        </p>
      `
    },

    {
      id: 'd16-completeness',
      title: 'Completeness and Completions',
      content: `
        <p>
          Not all metric spaces are "complete" — some have Cauchy sequences that don't converge.
          But every metric space can be "completed" to obtain a complete metric space.
        </p>

        <div class="definition-block">
          <strong>Definition (Cauchy Sequence):</strong>
          A sequence \\((x_n)\\) in a metric space \\((X, d)\\) is <em>Cauchy</em> if for every
          \\(\\varepsilon > 0\\), there exists \\(N\\) such that for all \\(m, n \\geq N\\):
          $$d(x_m, x_n) < \\varepsilon$$
        </div>

        <div class="definition-block">
          <strong>Definition (Complete Metric Space):</strong>
          A metric space \\((X, d)\\) is <em>complete</em> if every Cauchy sequence in \\(X\\)
          converges to a point in \\(X\\).
        </div>

        <p>
          <strong>Examples:</strong>
          <ul>
            <li>\\(\\mathbb{R}\\) is complete (axiom of completeness)</li>
            <li>\\(\\mathbb{Q}\\) is not complete (e.g., decimal approximations to \\(\\sqrt{2}\\))</li>
            <li>\\(C[a,b]\\) with the supremum metric is complete</li>
            <li>Any compact metric space is complete</li>
          </ul>
        </p>

        <div class="theorem-block">
          <strong>Theorem (Completion):</strong>
          Every metric space \\((X, d)\\) has a <em>completion</em> \\((\\widehat{X}, \\widehat{d})\\)
          which is:
          <ol>
            <li>A complete metric space</li>
            <li>Contains \\(X\\) as a dense subspace</li>
            <li>Unique up to isometry</li>
          </ol>
        </div>

        <p>
          <strong>Construction:</strong> The completion is constructed as the set of equivalence
          classes of Cauchy sequences, where two Cauchy sequences are equivalent if their
          distance tends to zero.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Cantor Intersection Theorem):</strong>
          If \\((X, d)\\) is complete and \\(F_1 \\supseteq F_2 \\supseteq F_3 \\supseteq \\cdots\\)
          is a nested sequence of nonempty closed sets with \\(\\text{diam}(F_n) \\to 0\\), then:
          $$\\bigcap_{n=1}^\\infty F_n = \\{p\\}$$
          for some unique point \\(p \\in X\\).
        </div>
      `
    },

    {
      id: 'd16-baire',
      title: 'Baire Category Theorem',
      content: `
        <p>
          The Baire Category Theorem is a fundamental result about complete metric spaces
          with profound applications throughout analysis.
        </p>

        <div class="definition-block">
          <strong>Definition (Nowhere Dense):</strong>
          A set \\(A \\subseteq X\\) is <em>nowhere dense</em> if its closure has empty interior:
          $$\\text{int}(\\overline{A}) = \\emptyset$$
          Intuitively, \\(A\\) is "thin" — it doesn't contain any open ball.
        </div>

        <div class="definition-block">
          <strong>Definition (Meager/First Category):</strong>
          A set is <em>meager</em> (or <em>first category</em>) if it's a countable union of
          nowhere dense sets. A set that is not meager is called <em>second category</em>.
        </div>

        <div class="theorem-block">
          <strong>Theorem (Baire Category Theorem):</strong>
          If \\((X, d)\\) is a complete metric space, then \\(X\\) is second category in itself.
          Equivalently, if \\(\\{U_n\\}_{n=1}^\\infty\\) is a countable collection of dense open sets,
          then:
          $$\\bigcap_{n=1}^\\infty U_n$$
          is dense in \\(X\\).
        </div>

        <div class="proof-block">
          <strong>Proof idea:</strong>
          <p>
            Suppose \\(U_1, U_2, U_3, \\ldots\\) are dense open sets. Let \\(V\\) be any nonempty
            open set; we must show \\(V \\cap \\bigcap_{n=1}^\\infty U_n \\neq \\emptyset\\).
          </p>
          <p>
            Since \\(U_1\\) is dense, \\(V \\cap U_1 \\neq \\emptyset\\). Choose a closed ball
            \\(\\overline{B_1} \\subseteq V \\cap U_1\\) with radius \\(< 1\\). Similarly, choose
            \\(\\overline{B_2} \\subseteq B_1 \\cap U_2\\) with radius \\(< 1/2\\), and so on.
          </p>
          <p>
            We obtain nested closed balls with shrinking radii. By completeness (Cantor Intersection),
            \\(\\bigcap_{n=1}^\\infty B_n \\neq \\emptyset\\). Any point in this intersection
            lies in \\(V \\cap \\bigcap_{n=1}^\\infty U_n\\). ∎
          </p>
        </div>

        <p>
          <strong>Applications:</strong>
        </p>
        <ul>
          <li><strong>Existence of nowhere differentiable continuous functions:</strong>
              The set of nowhere differentiable continuous functions is second category in \\(C[0,1]\\),
              so "most" continuous functions are nowhere differentiable.</li>
          <li><strong>Uniform Boundedness Principle:</strong> A key tool in functional analysis.</li>
          <li><strong>Open Mapping Theorem:</strong> Continuous linear surjections between Banach
              spaces are open maps.</li>
        </ul>

        <p>
          The Baire Category Theorem tells us that complete metric spaces are "large" in a
          topological sense — they cannot be exhausted by countably many "small" sets.
        </p>
      `
    },

    {
      id: 'd16-exercises',
      title: 'Exercises',
      content: `<div id="d16-exercises-container"></div>`,
      onMount(container) {
        const exContainer = container.querySelector('#d16-exercises-container')

        const exercises = [
          {
            id: 'd16-q1',
            type: 'multiple-choice',
            question: 'Let \\(d(x,y) = |x - y|^{1/2}\\) on \\(\\mathbb{R}_{\\geq 0}\\). Which metric axiom does this function violate?',
            options: [
              'Non-negativity',
              'Identity of indiscernibles',
              'Symmetry',
              'Triangle inequality'
            ],
            correctIndex: 3,
            explanation: 'Consider \\(x=0, y=4, z=1\\). Then \\(d(0,4) = 2\\), but \\(d(0,1) + d(1,4) = 1 + \\sqrt{3} \\approx 2.73 > 2\\), violating the triangle inequality \\(d(x,z) \\leq d(x,y) + d(y,z)\\). The square root "bends" the metric too much.'
          },
          {
            id: 'd16-q2',
            type: 'multiple-choice',
            question: 'In the discrete metric on any set \\(X\\), which of the following is true about the set \\(\\{x\\}\\) for any \\(x \\in X\\)?',
            options: [
              'It is open but not closed',
              'It is closed but not open',
              'It is both open and closed',
              'It is neither open nor closed'
            ],
            correctIndex: 2,
            explanation: 'In the discrete metric, every subset is both open and closed. The open ball \\(B(x, 1/2) = \\{x\\}\\) is a singleton, so every singleton is open. Since every set is open, every set is also closed (complements of open sets). This makes the discrete metric space totally disconnected.'
          },
          {
            id: 'd16-q3',
            type: 'proof-steps',
            question: 'Prove that every open ball \\(B(x_0, r)\\) in a metric space is an open set.',
            steps: [
              'Let \\(y \\in B(x_0, r)\\) be arbitrary. We must find \\(\\delta > 0\\) such that \\(B(y, \\delta) \\subseteq B(x_0, r)\\).',
              'Since \\(y \\in B(x_0, r)\\), we have \\(d(x_0, y) < r\\). Set \\(\\delta = r - d(x_0, y) > 0\\).',
              'Let \\(z \\in B(y, \\delta)\\). Then \\(d(y, z) < \\delta = r - d(x_0, y)\\).',
              'By the triangle inequality, \\(d(x_0, z) \\leq d(x_0, y) + d(y, z) < d(x_0, y) + r - d(x_0, y) = r\\).',
              'Therefore \\(z \\in B(x_0, r)\\), so \\(B(y, \\delta) \\subseteq B(x_0, r)\\), proving \\(B(x_0, r)\\) is open.'
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation: 'The key insight is to choose \\(\\delta\\) as the "remaining distance" to the boundary. The triangle inequality then ensures the small ball around \\(y\\) stays inside the original ball.'
          },
          {
            id: 'd16-q4',
            type: 'drag-drop',
            question: 'Match each metric to the shape of its unit ball \\(B(0, 1)\\) in \\(\\mathbb{R}^2\\):',
            pairs: [
              { left: 'Euclidean \\(d_2\\)', right: 'Circle' },
              { left: 'Manhattan \\(d_1\\)', right: 'Diamond (square rotated 45°)' },
              { left: 'Chebyshev \\(d_\\infty\\)', right: 'Square (axis-aligned)' },
              { left: 'Discrete metric', right: 'Just the origin (for \\(r \\leq 1\\))' }
            ],
            explanation: 'Each metric defines a different notion of distance, yielding different ball shapes. The Euclidean metric gives the familiar circular balls. Manhattan metric: \\(|x| + |y| < 1\\) forms a diamond. Chebyshev: \\(\\max(|x|, |y|) < 1\\) gives a square. In the discrete metric, \\(d(0, x) = 1\\) for all \\(x \\neq 0\\), so \\(B(0, 1) = \\{0\\}\\).'
          },
          {
            id: 'd16-q5',
            type: 'multiple-choice',
            question: 'Which of the following sets in \\(\\mathbb{R}^2\\) is compact by the Heine-Borel theorem?',
            options: [
              '\\(\\{(x, y) : x^2 + y^2 < 1\\}\\)',
              '\\(\\{(x, y) : x^2 + y^2 \\leq 1\\}\\)',
              '\\(\\{(x, 0) : x \\in \\mathbb{R}\\}\\)',
              '\\(\\{(x, 1/x) : x > 0\\}\\)'
            ],
            correctIndex: 1,
            explanation: 'By Heine-Borel, a set in \\(\\mathbb{R}^n\\) is compact iff it is closed and bounded. Option (a) is the open unit disk: bounded but not closed. Option (b) is the closed unit disk: both closed and bounded, hence compact. Option (c) is the \\(x\\)-axis: closed but unbounded. Option (d) is the hyperbola branch: neither closed (accumulates at \\((0, \\infty)\\)) nor bounded.'
          }
        ]

        exercises.forEach((ex, index) => {
          const exDiv = document.createElement('div')
          exDiv.className = 'exercise-block'
          exDiv.style.cssText = 'margin: 1.5rem 0; padding: 1rem; border-left: 3px solid #ffaa00;'

          const questionDiv = document.createElement('div')
          questionDiv.innerHTML = `<strong>Exercise ${index + 1}:</strong> ${ex.question}`
          exDiv.appendChild(questionDiv)

          if (ex.type === 'multiple-choice') {
            ex.options.forEach((opt, i) => {
              const label = document.createElement('label')
              label.style.cssText = 'display: block; margin: 0.5rem 0; cursor: pointer;'
              label.innerHTML = `
                <input type="radio" name="${ex.id}" value="${i}" style="margin-right: 0.5rem;">
                ${opt}
              `
              exDiv.appendChild(label)
            })

            const btn = document.createElement('button')
            btn.textContent = 'Check Answer'
            btn.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem 1rem; background: #ffaa00; color: #050510; border: none; cursor: pointer;'
            btn.onclick = () => {
              const selected = document.querySelector(`input[name="${ex.id}"]:checked`)
              const feedback = document.createElement('div')
              feedback.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem; border-radius: 4px;'

              if (selected && parseInt(selected.value) === ex.correctIndex) {
                feedback.style.background = 'rgba(0, 255, 0, 0.2)'
                feedback.innerHTML = `<strong>Correct!</strong> ${ex.explanation}`
              } else {
                feedback.style.background = 'rgba(255, 0, 0, 0.2)'
                feedback.innerHTML = `<strong>Incorrect.</strong> ${ex.explanation}`
              }

              const oldFeedback = exDiv.querySelector('.feedback')
              if (oldFeedback) oldFeedback.remove()
              feedback.className = 'feedback'
              exDiv.appendChild(feedback)
            }
            exDiv.appendChild(btn)
          } else if (ex.type === 'proof-steps') {
            const shuffled = [...ex.steps].sort(() => Math.random() - 0.5)
            const stepsDiv = document.createElement('div')
            stepsDiv.style.cssText = 'margin: 1rem 0;'

            shuffled.forEach((step, i) => {
              const stepDiv = document.createElement('div')
              stepDiv.draggable = true
              stepDiv.style.cssText = 'padding: 0.5rem; margin: 0.5rem 0; background: rgba(255,170,0,0.1); border: 1px solid #ffaa00; cursor: move;'
              stepDiv.innerHTML = `${i + 1}. ${step}`
              stepDiv.dataset.original = ex.steps.indexOf(step)

              stepDiv.addEventListener('dragstart', (e) => {
                e.dataTransfer.effectAllowed = 'move'
                e.dataTransfer.setData('text/html', stepDiv.innerHTML)
                stepDiv.style.opacity = '0.4'
              })

              stepDiv.addEventListener('dragend', () => {
                stepDiv.style.opacity = '1'
              })

              stepDiv.addEventListener('dragover', (e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
              })

              stepDiv.addEventListener('drop', function(e) {
                e.stopPropagation()
                const draggedElement = document.querySelector('[style*="opacity: 0.4"]')
                if (draggedElement && draggedElement !== this) {
                  const allSteps = Array.from(stepsDiv.children)
                  const draggedIndex = allSteps.indexOf(draggedElement)
                  const targetIndex = allSteps.indexOf(this)

                  if (draggedIndex < targetIndex) {
                    this.parentNode.insertBefore(draggedElement, this.nextSibling)
                  } else {
                    this.parentNode.insertBefore(draggedElement, this)
                  }

                  // Renumber
                  Array.from(stepsDiv.children).forEach((child, idx) => {
                    const text = child.innerHTML.replace(/^\d+\.\s/, '')
                    child.innerHTML = `${idx + 1}. ${text}`
                  })
                }
              })

              stepsDiv.appendChild(stepDiv)
            })

            exDiv.appendChild(stepsDiv)

            const btn = document.createElement('button')
            btn.textContent = 'Check Order'
            btn.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem 1rem; background: #ffaa00; color: #050510; border: none; cursor: pointer;'
            btn.onclick = () => {
              const currentOrder = Array.from(stepsDiv.children).map(el => parseInt(el.dataset.original))
              const correct = currentOrder.every((val, idx) => val === ex.correctOrder[idx])

              const feedback = document.createElement('div')
              feedback.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem; border-radius: 4px;'

              if (correct) {
                feedback.style.background = 'rgba(0, 255, 0, 0.2)'
                feedback.innerHTML = `<strong>Correct!</strong> ${ex.explanation}`
              } else {
                feedback.style.background = 'rgba(255, 0, 0, 0.2)'
                feedback.innerHTML = `<strong>Incorrect order.</strong> ${ex.explanation}`
              }

              const oldFeedback = exDiv.querySelector('.feedback')
              if (oldFeedback) oldFeedback.remove()
              feedback.className = 'feedback'
              exDiv.appendChild(feedback)
            }
            exDiv.appendChild(btn)
          } else if (ex.type === 'drag-drop') {
            const container = document.createElement('div')
            container.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1rem 0;'

            const leftCol = document.createElement('div')
            const rightCol = document.createElement('div')

            ex.pairs.forEach((pair, i) => {
              const leftDiv = document.createElement('div')
              leftDiv.style.cssText = 'padding: 0.5rem; background: rgba(255,170,0,0.2); border: 1px solid #ffaa00; margin: 0.5rem 0;'
              leftDiv.innerHTML = pair.left
              leftCol.appendChild(leftDiv)
            })

            const shuffledRight = [...ex.pairs].sort(() => Math.random() - 0.5)
            shuffledRight.forEach((pair, i) => {
              const rightDiv = document.createElement('div')
              rightDiv.draggable = true
              rightDiv.style.cssText = 'padding: 0.5rem; background: rgba(255,170,0,0.1); border: 1px solid #ffaa00; margin: 0.5rem 0; cursor: move;'
              rightDiv.innerHTML = pair.right
              rightDiv.dataset.correct = pair.left

              rightDiv.addEventListener('dragstart', (e) => {
                e.dataTransfer.effectAllowed = 'move'
                rightDiv.style.opacity = '0.4'
              })

              rightDiv.addEventListener('dragend', () => {
                rightDiv.style.opacity = '1'
              })

              rightDiv.addEventListener('dragover', (e) => {
                e.preventDefault()
              })

              rightDiv.addEventListener('drop', function(e) {
                e.stopPropagation()
                const draggedElement = document.querySelector('[style*="opacity: 0.4"]')
                if (draggedElement && draggedElement !== this) {
                  const allRight = Array.from(rightCol.children)
                  const draggedIndex = allRight.indexOf(draggedElement)
                  const targetIndex = allRight.indexOf(this)

                  if (draggedIndex < targetIndex) {
                    this.parentNode.insertBefore(draggedElement, this.nextSibling)
                  } else {
                    this.parentNode.insertBefore(draggedElement, this)
                  }
                }
              })

              rightCol.appendChild(rightDiv)
            })

            container.appendChild(leftCol)
            container.appendChild(rightCol)
            exDiv.appendChild(container)

            const btn = document.createElement('button')
            btn.textContent = 'Check Matches'
            btn.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem 1rem; background: #ffaa00; color: #050510; border: none; cursor: pointer;'
            btn.onclick = () => {
              const leftItems = Array.from(leftCol.children)
              const rightItems = Array.from(rightCol.children)

              let allCorrect = true
              rightItems.forEach((rightDiv, i) => {
                const leftText = leftItems[i].innerHTML
                if (rightDiv.dataset.correct !== leftText) {
                  allCorrect = false
                }
              })

              const feedback = document.createElement('div')
              feedback.style.cssText = 'margin-top: 0.5rem; padding: 0.5rem; border-radius: 4px;'

              if (allCorrect) {
                feedback.style.background = 'rgba(0, 255, 0, 0.2)'
                feedback.innerHTML = `<strong>Correct!</strong> ${ex.explanation}`
              } else {
                feedback.style.background = 'rgba(255, 0, 0, 0.2)'
                feedback.innerHTML = `<strong>Some matches are incorrect.</strong> ${ex.explanation}`
              }

              const oldFeedback = exDiv.querySelector('.feedback')
              if (oldFeedback) oldFeedback.remove()
              feedback.className = 'feedback'
              exDiv.appendChild(feedback)
            }
            exDiv.appendChild(btn)
          }

          exContainer.appendChild(exDiv)
        })

        // Render math
        if (window.renderMathInElement) {
          window.renderMathInElement(exContainer, {
            delimiters: [
              {left: '$$', right: '$$', display: true},
              {left: '\\[', right: '\\]', display: true},
              {left: '\\(', right: '\\)', display: false}
            ]
          })
        }
      }
    },

    {
      id: 'd16-bridge',
      title: 'Bridge to General Topology',
      content: `
        <p>
          Metric spaces provide a concrete foundation for understanding continuity, convergence,
          and compactness through the lens of <em>distance</em>. But what if we could capture
          these topological properties without reference to any specific metric?
        </p>

        <p>
          This is the insight that leads to <strong>general topology</strong>, where we work
          directly with open sets rather than deriving them from a metric. Not every topology
          comes from a metric (these are called <em>metrizable</em> spaces), but the intuition
          from metric spaces guides our understanding of topological concepts.
        </p>

        <div class="definition-block">
          <strong>Looking Ahead:</strong>
          <ul>
            <li><strong>Topological spaces:</strong> Axiomatize open sets without requiring a metric</li>
            <li><strong>Separation axioms:</strong> Characterize "how separated" points can be</li>
            <li><strong>Connectedness:</strong> Spaces that cannot be split into disjoint open parts</li>
            <li><strong>Metrizability:</strong> When can a topology be induced by a metric?</li>
          </ul>
        </div>

        <p>
          The journey from metric spaces to general topology is a journey of abstraction.
          We strip away the specifics of distance measurement, retaining only the essential
          structure needed for continuity and convergence. What remains is the bare skeleton
          of spatial reasoning — and it's surprisingly powerful.
        </p>

        <blockquote style="border-left: 3px solid #ffaa00; padding-left: 1rem; margin: 2rem 0; font-style: italic;">
          "A metric measures how far apart things are. Topology only asks: are they apart at all?"
        </blockquote>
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
      try { fn() } catch(e) { console.warn('Cleanup error:', e) }
    }
    cleanupFns = []
  }
}

export default chapter
