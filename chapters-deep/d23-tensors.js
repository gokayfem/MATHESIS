import { createCanvas, clearCanvas, drawGrid, drawVector, drawMatrix, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd23',
  title: 'The Tensor',
  subtitle: 'Tensors',
  theme: { accent: '#ff66aa', bg: '#050510' },
  heroImage: '../images-deep/d23.png',
  sections: [
    // ========================================
    // 1. Introduction
    // ========================================
    {
      type: 'text',
      id: 'd23-intro',
      content: `
        <h2>Beyond Vectors and Matrices</h2>
        <p>
          Vectors transform as <span class="katex-inline">v' = Av</span> under a change of basis.
          Matrices (linear maps) transform as <span class="katex-inline">M' = AMB^{-1}</span>.
          But what about objects that transform with <em>multiple</em> basis changes — objects
          that eat several vectors and covectors as input and produce numbers?
        </p>
        <p>
          These are <strong>tensors</strong>: multilinear maps that generalize vectors, covectors,
          and matrices. They are the fundamental language of differential geometry, general relativity,
          and continuum mechanics.
        </p>
        <div class="bridge-block">
          Tensors are the natural objects that describe quantities transforming under multiple
          coordinate systems simultaneously — the geometry of spacetime itself.
        </div>
      `
    },

    // ========================================
    // 2. Dual Spaces
    // ========================================
    {
      type: 'text',
      id: 'd23-dual',
      content: `
        <h2>Dual Spaces</h2>
        <p>
          Given a vector space <span class="katex-inline">V</span> over field
          <span class="katex-inline">F</span>, the <strong>dual space</strong>
          <span class="katex-inline">V^*</span> is:
        </p>
        <div class="definition-block">
          <strong>Definition (Dual Space).</strong>
          <div class="katex-display">
            V^* = \\text{Hom}(V, F) = \\{ \\phi : V \\to F \\mid \\phi \\text{ is linear} \\}
          </div>
          Elements of <span class="katex-inline">V^*</span> are called <strong>covectors</strong>
          or <strong>linear functionals</strong>.
        </div>
        <p>
          If <span class="katex-inline">\\{e_1, \\ldots, e_n\\}</span> is a basis for
          <span class="katex-inline">V</span>, there is a unique <strong>dual basis</strong>
          <span class="katex-inline">\\{e^1, \\ldots, e^n\\} \\subset V^*</span> satisfying:
        </p>
        <div class="katex-display">
          e^i(e_j) = \\delta^i_j = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases}
        </div>
        <p>
          This gives a <strong>natural pairing</strong>
          <span class="katex-inline">\\langle \\cdot, \\cdot \\rangle : V^* \\times V \\to F</span>
          via <span class="katex-inline">\\langle \\phi, v \\rangle = \\phi(v)</span>.
        </p>
        <div class="theorem-block">
          <strong>Theorem.</strong> If <span class="katex-inline">\\dim V = n</span>,
          then <span class="katex-inline">\\dim V^* = n</span>, and
          <span class="katex-inline">V \\cong V^*</span> (non-canonically).
        </div>
      `
    },

    // ========================================
    // 3. Multilinear Maps
    // ========================================
    {
      type: 'text',
      id: 'd23-multilinear',
      content: `
        <h2>Multilinear Maps</h2>
        <p>
          A map <span class="katex-inline">f: V_1 \\times \\cdots \\times V_k \\to W</span>
          is <strong>multilinear</strong> if it is linear in each argument separately:
        </p>
        <div class="definition-block">
          <strong>Definition (Multilinear Map).</strong>
          <span class="katex-inline">f</span> is multilinear if for each
          <span class="katex-inline">i</span>:
          <div class="katex-display">
            f(v_1, \\ldots, av_i + bw_i, \\ldots, v_k) = a\\,f(v_1, \\ldots, v_i, \\ldots, v_k) + b\\,f(v_1, \\ldots, w_i, \\ldots, v_k)
          </div>
        </div>
        <p><strong>Examples:</strong></p>
        <ul>
          <li>The dot product <span class="katex-inline">\\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}</span>
              is bilinear.</li>
          <li>Matrix multiplication <span class="katex-inline">(A, v) \\mapsto Av</span> is bilinear.</li>
          <li>The determinant <span class="katex-inline">\\det : V^n \\to F</span> is multilinear
              in the columns (and alternating).</li>
        </ul>
        <p>
          A <strong>tensor of type <span class="katex-inline">(k, \\ell)</span></strong>
          on <span class="katex-inline">V</span> is a multilinear map:
        </p>
        <div class="katex-display">
          T : \\underbrace{V^* \\times \\cdots \\times V^*}_{k} \\times \\underbrace{V \\times \\cdots \\times V}_{\\ell} \\to F
        </div>
        <p>
          We say <span class="katex-inline">T</span> has <strong>contravariant rank</strong>
          <span class="katex-inline">k</span> and <strong>covariant rank</strong>
          <span class="katex-inline">\\ell</span>.
        </p>
      `
    },

    // ========================================
    // 4. Tensor Products
    // ========================================
    {
      type: 'text',
      id: 'd23-product',
      content: `
        <h2>Tensor Products</h2>
        <p>
          The <strong>tensor product</strong> <span class="katex-inline">V \\otimes W</span>
          is a vector space equipped with a bilinear map
          <span class="katex-inline">\\otimes : V \\times W \\to V \\otimes W</span>
          satisfying a <strong>universal property</strong>:
        </p>
        <div class="definition-block">
          <strong>Universal Property of Tensor Product.</strong><br>
          For any vector space <span class="katex-inline">Z</span> and bilinear map
          <span class="katex-inline">f: V \\times W \\to Z</span>, there exists a unique
          linear map <span class="katex-inline">\\tilde{f}: V \\otimes W \\to Z</span> such that:
          <div class="katex-display">
            f(v, w) = \\tilde{f}(v \\otimes w) \\quad \\forall v \\in V, w \\in W
          </div>
        </div>
        <p><strong>Construction:</strong></p>
        <p>
          Start with the free vector space on <span class="katex-inline">V \\times W</span>,
          then quotient by the relations:
        </p>
        <div class="katex-display">
          \\begin{aligned}
          (v_1 + v_2, w) &\\sim (v_1, w) + (v_2, w) \\\\
          (v, w_1 + w_2) &\\sim (v, w_1) + (v, w_2) \\\\
          (av, w) &\\sim a(v, w) \\sim (v, aw)
          \\end{aligned}
        </div>
        <div class="theorem-block">
          <strong>Theorem (Dimension of Tensor Product).</strong><br>
          If <span class="katex-inline">\\dim V = m</span> and
          <span class="katex-inline">\\dim W = n</span>, then:
          <div class="katex-display">
            \\dim(V \\otimes W) = mn
          </div>
          A basis is <span class="katex-inline">\\{e_i \\otimes f_j \\mid 1 \\le i \\le m, 1 \\le j \\le n\\}</span>.
        </div>
      `
    },

    // ========================================
    // 5. Visualization: Tensor Product Explorer
    // ========================================
    {
      type: 'canvas',
      id: 'd23-viz-product',
      setup(container) {
        container.innerHTML = `
          <h3>Tensor Product Space Explorer</h3>
          <p>Explore <span class="katex-inline">V \\otimes W</span> where
             <span class="katex-inline">\\dim V = \\dim W = 2</span>.
             Build a tensor as a linear combination of basis tensors.</p>
          <div class="controls">
            <label>
              <span class="katex-inline">e_1 \\otimes f_1</span>:
              <input type="range" id="d23-c11" min="-2" max="2" step="0.1" value="1">
              <span id="d23-c11-val">1.0</span>
            </label>
            <label>
              <span class="katex-inline">e_1 \\otimes f_2</span>:
              <input type="range" id="d23-c12" min="-2" max="2" step="0.1" value="0">
              <span id="d23-c12-val">0.0</span>
            </label>
            <label>
              <span class="katex-inline">e_2 \\otimes f_1</span>:
              <input type="range" id="d23-c21" min="-2" max="2" step="0.1" value="0">
              <span id="d23-c21-val">0.0</span>
            </label>
            <label>
              <span class="katex-inline">e_2 \\otimes f_2</span>:
              <input type="range" id="d23-c22" min="-2" max="2" step="0.1" value="0">
              <span id="d23-c22-val">0.0</span>
            </label>
            <div style="margin-top: 12px;">
              <strong>Rank:</strong> <span id="d23-rank">1 (decomposable)</span>
            </div>
          </div>
          <canvas id="d23-canvas-product"></canvas>
        `
        const cvs = createCanvas(container.querySelector('#d23-canvas-product'), { height: 420 })
        const ctx = cvs.ctx
        const w = cvs.width, h = cvs.height

        // Sliders
        const c11 = container.querySelector('#d23-c11')
        const c12 = container.querySelector('#d23-c12')
        const c21 = container.querySelector('#d23-c21')
        const c22 = container.querySelector('#d23-c22')
        const c11Val = container.querySelector('#d23-c11-val')
        const c12Val = container.querySelector('#d23-c12-val')
        const c21Val = container.querySelector('#d23-c21-val')
        const c22Val = container.querySelector('#d23-c22-val')
        const rankSpan = container.querySelector('#d23-rank')

        function updateLabels() {
          c11Val.textContent = parseFloat(c11.value).toFixed(1)
          c12Val.textContent = parseFloat(c12.value).toFixed(1)
          c21Val.textContent = parseFloat(c21.value).toFixed(1)
          c22Val.textContent = parseFloat(c22.value).toFixed(1)

          // Check rank: tensor is rank-1 iff matrix has rank 1
          const a = parseFloat(c11.value)
          const b = parseFloat(c12.value)
          const c = parseFloat(c21.value)
          const d = parseFloat(c22.value)
          const det = a * d - b * c
          if (Math.abs(det) < 0.01 && (Math.abs(a) > 0.01 || Math.abs(b) > 0.01 || Math.abs(c) > 0.01 || Math.abs(d) > 0.01)) {
            rankSpan.textContent = '1 (decomposable)'
            rankSpan.style.color = '#4ade80'
          } else if (Math.abs(a) < 0.01 && Math.abs(b) < 0.01 && Math.abs(c) < 0.01 && Math.abs(d) < 0.01) {
            rankSpan.textContent = '0 (zero tensor)'
            rankSpan.style.color = '#888'
          } else {
            rankSpan.textContent = '2 (general tensor)'
            rankSpan.style.color = '#ff66aa'
          }
        }

        c11.addEventListener('input', () => { updateLabels(); draw() })
        c12.addEventListener('input', () => { updateLabels(); draw() })
        c21.addEventListener('input', () => { updateLabels(); draw() })
        c22.addEventListener('input', () => { updateLabels(); draw() })

        function draw() {
          clearCanvas(ctx, w, h, chapter.theme.bg)

          const a = parseFloat(c11.value)
          const b = parseFloat(c12.value)
          const c = parseFloat(c21.value)
          const d = parseFloat(c22.value)

          // Draw space V on the left, W on the right
          const vCx = w * 0.25, vCy = h * 0.5
          const wCx = w * 0.75, wCy = h * 0.5
          const scale = 60

          // V basis
          ctx.strokeStyle = withAlpha('#ffffff', 0.2)
          ctx.lineWidth = 1
          drawGrid(ctx, vCx, vCy, scale, scale, 4, 4)
          drawVector(ctx, vCx, vCy, [1, 0], scale, '#4ade80', 'e₁')
          drawVector(ctx, vCx, vCy, [0, 1], scale, '#60a5fa', 'e₂')

          // W basis
          drawGrid(ctx, wCx, wCy, scale, scale, 4, 4)
          drawVector(ctx, wCx, wCy, [1, 0], scale, '#fbbf24', 'f₁')
          drawVector(ctx, wCx, wCy, [0, 1], scale, '#f472b6', 'f₂')

          // Draw tensor product as a 2×2 grid of values
          ctx.font = '14px "Fira Code", monospace'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          const matCx = w * 0.5, matCy = h * 0.25
          const cellSize = 50

          // Matrix representation
          ctx.fillStyle = '#ffffff'
          ctx.fillText('T as matrix:', matCx, matCy - 60)

          const matrix = [[a, b], [c, d]]
          for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
              const x = matCx + (j - 0.5) * cellSize
              const y = matCy + (i - 0.5) * cellSize
              ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.5)
              ctx.strokeRect(x - cellSize/2, y - cellSize/2, cellSize, cellSize)
              ctx.fillStyle = '#ffffff'
              ctx.fillText(matrix[i][j].toFixed(1), x, y)
            }
          }

          // Labels
          ctx.font = '12px "Fira Code", monospace'
          ctx.fillStyle = '#888'
          ctx.textAlign = 'left'
          ctx.fillText('Space V', vCx - 40, vCy + scale * 2.5)
          ctx.fillText('Space W', wCx - 40, wCy + scale * 2.5)
        }

        updateLabels()
        draw()

        cvs._cleanup = () => {}
        return cvs._cleanup
      }
    },

    // ========================================
    // 6. Tensor Algebra
    // ========================================
    {
      type: 'text',
      id: 'd23-algebra',
      content: `
        <h2>Tensor Algebra</h2>
        <p>
          The <strong>tensor algebra</strong> of a vector space <span class="katex-inline">V</span> is:
        </p>
        <div class="definition-block">
          <strong>Definition (Tensor Algebra).</strong>
          <div class="katex-display">
            T(V) = \\bigoplus_{k=0}^{\\infty} V^{\\otimes k} = F \\oplus V \\oplus (V \\otimes V) \\oplus (V \\otimes V \\otimes V) \\oplus \\cdots
          </div>
          with multiplication given by <span class="katex-inline">\\otimes</span>.
        </div>
        <p>
          This is a <strong>graded algebra</strong>: <span class="katex-inline">T(V) = \\bigoplus T^k(V)</span>
          where <span class="katex-inline">T^k(V) = V^{\\otimes k}</span>.
        </p>
        <p><strong>Important quotients:</strong></p>
        <ul>
          <li><strong>Symmetric algebra</strong>
              <span class="katex-inline">S(V) = T(V) / I_S</span> where
              <span class="katex-inline">v \\otimes w = w \\otimes v</span>.</li>
          <li><strong>Exterior algebra</strong>
              <span class="katex-inline">\\Lambda(V) = T(V) / I_A</span> where
              <span class="katex-inline">v \\otimes w = -w \\otimes v</span>
              (hence <span class="katex-inline">v \\wedge v = 0</span>).</li>
        </ul>
        <div class="theorem-block">
          <strong>Theorem.</strong>
          <span class="katex-inline">\\dim T^k(V) = n^k</span>,
          <span class="katex-inline">\\dim S^k(V) = \\binom{n+k-1}{k}</span>,
          <span class="katex-inline">\\dim \\Lambda^k(V) = \\binom{n}{k}</span>.
        </div>
      `
    },

    // ========================================
    // 7. Determinants and Alternating Forms
    // ========================================
    {
      type: 'text',
      id: 'd23-determinant',
      content: `
        <h2>Determinants as Alternating Multilinear Maps</h2>
        <p>
          A multilinear map <span class="katex-inline">f: V^n \\to F</span> is
          <strong>alternating</strong> if swapping two arguments changes the sign:
        </p>
        <div class="katex-display">
          f(\\ldots, v_i, \\ldots, v_j, \\ldots) = -f(\\ldots, v_j, \\ldots, v_i, \\ldots)
        </div>
        <p>
          The <strong>determinant</strong> is the unique (up to scalar) alternating multilinear
          form on <span class="katex-inline">V^n</span> that equals
          <span class="katex-inline">1</span> on the standard basis.
        </p>
        <div class="definition-block">
          <strong>Wedge Product.</strong> For
          <span class="katex-inline">\\omega \\in \\Lambda^k(V)</span> and
          <span class="katex-inline">\\eta \\in \\Lambda^\\ell(V)</span>:
          <div class="katex-display">
            \\omega \\wedge \\eta \\in \\Lambda^{k+\\ell}(V)
          </div>
          This is <strong>anticommutative</strong>:
          <span class="katex-inline">\\omega \\wedge \\eta = (-1)^{k\\ell} \\eta \\wedge \\omega</span>.
        </div>
        <p>
          The top form <span class="katex-inline">\\Lambda^n(V)</span> is one-dimensional,
          and choosing a basis orientation picks a generator — the
          <strong>volume form</strong>.
        </p>
      `
    },

    // ========================================
    // 8. Tensor Fields on Manifolds
    // ========================================
    {
      type: 'text',
      id: 'd23-fields',
      content: `
        <h2>Tensor Fields</h2>
        <p>
          On a smooth manifold <span class="katex-inline">M</span>, the tangent space
          <span class="katex-inline">T_pM</span> varies with <span class="katex-inline">p</span>.
          A <strong>tensor field</strong> assigns to each point a tensor on the tangent space.
        </p>
        <div class="definition-block">
          <strong>Definition (Tensor Field).</strong> A <strong>tensor field of type
          <span class="katex-inline">(k, \\ell)</span></strong> is a smooth section of the bundle:
          <div class="katex-display">
            T^{k,\\ell}(M) = \\bigcup_{p \\in M} \\left( T_p^*M \\right)^{\\otimes k} \\otimes \\left( T_pM \\right)^{\\otimes \\ell}
          </div>
        </div>
        <p><strong>Examples:</strong></p>
        <ul>
          <li>A <span class="katex-inline">(0,0)</span>-tensor is a smooth function
              <span class="katex-inline">f: M \\to \\mathbb{R}</span>.</li>
          <li>A <span class="katex-inline">(1,0)</span>-tensor is a <strong>vector field</strong>
              (section of <span class="katex-inline">TM</span>).</li>
          <li>A <span class="katex-inline">(0,1)</span>-tensor is a <strong>differential 1-form</strong>
              (covector field).</li>
          <li>A <span class="katex-inline">(0,2)</span>-tensor is a <strong>metric tensor</strong>
              <span class="katex-inline">g: TM \\times TM \\to \\mathbb{R}</span>.</li>
        </ul>
        <p>
          Tensor fields are the fundamental objects of differential geometry and general relativity.
        </p>
      `
    },

    // ========================================
    // 9. Einstein Notation
    // ========================================
    {
      type: 'text',
      id: 'd23-einstein',
      content: `
        <h2>Einstein Notation</h2>
        <p>
          <strong>Einstein summation convention</strong>: repeated indices (one upper, one lower)
          are implicitly summed:
        </p>
        <div class="katex-display">
          v^i w_i = \\sum_{i=1}^n v^i w_i
        </div>
        <p><strong>Index conventions:</strong></p>
        <ul>
          <li><strong>Contravariant</strong> (upper) indices: components of vectors
              <span class="katex-inline">v = v^i e_i</span>.</li>
          <li><strong>Covariant</strong> (lower) indices: components of covectors
              <span class="katex-inline">\\omega = \\omega_i e^i</span>.</li>
          <li><strong>Mixed tensors</strong>:
              <span class="katex-inline">T^{i_1 \\cdots i_k}_{j_1 \\cdots j_\\ell}</span>
              are components of a <span class="katex-inline">(k, \\ell)</span>-tensor.</li>
        </ul>
        <div class="definition-block">
          <strong>Raising and Lowering Indices.</strong> A metric
          <span class="katex-inline">g_{ij}</span> with inverse
          <span class="katex-inline">g^{ij}</span> allows:
          <div class="katex-display">
            v_i = g_{ij} v^j, \\quad v^i = g^{ij} v_j
          </div>
        </div>
        <p>
          <strong>Contraction:</strong> Summing over a pair of upper/lower indices reduces rank by 2:
        </p>
        <div class="katex-display">
          T^i_i = \\sum_i T^i_i \\quad \\text{(trace)}
        </div>
        <div class="theorem-block">
          <strong>Transformation Law.</strong> Under a change of basis
          <span class="katex-inline">x^i \\to x'^i</span>:
          <div class="katex-display">
            T'^{i}_{j} = \\frac{\\partial x'^i}{\\partial x^k} \\frac{\\partial x^\\ell}{\\partial x'^j} T^k_\\ell
          </div>
        </div>
      `
    },

    // ========================================
    // 10. Exercises
    // ========================================
    {
      type: 'exercise',
      id: 'd23-q1',
      prompt: `
        <p>Let <span class="katex-inline">V = \\mathbb{R}^2</span> with basis
        <span class="katex-inline">e_1 = (1,0)</span>,
        <span class="katex-inline">e_2 = (0,1)</span>.
        Which of the following is the dual basis element
        <span class="katex-inline">e^1 \\in V^*</span>?</p>
      `,
      answers: [
        { id: 'a', latex: 'e^1(a, b) = a' },
        { id: 'b', latex: 'e^1(a, b) = b' },
        { id: 'c', latex: 'e^1(a, b) = a + b' },
        { id: 'd', latex: 'e^1(a, b) = ab' }
      ],
      correctAnswer: 'a',
      explanation: `
        The dual basis satisfies <span class="katex-inline">e^i(e_j) = \\delta^i_j</span>.
        So <span class="katex-inline">e^1(e_1) = 1</span> and
        <span class="katex-inline">e^1(e_2) = 0</span>, which means
        <span class="katex-inline">e^1(a, b) = a</span>.
      `
    },
    {
      type: 'exercise',
      id: 'd23-q2',
      prompt: `
        <p>If <span class="katex-inline">\\dim V = 3</span> and
        <span class="katex-inline">\\dim W = 4</span>, what is
        <span class="katex-inline">\\dim(V \\otimes W)</span>?</p>
      `,
      answers: [
        { id: 'a', latex: '7' },
        { id: 'b', latex: '12' },
        { id: 'c', latex: '64' },
        { id: 'd', latex: '81' }
      ],
      correctAnswer: 'b',
      explanation: `
        <span class="katex-inline">\\dim(V \\otimes W) = \\dim V \\cdot \\dim W = 3 \\cdot 4 = 12</span>.
      `
    },
    {
      type: 'exercise',
      id: 'd23-q3',
      prompt: `
        <p><strong>Proof Exercise.</strong> Verify the universal property of the tensor product.</p>
        <p>Given bilinear <span class="katex-inline">f: V \\times W \\to Z</span>,
        define <span class="katex-inline">\\tilde{f}: V \\otimes W \\to Z</span> by:</p>
        <div class="katex-display">\\tilde{f}\\left(\\sum a_{ij} (e_i \\otimes f_j)\\right) = \\sum a_{ij} f(e_i, f_j)</div>
        <p>Show this is well-defined and unique.</p>
      `,
      proof_steps: [
        {
          id: 's1',
          claim: '\\tilde{f} is linear on elementary tensors',
          explanation: 'By definition on basis elements and linearity of f.'
        },
        {
          id: 's2',
          claim: '\\tilde{f}(v \\otimes w) = f(v, w) for all v, w',
          explanation: 'Follows from bilinearity of f and construction of V ⊗ W.'
        },
        {
          id: 's3',
          claim: '\\tilde{f} is unique',
          explanation: 'Any linear map on V ⊗ W is determined by its values on basis e_i ⊗ f_j.'
        }
      ],
      correctOrder: ['s1', 's2', 's3'],
      explanation: `
        The universal property says: every bilinear map factors uniquely through the tensor product.
        This is what makes <span class="katex-inline">V \\otimes W</span> the "correct" definition.
      `
    },
    {
      type: 'exercise',
      id: 'd23-q4',
      prompt: `
        <p>Match each tensor type to its geometric interpretation:</p>
      `,
      pairs: [
        { left: '(0, 0)-tensor', right: 'Scalar field (function)' },
        { left: '(1, 0)-tensor', right: 'Vector field' },
        { left: '(0, 1)-tensor', right: 'Covector field (1-form)' },
        { left: '(0, 2)-tensor', right: 'Metric or bilinear form' },
        { left: '(1, 1)-tensor', right: 'Linear map / endomorphism' }
      ],
      explanation: `
        Tensors are classified by how many vectors and covectors they eat.
        A <span class="katex-inline">(k, \\ell)</span>-tensor eats
        <span class="katex-inline">k</span> covectors and
        <span class="katex-inline">\\ell</span> vectors.
      `
    },
    {
      type: 'exercise',
      id: 'd23-q5',
      prompt: `
        <p>In Einstein notation, which expression is equivalent to
        <span class="katex-inline">\\sum_{i=1}^n A^i_j B^j</span>?</p>
      `,
      answers: [
        { id: 'a', latex: 'A^i_j B^j' },
        { id: 'b', latex: 'A_i^j B_j' },
        { id: 'c', latex: 'A^j_i B^i' },
        { id: 'd', latex: 'A^i B_i' }
      ],
      correctAnswer: 'a',
      explanation: `
        Einstein convention: repeated indices (one up, one down) are summed.
        <span class="katex-inline">A^i_j B^j = \\sum_j A^i_j B^j</span>.
        The free index <span class="katex-inline">i</span> remains.
      `
    },

    // ========================================
    // 11. Bridge to the Next Chapter
    // ========================================
    {
      type: 'text',
      id: 'd23-bridge',
      content: `
        <h2>The Language of Geometry</h2>
        <p>
          Tensors are the fundamental objects of differential geometry. They describe:
        </p>
        <ul>
          <li><strong>How quantities transform</strong> under coordinate changes.</li>
          <li><strong>Multilinear relationships</strong> between vectors and covectors.</li>
          <li><strong>Intrinsic geometry</strong> independent of any embedding.</li>
        </ul>
        <div class="bridge-block">
          In general relativity, the metric tensor <span class="katex-inline">g_{\\mu\\nu}</span>
          encodes the curvature of spacetime itself. Tensors are not just mathematical abstractions —
          they are the language in which the universe describes its own geometry.
        </div>
        <p>
          Next, we turn to <strong>differential forms</strong> — the antisymmetric tensors that
          give us integration on manifolds and the generalized Stokes' theorem.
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
