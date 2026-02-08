import { createCanvas, clearCanvas, drawGrid, drawVector, drawGlow, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd06',
  title: 'The Space',
  subtitle: 'Vector Spaces',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d06.png',
  sections: [
    // Introduction
    {
      type: 'content',
      html: `
        <h2>The Abstract Universe of Vectors</h2>
        <p>
          So far we've worked with vectors as arrows in $\\mathbb{R}^n$. But the essence of
          "vector-ness" is more abstract: it's about <strong>addition</strong> and
          <strong>scalar multiplication</strong> that obey certain rules. A <em>vector space</em>
          is any set where these operations work as expected.
        </p>
        <p>
          This abstraction is powerful. Polynomials, functions, matrices — all can be vectors.
          The theory we develop applies everywhere, from quantum mechanics to computer graphics to
          differential equations.
        </p>
      `
    },

    // Vector Space Definition
    {
      type: 'content',
      html: `
        <h2>The Axioms of a Vector Space</h2>
        <div class="definition-block">
          <span class="block-label">Definition (Vector Space)</span>
          A <strong>vector space</strong> over a field $F$ (usually $\\mathbb{R}$ or $\\mathbb{C}$)
          is a set $V$ with two operations:
          <ul>
            <li><strong>Addition:</strong> $+: V \\times V \\to V$</li>
            <li><strong>Scalar multiplication:</strong> $\\cdot: F \\times V \\to V$</li>
          </ul>
          satisfying the following 8 axioms for all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$
          and $c, d \\in F$:
        </div>

        <h3>Addition Axioms</h3>
        <ol>
          <li><strong>Commutativity:</strong> $\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$</li>
          <li><strong>Associativity:</strong> $(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$</li>
          <li><strong>Identity:</strong> There exists $\\mathbf{0} \\in V$ such that $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$</li>
          <li><strong>Inverse:</strong> For each $\\mathbf{v}$, there exists $-\\mathbf{v}$ such that $\\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$</li>
        </ol>

        <h3>Scalar Multiplication Axioms</h3>
        <ol start="5">
          <li><strong>Distributivity (vectors):</strong> $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$</li>
          <li><strong>Distributivity (scalars):</strong> $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$</li>
          <li><strong>Associativity:</strong> $c(d\\mathbf{v}) = (cd)\\mathbf{v}$</li>
          <li><strong>Identity:</strong> $1\\mathbf{v} = \\mathbf{v}$</li>
        </ol>

        <p>
          These axioms capture what it means to "behave like vectors." They ensure that our
          intuitions about combining and scaling carry over to the abstract setting.
        </p>
      `
    },

    // Examples
    {
      type: 'content',
      html: `
        <h2>Examples of Vector Spaces</h2>

        <div class="example-block">
          <span class="block-label">Example 1: Euclidean Space</span>
          $\\mathbb{R}^n$ with componentwise addition and scalar multiplication is a vector space.
          This is our prototypical example.
        </div>

        <div class="example-block">
          <span class="block-label">Example 2: Polynomial Space</span>
          $P_n = \\{a_0 + a_1x + \\cdots + a_nx^n : a_i \\in \\mathbb{R}\\}$ is a vector space where:
          $$
          (p + q)(x) = p(x) + q(x), \\quad (cp)(x) = c \\cdot p(x)
          $$
          Polynomials add and scale like vectors!
        </div>

        <div class="example-block">
          <span class="block-label">Example 3: Function Space</span>
          $C[a, b] = \\{f : [a, b] \\to \\mathbb{R} \\mid f \\text{ continuous}\\}$ with pointwise operations:
          $$
          (f + g)(x) = f(x) + g(x), \\quad (cf)(x) = c \\cdot f(x)
          $$
          Functions form an infinite-dimensional vector space.
        </div>

        <div class="example-block">
          <span class="block-label">Example 4: Matrix Space</span>
          $M_{m \\times n}(\\mathbb{R})$, the set of all $m \\times n$ matrices with real entries,
          forms a vector space under matrix addition and scalar multiplication.
        </div>

        <div class="example-block">
          <span class="block-label">Example 5: Zero Space</span>
          $\\{\\mathbf{0}\\}$ is a vector space — the trivial one. All operations are forced.
        </div>

        <p>
          <strong>Non-example:</strong> $\\mathbb{R}^2$ with $(x, y) \\oplus (a, b) = (x + a + 1, y + b)$
          is <em>not</em> a vector space. Axiom 3 fails: there's no additive identity!
        </p>
      `
    },

    // First Exercise
    {
      type: 'exercise',
      config: {
        id: 'd06-q1',
        type: 'multiple-choice',
        title: 'Identifying Vector Spaces',
        prompt: 'Which of the following is NOT a vector space?',
        options: [
          { id: 'a', text: '$\\mathbb{R}^3$ with standard operations' },
          { id: 'b', text: 'The set of all $2 \\times 2$ matrices with matrix addition and scalar multiplication' },
          { id: 'c', text: 'The set $\\{(x, y) \\in \\mathbb{R}^2 : x \\geq 0\\}$ with standard operations' },
          { id: 'd', text: 'The set of all polynomials of degree at most 4 with standard operations' }
        ],
        correctAnswer: 'c',
        hints: [
          'Check if the set is closed under all operations.',
          'Can you always add two vectors and stay in the set? Can you always multiply by a scalar?',
          'What happens if you multiply a vector in the set by a negative scalar?'
        ],
        successMsg: 'Correct! The set $\\{(x, y) : x \\geq 0\\}$ fails closure under scalar multiplication. For example, $(1, 0)$ is in the set, but $-1 \\cdot (1, 0) = (-1, 0)$ is not.'
      }
    },

    // Subspaces
    {
      type: 'content',
      html: `
        <h2>Subspaces</h2>
        <p>
          A <em>subspace</em> is a vector space living inside another vector space, inheriting
          the same operations.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Subspace)</span>
          A subset $W \\subseteq V$ is a <strong>subspace</strong> if:
          <ol>
            <li>$\\mathbf{0} \\in W$</li>
            <li>$W$ is closed under addition: $\\mathbf{u}, \\mathbf{v} \\in W \\Rightarrow \\mathbf{u} + \\mathbf{v} \\in W$</li>
            <li>$W$ is closed under scalar multiplication: $\\mathbf{v} \\in W, c \\in F \\Rightarrow c\\mathbf{v} \\in W$</li>
          </ol>
        </div>

        <div class="theorem-block">
          <span class="block-label">Subspace Test</span>
          To verify $W$ is a subspace, it suffices to check:
          <ol>
            <li>$\\mathbf{0} \\in W$</li>
            <li>$W$ is closed under linear combinations:
                $\\mathbf{u}, \\mathbf{v} \\in W$ and $c, d \\in F \\Rightarrow c\\mathbf{u} + d\\mathbf{v} \\in W$</li>
          </ol>
        </div>

        <div class="example-block">
          <span class="block-label">Example: Lines and Planes</span>
          In $\\mathbb{R}^3$:
          <ul>
            <li>Any line through the origin is a subspace (1-dimensional)</li>
            <li>Any plane through the origin is a subspace (2-dimensional)</li>
            <li>Lines/planes <em>not</em> through the origin are NOT subspaces (no zero vector)</li>
          </ul>
        </div>

        <div class="example-block">
          <span class="block-label">Example: Solution Spaces</span>
          The solution set to a homogeneous system $A\\mathbf{x} = \\mathbf{0}$ is always a subspace
          of $\\mathbb{R}^n$. This is the <strong>null space</strong> of $A$.
        </div>
      `
    },

    // Visual: Span Explorer
    {
      type: 'visual',
      render: (container) => {
        const { canvas, ctx, cleanup } = createCanvas(container, { height: 480 })
        const w = canvas.width, h = canvas.height
        const cx = w / 2, cy = h / 2
        const scale = 60

        let v1 = { x: 2, y: 1 }
        let v2 = { x: -1, y: 2 }
        let dragging = null

        function toScreen(vx, vy) {
          return { x: cx + vx * scale, y: cy - vy * scale }
        }

        function toWorld(sx, sy) {
          return { x: (sx - cx) / scale, y: (cy - sy) / scale }
        }

        function draw() {
          clearCanvas(ctx)
          drawGrid(ctx, { centerX: cx, centerY: cy, scale, color: withAlpha('#00ff88', 0.1) })

          // Draw span as a shaded region
          const det = v1.x * v2.y - v1.y * v2.x
          if (Math.abs(det) > 0.01) {
            // Span is all of R^2 - fill with translucent color
            ctx.fillStyle = withAlpha('#00ff88', 0.05)
            ctx.fillRect(0, 0, w, h)

            // Add label
            ctx.fillStyle = '#00ff88'
            ctx.font = '14px Arial'
            ctx.fillText('span = ℝ²', 20, 30)
          } else {
            // Vectors are parallel - span is a line
            ctx.save()
            ctx.strokeStyle = withAlpha('#00ff88', 0.3)
            ctx.lineWidth = 40
            const p1 = toScreen(v1.x * 10, v1.y * 10)
            const p2 = toScreen(-v1.x * 10, -v1.y * 10)
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
            ctx.restore()

            // Label
            ctx.fillStyle = '#00ff88'
            ctx.font = '14px Arial'
            ctx.fillText('span = line (dependent)', 20, 30)
          }

          // Draw axes
          ctx.strokeStyle = withAlpha('#fff', 0.3)
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(0, cy)
          ctx.lineTo(w, cy)
          ctx.moveTo(cx, 0)
          ctx.lineTo(cx, h)
          ctx.stroke()

          // Draw vectors
          const p1 = toScreen(v1.x, v1.y)
          const p2 = toScreen(v2.x, v2.y)

          drawVector(ctx, cx, cy, p1.x, p1.y, { color: '#00ff88', label: 'v₁' })
          drawVector(ctx, cx, cy, p2.x, p2.y, { color: '#ff0088', label: 'v₂' })

          // Draw endpoint handles
          ctx.fillStyle = '#00ff88'
          ctx.beginPath()
          ctx.arc(p1.x, p1.y, 6, 0, 2 * Math.PI)
          ctx.fill()

          ctx.fillStyle = '#ff0088'
          ctx.beginPath()
          ctx.arc(p2.x, p2.y, 6, 0, 2 * Math.PI)
          ctx.fill()

          // Instructions
          ctx.fillStyle = withAlpha('#fff', 0.6)
          ctx.font = '12px Arial'
          ctx.fillText('Drag vector endpoints to change span', 20, h - 20)
        }

        function onMouseDown(e) {
          const rect = canvas.getBoundingClientRect()
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top

          const p1 = toScreen(v1.x, v1.y)
          const p2 = toScreen(v2.x, v2.y)

          if (dist(mx, my, p1.x, p1.y) < 10) {
            dragging = 'v1'
          } else if (dist(mx, my, p2.x, p2.y) < 10) {
            dragging = 'v2'
          }
        }

        function onMouseMove(e) {
          if (!dragging) return
          const rect = canvas.getBoundingClientRect()
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top
          const world = toWorld(mx, my)

          if (dragging === 'v1') {
            v1.x = Math.max(-5, Math.min(5, world.x))
            v1.y = Math.max(-5, Math.min(5, world.y))
          } else if (dragging === 'v2') {
            v2.x = Math.max(-5, Math.min(5, world.x))
            v2.y = Math.max(-5, Math.min(5, world.y))
          }
        }

        function onMouseUp() {
          dragging = null
        }

        canvas.addEventListener('mousedown', onMouseDown)
        canvas.addEventListener('mousemove', onMouseMove)
        canvas.addEventListener('mouseup', onMouseUp)

        let running = true
        function animate() {
          if (!running) return
          draw()
          requestAnimationFrame(animate)
        }
        animate()

        canvas._cleanup = () => {
          running = false
          canvas.removeEventListener('mousedown', onMouseDown)
          canvas.removeEventListener('mousemove', onMouseMove)
          canvas.removeEventListener('mouseup', onMouseUp)
        }
        cleanup()
      }
    },

    // Linear Independence
    {
      type: 'content',
      html: `
        <h2>Linear Independence</h2>
        <p>
          Some vectors contain "redundancy" — one might be expressible as a combination of the others.
          We formalize this notion.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Linear Independence)</span>
          Vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ in $V$ are <strong>linearly independent</strong> if:
          $$
          c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}
          \\quad \\Rightarrow \\quad
          c_1 = \\cdots = c_k = 0
          $$
          In other words, the only linear combination that produces $\\mathbf{0}$ is the trivial one.
        </div>

        <p>
          If vectors are <em>not</em> linearly independent, they're <strong>linearly dependent</strong>,
          meaning at least one can be written as a combination of the others.
        </p>

        <div class="example-block">
          <span class="block-label">Example: Testing Independence in $\\mathbb{R}^3$</span>
          Are $\\mathbf{v}_1 = (1, 0, 1)$, $\\mathbf{v}_2 = (0, 1, 1)$, $\\mathbf{v}_3 = (1, 1, 0)$ independent?
          <br><br>
          Set up $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$:
          $$
          \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & 0 \\end{bmatrix}
          \\begin{bmatrix} c_1 \\\\ c_2 \\\\ c_3 \\end{bmatrix}
          = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}
          $$
          Row reduce to find the determinant is $-2 \\neq 0$, so the only solution is $c_1 = c_2 = c_3 = 0$.
          The vectors are <strong>independent</strong>.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          Vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ are linearly independent
          if and only if the matrix with these vectors as columns has rank $k$.
        </div>
      `
    },

    // Second Exercise
    {
      type: 'exercise',
      config: {
        id: 'd06-q2',
        type: 'multiple-choice',
        title: 'Testing Linear Independence',
        prompt: 'Which set of vectors in $\\mathbb{R}^3$ is linearly independent?',
        options: [
          { id: 'a', text: '$\\{(1, 0, 0), (2, 0, 0), (0, 1, 0)\\}$' },
          { id: 'b', text: '$\\{(1, 1, 0), (0, 1, 1), (1, 0, 1)\\}$' },
          { id: 'c', text: '$\\{(1, 2, 3), (2, 4, 6)\\}$' },
          { id: 'd', text: '$\\{(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)\\}$' }
        ],
        correctAnswer: 'b',
        hints: [
          'Check if one vector can be written as a combination of the others.',
          'For option a, notice the first two vectors are parallel.',
          'For option b, try to solve $c_1(1,1,0) + c_2(0,1,1) + c_3(1,0,1) = (0,0,0)$.',
          'Option d has 4 vectors in 3D space — can that ever be independent?'
        ],
        successMsg: 'Correct! The vectors in option b are linearly independent. Option a has two parallel vectors, option c has one vector as a multiple of the other, and option d has too many vectors for the dimension.'
      }
    },

    // Span and Basis
    {
      type: 'content',
      html: `
        <h2>Span and Basis</h2>

        <div class="definition-block">
          <span class="block-label">Definition (Span)</span>
          The <strong>span</strong> of vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ is the set of
          all their linear combinations:
          $$
          \\text{span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\}
          = \\{c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k : c_i \\in F\\}
          $$
          The span is always a subspace.
        </div>

        <p>
          The span captures "all vectors you can reach" using the given vectors. A <em>basis</em> is
          a minimal spanning set — no redundancy.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Basis)</span>
          A set $\\mathcal{B} = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\}$ is a <strong>basis</strong>
          for $V$ if:
          <ol>
            <li>$\\mathcal{B}$ is linearly independent</li>
            <li>$\\text{span}(\\mathcal{B}) = V$</li>
          </ol>
        </div>

        <div class="example-block">
          <span class="block-label">Example: Standard Basis</span>
          The <strong>standard basis</strong> for $\\mathbb{R}^n$ is:
          $$
          \\mathbf{e}_1 = (1, 0, \\ldots, 0), \\;
          \\mathbf{e}_2 = (0, 1, \\ldots, 0), \\; \\ldots, \\;
          \\mathbf{e}_n = (0, 0, \\ldots, 1)
          $$
          Every vector $(x_1, \\ldots, x_n) = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$.
        </div>

        <div class="example-block">
          <span class="block-label">Example: Polynomial Basis</span>
          The set $\\{1, x, x^2, \\ldots, x^n\\}$ is a basis for $P_n$, the space of polynomials of
          degree at most $n$.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Existence of Basis)</span>
          Every vector space has a basis. If $V$ is finite-dimensional, every basis has the same
          number of elements.
        </div>

        <p>
          This common cardinality is the <strong>dimension</strong> of the space.
        </p>
      `
    },

    // Third Exercise
    {
      type: 'exercise',
      config: {
        id: 'd06-q3',
        type: 'drag-drop',
        title: 'Vector Space Concepts',
        prompt: 'Match each concept with its correct definition.',
        items: [
          { id: 'span', text: 'Span' },
          { id: 'basis', text: 'Basis' },
          { id: 'subspace', text: 'Subspace' },
          { id: 'independence', text: 'Linear Independence' }
        ],
        targets: [
          { id: 'def1', text: 'A subset closed under addition and scalar multiplication', correctItemId: 'subspace' },
          { id: 'def2', text: 'All linear combinations of a set of vectors', correctItemId: 'span' },
          { id: 'def3', text: 'A linearly independent spanning set', correctItemId: 'basis' },
          { id: 'def4', text: 'No vector in the set is a combination of the others', correctItemId: 'independence' }
        ],
        successMsg: 'Perfect! These concepts fit together: a subspace can be described by its basis, which is an independent set whose span is the entire subspace.'
      }
    },

    // Dimension
    {
      type: 'content',
      html: `
        <h2>Dimension</h2>

        <div class="definition-block">
          <span class="block-label">Definition (Dimension)</span>
          The <strong>dimension</strong> of a vector space $V$, denoted $\\dim(V)$, is the number of
          vectors in any basis for $V$.
        </div>

        <div class="theorem-block">
          <span class="block-label">Dimension Theorem</span>
          If $V$ has dimension $n$, then:
          <ol>
            <li>Any set of more than $n$ vectors is linearly dependent</li>
            <li>Any set of fewer than $n$ vectors cannot span $V$</li>
            <li>Any linearly independent set of $n$ vectors is a basis</li>
            <li>Any spanning set of $n$ vectors is a basis</li>
          </ol>
        </div>

        <div class="example-block">
          <span class="block-label">Examples of Dimensions</span>
          <ul>
            <li>$\\dim(\\mathbb{R}^n) = n$</li>
            <li>$\\dim(P_n) = n + 1$ (basis: $\\{1, x, x^2, \\ldots, x^n\\}$)</li>
            <li>$\\dim(M_{m \\times n}) = mn$ (basis: matrices with single 1 entry)</li>
            <li>$\\dim(\\{\\mathbf{0}\\}) = 0$ (empty basis)</li>
          </ul>
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem (Dimension of Subspaces)</span>
          If $W$ is a subspace of $V$, then $\\dim(W) \\leq \\dim(V)$. Equality holds if and only if $W = V$.
        </div>

        <p>
          Dimension measures "degrees of freedom." In $\\mathbb{R}^3$, we have 3 independent directions.
          In the space of $2 \\times 2$ matrices, we have 4 independent parameters.
        </p>
      `
    },

    // Bridge Section
    {
      type: 'bridge',
      html: `
        <h2>Bridge: Proof by Induction</h2>
        <p>
          Let's prove that the intersection of two subspaces is itself a subspace. This requires
          checking the subspace criteria carefully.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          If $U$ and $W$ are subspaces of $V$, then $U \\cap W$ is also a subspace of $V$.
        </div>

        <p>
          The proof requires showing three properties. Let's build it step by step.
        </p>
      `
    },

    // Fourth Exercise
    {
      type: 'exercise',
      config: {
        id: 'd06-q4',
        type: 'proof-step',
        title: 'Intersection of Subspaces',
        prompt: 'Prove that if $U$ and $W$ are subspaces of $V$, then $U \\cap W$ is a subspace. Arrange the steps in order.',
        steps: [
          {
            id: 's1',
            text: 'Since $U$ and $W$ are subspaces, $\\mathbf{0} \\in U$ and $\\mathbf{0} \\in W$, so $\\mathbf{0} \\in U \\cap W$.'
          },
          {
            id: 's2',
            text: 'Let $\\mathbf{u}, \\mathbf{v} \\in U \\cap W$. Then $\\mathbf{u}, \\mathbf{v} \\in U$ and $\\mathbf{u}, \\mathbf{v} \\in W$.'
          },
          {
            id: 's3',
            text: 'Since $U$ is a subspace, $\\mathbf{u} + \\mathbf{v} \\in U$. Since $W$ is a subspace, $\\mathbf{u} + \\mathbf{v} \\in W$.'
          },
          {
            id: 's4',
            text: 'Therefore $\\mathbf{u} + \\mathbf{v} \\in U \\cap W$, so $U \\cap W$ is closed under addition.'
          },
          {
            id: 's5',
            text: 'Let $c \\in F$ and $\\mathbf{v} \\in U \\cap W$. Then $\\mathbf{v} \\in U$ and $\\mathbf{v} \\in W$.'
          },
          {
            id: 's6',
            text: 'Since $U$ and $W$ are subspaces, $c\\mathbf{v} \\in U$ and $c\\mathbf{v} \\in W$, so $c\\mathbf{v} \\in U \\cap W$.'
          },
          {
            id: 's7',
            text: 'Thus $U \\cap W$ is closed under scalar multiplication. By the subspace test, $U \\cap W$ is a subspace.'
          }
        ],
        correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'],
        hints: [
          'Start by showing the zero vector is in the intersection.',
          'Next prove closure under addition, then closure under scalar multiplication.',
          'For each property, use the fact that U and W are subspaces.'
        ],
        successMsg: 'Excellent proof! This shows that intersections of subspaces preserve the subspace structure. Note: the union of subspaces is generally NOT a subspace!'
      }
    },

    // Fifth Exercise
    {
      type: 'exercise',
      config: {
        id: 'd06-q5',
        type: 'multiple-choice',
        title: 'Computing Dimension',
        prompt: 'What is the dimension of the subspace $W = \\{(x, y, z, w) \\in \\mathbb{R}^4 : x + y = 0 \\text{ and } z = w\\}$?',
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '2' },
          { id: 'c', text: '3' },
          { id: 'd', text: '4' }
        ],
        correctAnswer: 'b',
        hints: [
          'The constraints $x + y = 0$ and $z = w$ reduce the degrees of freedom.',
          'Try writing a general vector in $W$ in terms of free parameters.',
          'From $x + y = 0$, we get $y = -x$. From $z = w$, we can use $z$ as a parameter.',
          'A vector in $W$ looks like $(x, -x, z, z) = x(1, -1, 0, 0) + z(0, 0, 1, 1)$.'
        ],
        successMsg: 'Correct! The subspace has dimension 2. A basis is $\\{(1, -1, 0, 0), (0, 0, 1, 1)\\}$. Each constraint reduces the dimension by 1, so we go from $\\dim(\\mathbb{R}^4) = 4$ to $4 - 2 = 2$.'
      }
    },

    // Conclusion
    {
      type: 'content',
      html: `
        <h2>The Abstract Space</h2>
        <p>
          Vector spaces are one of mathematics' great abstractions. By identifying the essential
          properties of "vector-ness," we've unified geometry, algebra, and analysis under one roof.
        </p>

        <p>
          <strong>Key Takeaways:</strong>
        </p>
        <ul>
          <li>A vector space is any set with addition and scalar multiplication satisfying 8 axioms</li>
          <li>Subspaces are closed under linear combinations and always contain $\\mathbf{0}$</li>
          <li>Linear independence means no vector is redundant</li>
          <li>A basis is a minimal spanning set — independent and spanning</li>
          <li>Dimension counts the number of basis vectors and measures degrees of freedom</li>
        </ul>

        <p>
          These concepts form the foundation for linear transformations, eigenvalues, inner product
          spaces, and much of modern mathematics. The abstract setting reveals deep structural truths
          that specific examples might hide.
        </p>

        <p>
          In the next chapter, we'll explore <em>linear transformations</em> — structure-preserving
          maps between vector spaces. This is where the power of linear algebra truly emerges.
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
