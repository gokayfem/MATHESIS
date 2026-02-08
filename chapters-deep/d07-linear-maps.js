import { createCanvas, clearCanvas, drawGrid, drawVector, drawMatrix, drawGlow, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

// Matrix transformation visualization state
let transformState = {
  matrix: [[1, 0], [0, 1]], // Identity matrix
  animating: false,
  showEigenvectors: true,
  showGrid: true
}

function createMatrixTransformViz(container) {
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })

  let rafId = null
  let isDragging = false
  let draggedElement = null

  // Grid parameters
  const gridSize = 20
  const gridSpacing = 20
  const centerX = canvas.width / 2
  const centerY = canvas.height / 2

  // Matrix control state
  const controls = {
    a11: 1, a12: 0,
    a21: 0, a22: 1
  }

  // Create control panel
  const controlPanel = document.createElement('div')
  controlPanel.className = 'matrix-controls'
  controlPanel.style.cssText = 'margin-top: 12px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;'

  const createSlider = (label, key, min = -2, max = 2, step = 0.1) => {
    const wrapper = document.createElement('div')
    const labelEl = document.createElement('label')
    labelEl.textContent = `${label}: `
    labelEl.style.cssText = 'font-size: 14px; color: #00ff88;'

    const valueSpan = document.createElement('span')
    valueSpan.textContent = controls[key].toFixed(2)
    valueSpan.style.cssText = 'color: #fff; margin-left: 8px;'

    const slider = document.createElement('input')
    slider.type = 'range'
    slider.min = min
    slider.max = max
    slider.step = step
    slider.value = controls[key]
    slider.style.cssText = 'width: 100%; margin-top: 4px;'

    slider.addEventListener('input', (e) => {
      controls[key] = parseFloat(e.target.value)
      valueSpan.textContent = controls[key].toFixed(2)
      transformState.matrix = [[controls.a11, controls.a12], [controls.a21, controls.a22]]
    })

    wrapper.appendChild(labelEl)
    wrapper.appendChild(valueSpan)
    wrapper.appendChild(slider)
    return wrapper
  }

  controlPanel.appendChild(createSlider('a₁₁', 'a11'))
  controlPanel.appendChild(createSlider('a₁₂', 'a12'))
  controlPanel.appendChild(createSlider('a₂₁', 'a21'))
  controlPanel.appendChild(createSlider('a₂₂', 'a22'))

  // Preset buttons
  const presetPanel = document.createElement('div')
  presetPanel.style.cssText = 'margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;'

  const presets = [
    { name: 'Identity', matrix: [[1, 0], [0, 1]] },
    { name: 'Rotation 90°', matrix: [[0, -1], [1, 0]] },
    { name: 'Reflection', matrix: [[1, 0], [0, -1]] },
    { name: 'Shear', matrix: [[1, 1], [0, 1]] },
    { name: 'Scale 2×', matrix: [[2, 0], [0, 2]] },
    { name: 'Projection', matrix: [[1, 0], [0, 0]] }
  ]

  presets.forEach(preset => {
    const btn = document.createElement('button')
    btn.textContent = preset.name
    btn.style.cssText = 'padding: 6px 12px; background: #00ff88; color: #050510; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;'
    btn.addEventListener('click', () => {
      controls.a11 = preset.matrix[0][0]
      controls.a12 = preset.matrix[0][1]
      controls.a21 = preset.matrix[1][0]
      controls.a22 = preset.matrix[1][1]
      transformState.matrix = preset.matrix

      // Update sliders
      const sliders = controlPanel.querySelectorAll('input[type="range"]')
      sliders[0].value = controls.a11
      sliders[1].value = controls.a12
      sliders[2].value = controls.a21
      sliders[3].value = controls.a22

      const spans = controlPanel.querySelectorAll('span')
      spans[0].textContent = controls.a11.toFixed(2)
      spans[1].textContent = controls.a12.toFixed(2)
      spans[2].textContent = controls.a21.toFixed(2)
      spans[3].textContent = controls.a22.toFixed(2)
    })
    presetPanel.appendChild(btn)
  })

  container.appendChild(controlPanel)
  container.appendChild(presetPanel)

  // Toggle buttons
  const togglePanel = document.createElement('div')
  togglePanel.style.cssText = 'margin-top: 12px; display: flex; gap: 8px;'

  const toggleEigen = document.createElement('button')
  toggleEigen.textContent = 'Show Eigenvectors'
  toggleEigen.style.cssText = 'padding: 6px 12px; background: #00ff88; color: #050510; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;'
  toggleEigen.addEventListener('click', () => {
    transformState.showEigenvectors = !transformState.showEigenvectors
    toggleEigen.style.background = transformState.showEigenvectors ? '#00ff88' : '#333'
    toggleEigen.style.color = transformState.showEigenvectors ? '#050510' : '#888'
  })
  togglePanel.appendChild(toggleEigen)

  container.appendChild(togglePanel)

  // Apply matrix transformation to a point
  const transform = (x, y) => {
    const [[a, b], [c, d]] = transformState.matrix
    return [a * x + b * y, c * x + d * y]
  }

  // Calculate eigenvalues and eigenvectors
  const calculateEigen = () => {
    const [[a, b], [c, d]] = transformState.matrix

    // Characteristic equation: det(A - λI) = 0
    // λ² - (a+d)λ + (ad-bc) = 0
    const trace = a + d
    const det = a * d - b * c

    const discriminant = trace * trace - 4 * det

    if (discriminant < 0) return null // Complex eigenvalues

    const lambda1 = (trace + Math.sqrt(discriminant)) / 2
    const lambda2 = (trace - Math.sqrt(discriminant)) / 2

    const eigenvectors = []

    // For each eigenvalue, find eigenvector
    const findEigenvector = (lambda) => {
      // (A - λI)v = 0
      const m11 = a - lambda
      const m12 = b
      const m21 = c
      const m22 = d - lambda

      // If m12 ≠ 0, use [-m12, m11]
      if (Math.abs(m12) > 0.001) {
        return [-m12, m11]
      }
      // If m21 ≠ 0, use [m22, -m21]
      if (Math.abs(m21) > 0.001) {
        return [m22, -m21]
      }
      // Standard basis vector
      return [1, 0]
    }

    if (Math.abs(lambda1 - lambda2) > 0.001) {
      eigenvectors.push({ value: lambda1, vector: findEigenvector(lambda1) })
      eigenvectors.push({ value: lambda2, vector: findEigenvector(lambda2) })
    } else {
      eigenvectors.push({ value: lambda1, vector: findEigenvector(lambda1) })
    }

    return eigenvectors
  }

  // Render function
  const render = () => {
    clearCanvas(canvas, ctx)

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.scale(1, -1) // Flip y-axis for mathematical coordinates

    // Draw original grid (faint)
    if (transformState.showGrid) {
      ctx.strokeStyle = withAlpha('#ffffff', 0.1)
      ctx.lineWidth = 1

      for (let i = -gridSize; i <= gridSize; i++) {
        ctx.beginPath()
        ctx.moveTo(i * gridSpacing, -gridSize * gridSpacing)
        ctx.lineTo(i * gridSpacing, gridSize * gridSpacing)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(-gridSize * gridSpacing, i * gridSpacing)
        ctx.lineTo(gridSize * gridSpacing, i * gridSpacing)
        ctx.stroke()
      }
    }

    // Draw transformed grid
    ctx.strokeStyle = withAlpha('#00ff88', 0.3)
    ctx.lineWidth = 1.5

    for (let i = -gridSize; i <= gridSize; i++) {
      ctx.beginPath()
      for (let j = -gridSize; j <= gridSize; j++) {
        const [tx, ty] = transform(i * gridSpacing, j * gridSpacing)
        if (j === -gridSize) {
          ctx.moveTo(tx, ty)
        } else {
          ctx.lineTo(tx, ty)
        }
      }
      ctx.stroke()
    }

    for (let j = -gridSize; j <= gridSize; j++) {
      ctx.beginPath()
      for (let i = -gridSize; i <= gridSize; i++) {
        const [tx, ty] = transform(i * gridSpacing, j * gridSpacing)
        if (i === -gridSize) {
          ctx.moveTo(tx, ty)
        } else {
          ctx.lineTo(tx, ty)
        }
      }
      ctx.stroke()
    }

    // Draw basis vectors (transformed)
    const [e1x, e1y] = transform(60, 0)
    const [e2x, e2y] = transform(0, 60)

    drawVector(ctx, 0, 0, e1x, e1y, '#ff4444', 3)
    drawVector(ctx, 0, 0, e2x, e2y, '#4444ff', 3)

    // Draw eigenvectors
    if (transformState.showEigenvectors) {
      const eigen = calculateEigen()
      if (eigen) {
        eigen.forEach((e, idx) => {
          const [vx, vy] = e.vector
          const len = Math.sqrt(vx * vx + vy * vy)
          const scale = 80 / len

          const color = idx === 0 ? '#ffff00' : '#ff00ff'

          // Draw line through origin
          ctx.strokeStyle = withAlpha(color, 0.3)
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(-vx * scale * 3, -vy * scale * 3)
          ctx.lineTo(vx * scale * 3, vy * scale * 3)
          ctx.stroke()

          // Draw vector
          drawVector(ctx, 0, 0, vx * scale, vy * scale, color, 3)

          // Draw label (eigenvalue)
          ctx.save()
          ctx.scale(1, -1) // Flip back for text
          ctx.fillStyle = color
          ctx.font = '14px monospace'
          ctx.fillText(`λ=${e.value.toFixed(2)}`, vx * scale + 10, -vy * scale - 10)
          ctx.restore()
        })
      }
    }

    // Draw axes
    ctx.strokeStyle = withAlpha('#ffffff', 0.5)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(-canvas.width / 2, 0)
    ctx.lineTo(canvas.width / 2, 0)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, -canvas.height / 2)
    ctx.lineTo(0, canvas.height / 2)
    ctx.stroke()

    ctx.restore()

    rafId = requestAnimationFrame(render)
  }

  render()

  canvas._cleanup = () => {
    if (rafId) cancelAnimationFrame(rafId)
    cleanup()
  }

  return canvas
}

const chapter = {
  id: 'd07',
  title: 'The Map',
  subtitle: 'Linear Transformations',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d07.png',

  sections: [
    {
      id: 'd07-intro',
      title: 'Introduction',
      content: `
        <p>
          In our journey through linear algebra, we have studied vector spaces as static structures—
          collections of vectors with operations that satisfy certain axioms. Now we turn to the
          <em>dynamics</em> of linear algebra: the functions that map one vector space to another
          while preserving the linear structure.
        </p>

        <p>
          Linear transformations are the fundamental morphisms of linear algebra. They are the
          functions that "respect" vector addition and scalar multiplication, and they form the
          bridge between abstract vector spaces and concrete matrix computations. Understanding
          linear maps is essential for applications ranging from computer graphics and differential
          equations to quantum mechanics and machine learning.
        </p>

        <div class="definition-block">
          <strong>Definition (Linear Transformation):</strong>
          Let $V$ and $W$ be vector spaces over a field $F$. A function $T: V \\to W$ is called
          a <strong>linear transformation</strong> (or <strong>linear map</strong>) if for all
          $u, v \\in V$ and all $\\alpha, \\beta \\in F$, we have:
          $$T(\\alpha u + \\beta v) = \\alpha T(u) + \\beta T(v)$$
        </div>

        <p>
          This single equation encapsulates two fundamental properties:
        </p>
        <ul>
          <li><strong>Additivity:</strong> $T(u + v) = T(u) + T(v)$ (set $\\alpha = \\beta = 1$)</li>
          <li><strong>Homogeneity:</strong> $T(\\alpha v) = \\alpha T(v)$ (set $u = 0$ or $\\beta = 0$)</li>
        </ul>

        <p class="bridge-note">
          <strong>Bridge to Category Theory:</strong> Linear transformations are the morphisms in
          the category of vector spaces. The identity map is the identity morphism, and composition
          of linear maps is associative. This categorical perspective reveals that what truly
          matters in mathematics is not the objects themselves, but the structure-preserving maps
          between them.
        </p>
      `
    },

    {
      id: 'd07-examples',
      title: 'Examples of Linear Transformations',
      content: `
        <div class="example-block">
          <strong>Example 1 (Geometric Transformations in ℝ²):</strong>
          <ul>
            <li><strong>Rotation by angle θ:</strong>
              $T(x, y) = (x\\cos\\theta - y\\sin\\theta, x\\sin\\theta + y\\cos\\theta)$
            </li>
            <li><strong>Reflection across x-axis:</strong> $T(x, y) = (x, -y)$</li>
            <li><strong>Scaling by factor k:</strong> $T(x, y) = (kx, ky)$</li>
            <li><strong>Shear transformation:</strong> $T(x, y) = (x + ky, y)$</li>
            <li><strong>Projection onto x-axis:</strong> $T(x, y) = (x, 0)$</li>
          </ul>
          Each of these preserves linearity and can be represented by a $2 \\times 2$ matrix.
        </div>

        <div class="example-block">
          <strong>Example 2 (Differentiation):</strong>
          Let $V = C^\\infty(\\mathbb{R})$ be the vector space of infinitely differentiable functions.
          The derivative operator $D: V \\to V$ defined by $D(f) = f'$ is linear:
          $$D(\\alpha f + \\beta g) = (\\alpha f + \\beta g)' = \\alpha f' + \\beta g' = \\alpha D(f) + \\beta D(g)$$
        </div>

        <div class="example-block">
          <strong>Example 3 (Integration):</strong>
          The definite integral operator $I: C([0,1]) \\to \\mathbb{R}$ defined by
          $I(f) = \\int_0^1 f(x)\\,dx$ is linear:
          $$I(\\alpha f + \\beta g) = \\int_0^1 (\\alpha f + \\beta g)\\,dx = \\alpha \\int_0^1 f + \\beta \\int_0^1 g = \\alpha I(f) + \\beta I(g)$$
        </div>

        <div class="example-block">
          <strong>Non-Example:</strong>
          The function $T: \\mathbb{R} \\to \\mathbb{R}$ defined by $T(x) = x + 1$ is <em>not</em>
          linear because $T(0) = 1 \\neq 0$. In fact, every linear transformation must map the zero
          vector to the zero vector: $T(0) = T(0 \\cdot v) = 0 \\cdot T(v) = 0$.
        </div>
      `
    },

    {
      id: 'd07-matrix-rep',
      title: 'Matrix Representation',
      content: `
        <p>
          One of the most powerful results in linear algebra is that every linear transformation
          between finite-dimensional vector spaces can be represented by a matrix. This connection
          transforms abstract linear maps into concrete computational objects.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Matrix Representation):</strong>
          Let $V$ and $W$ be finite-dimensional vector spaces with bases
          $\\mathcal{B}_V = \\{v_1, \\ldots, v_n\\}$ and $\\mathcal{B}_W = \\{w_1, \\ldots, w_m\\}$.
          Every linear transformation $T: V \\to W$ is uniquely represented by an $m \\times n$
          matrix $[T]$ whose $j$-th column contains the coordinates of $T(v_j)$ with respect to
          $\\mathcal{B}_W$.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          For any $v \\in V$, write $v = c_1 v_1 + \\cdots + c_n v_n$ in the basis $\\mathcal{B}_V$.
          By linearity:
          $$T(v) = T(c_1 v_1 + \\cdots + c_n v_n) = c_1 T(v_1) + \\cdots + c_n T(v_n)$$

          Thus $T$ is completely determined by its action on the basis vectors $v_1, \\ldots, v_n$.

          For each $j$, write $T(v_j)$ in the basis $\\mathcal{B}_W$:
          $$T(v_j) = a_{1j} w_1 + a_{2j} w_2 + \\cdots + a_{mj} w_m$$

          The matrix $[T] = [a_{ij}]$ with these coefficients represents $T$: if
          $[v]_{\\mathcal{B}_V} = (c_1, \\ldots, c_n)^T$, then
          $[T(v)]_{\\mathcal{B}_W} = [T] \\cdot [v]_{\\mathcal{B}_V}$.
        </div>

        <div class="example-block">
          <strong>Example (Rotation Matrix):</strong>
          Consider rotation by angle $\\theta$ in $\\mathbb{R}^2$. Using the standard basis
          $\\{e_1, e_2\\}$:
          $$T(e_1) = T(1, 0) = (\\cos\\theta, \\sin\\theta)$$
          $$T(e_2) = T(0, 1) = (-\\sin\\theta, \\cos\\theta)$$

          Therefore, the matrix representation is:
          $$[T] = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
        </div>

        <p>
          This representation theorem tells us that the space of linear transformations
          $\\mathcal{L}(V, W)$ is isomorphic to the space of $m \\times n$ matrices $M_{m \\times n}(F)$.
          Both are vector spaces of dimension $mn$.
        </p>
      `
    },

    {
      id: 'd07-visualization',
      title: 'Interactive Transformation',
      content: `
        <p>
          Explore how a $2 \\times 2$ matrix transforms the plane. The original grid is shown in
          faint white, while the transformed grid appears in green. The red and blue vectors show
          where the standard basis vectors $e_1$ and $e_2$ are mapped. Yellow and magenta lines
          indicate eigenvectors—special directions that are only scaled, not rotated.
        </p>
      `,
      init(container) {
        createMatrixTransformViz(container)
      }
    },

    {
      id: 'd07-kernel-image',
      title: 'Kernel and Image',
      content: `
        <p>
          Every linear transformation has two fundamental subspaces associated with it: the kernel
          and the image. These subspaces capture essential information about the transformation's
          behavior.
        </p>

        <div class="definition-block">
          <strong>Definition (Kernel and Image):</strong>
          Let $T: V \\to W$ be a linear transformation.
          <ul>
            <li>The <strong>kernel</strong> (or <strong>null space</strong>) of $T$ is:
              $$\\ker(T) = \\{v \\in V : T(v) = 0\\}$$
            </li>
            <li>The <strong>image</strong> (or <strong>range</strong>) of $T$ is:
              $$\\text{im}(T) = \\{w \\in W : w = T(v) \\text{ for some } v \\in V\\}$$
            </li>
          </ul>
        </div>

        <div class="theorem-block">
          <strong>Theorem:</strong>
          If $T: V \\to W$ is a linear transformation, then $\\ker(T)$ is a subspace of $V$ and
          $\\text{im}(T)$ is a subspace of $W$.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          For $\\ker(T)$: We have $0 \\in \\ker(T)$ since $T(0) = 0$. If $u, v \\in \\ker(T)$ and
          $\\alpha \\in F$, then:
          $$T(u + v) = T(u) + T(v) = 0 + 0 = 0$$
          $$T(\\alpha u) = \\alpha T(u) = \\alpha \\cdot 0 = 0$$
          So $\\ker(T)$ is closed under addition and scalar multiplication, hence a subspace.

          For $\\text{im}(T)$: We have $0 \\in \\text{im}(T)$ since $T(0) = 0$. If $w_1, w_2 \\in \\text{im}(T)$,
          then $w_1 = T(v_1)$ and $w_2 = T(v_2)$ for some $v_1, v_2 \\in V$. Thus:
          $$w_1 + w_2 = T(v_1) + T(v_2) = T(v_1 + v_2) \\in \\text{im}(T)$$
          $$\\alpha w_1 = \\alpha T(v_1) = T(\\alpha v_1) \\in \\text{im}(T)$$
          So $\\text{im}(T)$ is a subspace of $W$.
        </div>

        <div class="definition-block">
          <strong>Definition (Rank and Nullity):</strong>
          <ul>
            <li>The <strong>rank</strong> of $T$ is $\\text{rank}(T) = \\dim(\\text{im}(T))$</li>
            <li>The <strong>nullity</strong> of $T$ is $\\text{nullity}(T) = \\dim(\\ker(T))$</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Example (Projection):</strong>
          Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be projection onto the $xy$-plane:
          $T(x, y, z) = (x, y, 0)$.
          <ul>
            <li>$\\ker(T) = \\{(0, 0, z) : z \\in \\mathbb{R}\\}$ (the $z$-axis), so $\\text{nullity}(T) = 1$</li>
            <li>$\\text{im}(T) = \\{(x, y, 0) : x, y \\in \\mathbb{R}\\}$ (the $xy$-plane), so $\\text{rank}(T) = 2$</li>
          </ul>
          Note that $1 + 2 = 3 = \\dim(\\mathbb{R}^3)$.
        </div>
      `
    },

    {
      id: 'd07-rank-nullity',
      title: 'The Rank-Nullity Theorem',
      content: `
        <p>
          One of the most important theorems in linear algebra connects the dimensions of the
          kernel and image of a linear transformation. This result has profound implications for
          solving linear systems, understanding invertibility, and analyzing the structure of
          linear maps.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Rank-Nullity Theorem):</strong>
          Let $T: V \\to W$ be a linear transformation, where $V$ is finite-dimensional. Then:
          $$\\dim(V) = \\dim(\\ker(T)) + \\dim(\\text{im}(T))$$

          Equivalently: $\\dim(V) = \\text{nullity}(T) + \\text{rank}(T)$.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          Let $n = \\dim(V)$ and $k = \\dim(\\ker(T))$. Choose a basis $\\{u_1, \\ldots, u_k\\}$
          for $\\ker(T)$. By the basis extension theorem, extend this to a basis
          $\\{u_1, \\ldots, u_k, v_1, \\ldots, v_{n-k}\\}$ for $V$.

          We claim that $\\{T(v_1), \\ldots, T(v_{n-k})\\}$ is a basis for $\\text{im}(T)$.

          <strong>Spanning:</strong> For any $w \\in \\text{im}(T)$, we have $w = T(v)$ for some
          $v \\in V$. Write:
          $$v = c_1 u_1 + \\cdots + c_k u_k + d_1 v_1 + \\cdots + d_{n-k} v_{n-k}$$

          Then:
          $$w = T(v) = c_1 T(u_1) + \\cdots + c_k T(u_k) + d_1 T(v_1) + \\cdots + d_{n-k} T(v_{n-k})$$
          $$= 0 + \\cdots + 0 + d_1 T(v_1) + \\cdots + d_{n-k} T(v_{n-k})$$

          since each $u_i \\in \\ker(T)$. So $\\{T(v_1), \\ldots, T(v_{n-k})\\}$ spans $\\text{im}(T)$.

          <strong>Linear independence:</strong> Suppose
          $d_1 T(v_1) + \\cdots + d_{n-k} T(v_{n-k}) = 0$.

          By linearity, $T(d_1 v_1 + \\cdots + d_{n-k} v_{n-k}) = 0$, so
          $d_1 v_1 + \\cdots + d_{n-k} v_{n-k} \\in \\ker(T)$.

          Thus we can write:
          $$d_1 v_1 + \\cdots + d_{n-k} v_{n-k} = c_1 u_1 + \\cdots + c_k u_k$$

          Rearranging: $c_1 u_1 + \\cdots + c_k u_k - d_1 v_1 - \\cdots - d_{n-k} v_{n-k} = 0$.

          Since $\\{u_1, \\ldots, u_k, v_1, \\ldots, v_{n-k}\\}$ is linearly independent, all
          coefficients must be zero: $c_i = 0$ and $d_j = 0$ for all $i, j$.

          Therefore $\\{T(v_1), \\ldots, T(v_{n-k})\\}$ is linearly independent.

          We conclude that $\\dim(\\text{im}(T)) = n - k$, so
          $\\dim(V) = k + (n - k) = \\dim(\\ker(T)) + \\dim(\\text{im}(T))$.
        </div>

        <div class="example-block">
          <strong>Corollary (Injectivity and Surjectivity):</strong>
          Let $T: V \\to W$ be a linear transformation with $\\dim(V) = \\dim(W) = n$.
          <ul>
            <li>$T$ is <strong>injective</strong> (one-to-one) if and only if $\\ker(T) = \\{0\\}$</li>
            <li>$T$ is <strong>surjective</strong> (onto) if and only if $\\text{im}(T) = W$</li>
            <li>$T$ is <strong>bijective</strong> (invertible) if and only if $\\ker(T) = \\{0\\}$
                and $\\text{im}(T) = W$, which by rank-nullity are equivalent when $\\dim(V) = \\dim(W)$</li>
          </ul>
        </div>
      `
    },

    {
      id: 'd07-eigenvalues',
      title: 'Eigenvalues and Eigenvectors',
      content: `
        <p>
          Among all vectors in a space, eigenvectors are special: they are vectors that a linear
          transformation merely scales, without changing their direction. Understanding eigenvectors
          reveals the intrinsic geometry of a transformation.
        </p>

        <div class="definition-block">
          <strong>Definition (Eigenvalue and Eigenvector):</strong>
          Let $T: V \\to V$ be a linear operator (a linear transformation from a space to itself).
          A scalar $\\lambda \\in F$ is an <strong>eigenvalue</strong> of $T$ if there exists a
          nonzero vector $v \\in V$ such that:
          $$T(v) = \\lambda v$$

          Such a vector $v$ is called an <strong>eigenvector</strong> corresponding to $\\lambda$.

          For a matrix $A$, this becomes: $Av = \\lambda v$.
        </div>

        <p>
          The equation $Av = \\lambda v$ can be rewritten as $(A - \\lambda I)v = 0$. For this to
          have a nonzero solution $v$, the matrix $(A - \\lambda I)$ must be singular, i.e.,
          $\\det(A - \\lambda I) = 0$.
        </p>

        <div class="definition-block">
          <strong>Definition (Characteristic Polynomial):</strong>
          The <strong>characteristic polynomial</strong> of an $n \\times n$ matrix $A$ is:
          $$p_A(\\lambda) = \\det(A - \\lambda I)$$

          The eigenvalues of $A$ are the roots of the characteristic polynomial.
        </div>

        <div class="example-block">
          <strong>Example (Finding Eigenvalues of a 2×2 Matrix):</strong>
          Let $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}$. Find the eigenvalues.

          $$\\det(A - \\lambda I) = \\det\\begin{pmatrix} 3-\\lambda & 1 \\\\ 0 & 2-\\lambda \\end{pmatrix}$$
          $$= (3-\\lambda)(2-\\lambda) - 0 = (3-\\lambda)(2-\\lambda)$$

          Setting this to zero: $(3-\\lambda)(2-\\lambda) = 0$, so $\\lambda = 3$ or $\\lambda = 2$.

          For $\\lambda = 3$: $(A - 3I)v = 0$ gives
          $\\begin{pmatrix} 0 & 1 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} v_1 \\\\ v_2 \\end{pmatrix} = 0$,
          so $v_2 = 0$. Eigenvector: $v = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.

          For $\\lambda = 2$: $(A - 2I)v = 0$ gives
          $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} v_1 \\\\ v_2 \\end{pmatrix} = 0$,
          so $v_1 + v_2 = 0$. Eigenvector: $v = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$.
        </div>

        <div class="definition-block">
          <strong>Definition (Eigenspace):</strong>
          For an eigenvalue $\\lambda$, the <strong>eigenspace</strong> $E_\\lambda$ is:
          $$E_\\lambda = \\ker(T - \\lambda I) = \\{v \\in V : T(v) = \\lambda v\\}$$

          This is a subspace of $V$, containing all eigenvectors for $\\lambda$ plus the zero vector.
        </div>

        <div class="theorem-block">
          <strong>Theorem (Eigenspaces are Independent):</strong>
          Eigenvectors corresponding to distinct eigenvalues are linearly independent.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          Suppose $v_1, \\ldots, v_k$ are eigenvectors with distinct eigenvalues
          $\\lambda_1, \\ldots, \\lambda_k$. Assume for contradiction that they are linearly dependent.
          Choose the smallest such dependent set, and write:
          $$c_1 v_1 + \\cdots + c_k v_k = 0$$
          with all $c_i \\neq 0$ (since it's minimal).

          Apply $T$: $c_1 \\lambda_1 v_1 + \\cdots + c_k \\lambda_k v_k = 0$.

          Multiply the original equation by $\\lambda_1$:
          $c_1 \\lambda_1 v_1 + \\cdots + c_k \\lambda_1 v_k = 0$.

          Subtract: $c_2(\\lambda_2 - \\lambda_1)v_2 + \\cdots + c_k(\\lambda_k - \\lambda_1)v_k = 0$.

          Since the $\\lambda_i$ are distinct, this is a nontrivial linear combination of fewer
          eigenvectors equal to zero, contradicting minimality. Therefore, eigenvectors with
          distinct eigenvalues are linearly independent.
        </div>
      `
    },

    {
      id: 'd07-diagonalization',
      title: 'Diagonalization',
      content: `
        <p>
          A matrix is diagonalizable if it can be written as $A = PDP^{-1}$ where $D$ is diagonal.
          This is one of the most useful decompositions in linear algebra, simplifying matrix
          powers, differential equations, and countless other applications.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Diagonalization):</strong>
          An $n \\times n$ matrix $A$ is diagonalizable if and only if it has $n$ linearly
          independent eigenvectors. In this case, $A = PDP^{-1}$ where:
          <ul>
            <li>$D$ is a diagonal matrix with eigenvalues on the diagonal</li>
            <li>$P$ is a matrix whose columns are the corresponding eigenvectors</li>
          </ul>
        </div>

        <div class="proof-block">
          <strong>Sketch:</strong>
          If $A = PDP^{-1}$, then $AP = PD$. Writing $P = [v_1 \\mid \\cdots \\mid v_n]$ and
          $D = \\text{diag}(\\lambda_1, \\ldots, \\lambda_n)$:
          $$A[v_1 \\mid \\cdots \\mid v_n] = [v_1 \\mid \\cdots \\mid v_n]\\begin{pmatrix} \\lambda_1 & & \\\\ & \\ddots & \\\\ & & \\lambda_n \\end{pmatrix}$$

          This gives $Av_i = \\lambda_i v_i$ for each $i$, so the columns of $P$ are eigenvectors.
          Conversely, if we have $n$ linearly independent eigenvectors, form $P$ and $D$ this way.
        </div>

        <div class="example-block">
          <strong>Example (Diagonalizing a Symmetric Matrix):</strong>
          Let $A = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 \\end{pmatrix}$. This is symmetric, so it's
          guaranteed to be diagonalizable with real eigenvalues.

          Characteristic polynomial:
          $\\det(A - \\lambda I) = (4-\\lambda)(1-\\lambda) - 4 = \\lambda^2 - 5\\lambda = \\lambda(\\lambda - 5)$.

          Eigenvalues: $\\lambda = 0, 5$.

          For $\\lambda = 0$: eigenvector $v_1 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$
          (after normalizing).

          For $\\lambda = 5$: eigenvector $v_2 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$
          (after normalizing).

          Thus $A = PDP^{-1}$ with
          $P = \\begin{pmatrix} 1 & 2 \\\\ -2 & 1 \\end{pmatrix}$ and
          $D = \\begin{pmatrix} 0 & 0 \\\\ 0 & 5 \\end{pmatrix}$.
        </div>

        <div class="theorem-block">
          <strong>Theorem (Spectral Theorem for Symmetric Matrices):</strong>
          Every real symmetric matrix is diagonalizable by an orthogonal matrix. That is, if
          $A = A^T$, then $A = QDQ^T$ where $Q$ is orthogonal ($Q^T Q = I$) and $D$ is diagonal.

          Moreover, all eigenvalues are real, and eigenvectors corresponding to distinct eigenvalues
          are orthogonal.
        </div>

        <p>
          The spectral theorem is a cornerstone of applied linear algebra, with applications in:
        </p>
        <ul>
          <li><strong>Principal Component Analysis (PCA):</strong> Finding directions of maximum variance</li>
          <li><strong>Quantum Mechanics:</strong> Observable operators are Hermitian (complex analogue of symmetric)</li>
          <li><strong>Graph Theory:</strong> The Laplacian matrix reveals connectivity structure</li>
          <li><strong>Optimization:</strong> Positive definite matrices determine convexity</li>
        </ul>

        <p class="bridge-note">
          <strong>Looking Ahead:</strong> The concept of diagonalization extends to the singular
          value decomposition (SVD), which works for <em>any</em> matrix, not just square ones.
          The SVD is arguably the most important matrix factorization in computational linear algebra.
        </p>
      `
    },

    {
      id: 'd07-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of linear transformations, eigenvalues, and diagonalization.</p>
      `,
      exercises: [
        {
          id: 'd07-q1',
          type: 'multiple-choice',
          prompt: `Which of the following functions $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ is a linear transformation?`,
          options: [
            { id: 'a', text: '$T(x, y) = (x + y, 2x - y)$' },
            { id: 'b', text: '$T(x, y) = (x^2, y^2)$' },
            { id: 'c', text: '$T(x, y) = (x + 1, y)$' },
            { id: 'd', text: '$T(x, y) = (xy, x - y)$' }
          ],
          correctAnswer: 'a',
          explanation: `
            Option (a) is linear: $T(\\alpha(x_1,y_1) + \\beta(x_2,y_2)) = T(\\alpha x_1 + \\beta x_2, \\alpha y_1 + \\beta y_2)$
            $= ((\\alpha x_1 + \\beta x_2) + (\\alpha y_1 + \\beta y_2), 2(\\alpha x_1 + \\beta x_2) - (\\alpha y_1 + \\beta y_2))$
            $= \\alpha(x_1+y_1, 2x_1-y_1) + \\beta(x_2+y_2, 2x_2-y_2) = \\alpha T(x_1,y_1) + \\beta T(x_2,y_2)$.

            Option (b) is not linear: $T(2(1,0)) = T(2,0) = (4,0) \\neq 2T(1,0) = 2(1,0) = (2,0)$.

            Option (c) is not linear: $T(0,0) = (1,0) \\neq (0,0)$.

            Option (d) is not linear: $T((1,1) + (1,0)) = T(2,1) = (2,1)$ but
            $T(1,1) + T(1,0) = (1,0) + (0,1) = (1,1)$.
          `
        },

        {
          id: 'd07-q2',
          type: 'multiple-choice',
          prompt: `Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (x + y, 2z)$. What is $\\ker(T)$?`,
          options: [
            { id: 'a', text: '$\\{(x, -x, 0) : x \\in \\mathbb{R}\\}$' },
            { id: 'b', text: '$\\{(0, 0, 0)\\}$' },
            { id: 'c', text: '$\\{(x, y, 0) : x + y = 0\\}$' },
            { id: 'd', text: '$\\mathbb{R}^3$' }
          ],
          correctAnswer: 'a',
          explanation: `
            We need $(x, y, z) \\in \\ker(T)$ such that $T(x, y, z) = (0, 0)$.

            This gives us: $x + y = 0$ and $2z = 0$.

            From the second equation: $z = 0$.
            From the first equation: $y = -x$.

            Therefore $\\ker(T) = \\{(x, -x, 0) : x \\in \\mathbb{R}\\}$, which is a 1-dimensional
            subspace (a line through the origin).

            We can verify: $\\dim(\\mathbb{R}^3) = 3$, $\\text{nullity}(T) = 1$, so by rank-nullity,
            $\\text{rank}(T) = 3 - 1 = 2$, which makes sense since $\\text{im}(T) = \\mathbb{R}^2$.
          `
        },

        {
          id: 'd07-q3',
          type: 'proof-step',
          prompt: `Let $T: \\mathbb{R}^4 \\to \\mathbb{R}^3$ be a linear transformation with $\\dim(\\ker(T)) = 2$.
                   Use the Rank-Nullity Theorem to determine $\\dim(\\text{im}(T))$.`,
          steps: [
            'Apply the Rank-Nullity Theorem: $\\dim(V) = \\dim(\\ker(T)) + \\dim(\\text{im}(T))$',
            'Substitute known values: $4 = 2 + \\dim(\\text{im}(T))$',
            'Solve for $\\dim(\\text{im}(T))$: $\\dim(\\text{im}(T)) = 2$',
            'Verify: Since $\\text{im}(T) \\subseteq \\mathbb{R}^3$, having dimension 2 is valid'
          ],
          correctOrder: [0, 1, 2, 3],
          explanation: `
            The Rank-Nullity Theorem states that for any linear transformation $T: V \\to W$ where
            $V$ is finite-dimensional:
            $$\\dim(V) = \\dim(\\ker(T)) + \\dim(\\text{im}(T))$$

            Here, $V = \\mathbb{R}^4$, so $\\dim(V) = 4$, and we're given $\\dim(\\ker(T)) = 2$.

            Therefore: $4 = 2 + \\dim(\\text{im}(T))$, which gives $\\dim(\\text{im}(T)) = 2$.

            This tells us that the image of $T$ is a 2-dimensional subspace (a plane) within $\\mathbb{R}^3$.
          `
        },

        {
          id: 'd07-q4',
          type: 'drag-drop',
          prompt: `Match each $2 \\times 2$ matrix to its geometric transformation:`,
          pairs: [
            {
              left: '$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$',
              right: 'Rotation by 90° counterclockwise'
            },
            {
              left: '$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$',
              right: 'Reflection across x-axis'
            },
            {
              left: '$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$',
              right: 'Horizontal shear'
            },
            {
              left: '$\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$',
              right: 'Uniform scaling by factor 2'
            }
          ],
          explanation: `
            <ul>
              <li>Rotation 90°: Maps $(1,0) \\to (0,1)$ and $(0,1) \\to (-1,0)$, giving columns $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$</li>
              <li>Reflection across x-axis: Maps $(x,y) \\to (x,-y)$, so $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$</li>
              <li>Horizontal shear: Maps $(x,y) \\to (x+y, y)$, giving $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$</li>
              <li>Uniform scaling: Multiplies all coordinates by 2, giving $\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$</li>
            </ul>
          `
        },

        {
          id: 'd07-q5',
          type: 'multiple-choice',
          prompt: `Find the eigenvalues of the matrix $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}$.`,
          options: [
            { id: 'a', text: '$\\lambda = 1, 6$' },
            { id: 'b', text: '$\\lambda = 2, 5$' },
            { id: 'c', text: '$\\lambda = 3, 4$' },
            { id: 'd', text: '$\\lambda = 0, 7$' }
          ],
          correctAnswer: 'a',
          explanation: `
            The characteristic polynomial is:
            $$\\det(A - \\lambda I) = \\det\\begin{pmatrix} 5-\\lambda & 2 \\\\ 2 & 2-\\lambda \\end{pmatrix}$$
            $$= (5-\\lambda)(2-\\lambda) - 4$$
            $$= 10 - 5\\lambda - 2\\lambda + \\lambda^2 - 4$$
            $$= \\lambda^2 - 7\\lambda + 6$$
            $$= (\\lambda - 1)(\\lambda - 6)$$

            Setting this to zero: $\\lambda = 1$ or $\\lambda = 6$.

            We can verify: $\\text{trace}(A) = 5 + 2 = 7 = 1 + 6$ ✓ and
            $\\det(A) = 10 - 4 = 6 = 1 \\cdot 6$ ✓.
          `
        }
      ]
    },

    {
      id: 'd07-conclusion',
      title: 'Conclusion',
      content: `
        <p>
          Linear transformations are the morphisms that define the structure of linear algebra.
          They transform abstract vector spaces into computational objects (matrices), reveal
          intrinsic geometry (eigenvalues and eigenvectors), and provide powerful tools for
          decomposition (diagonalization).
        </p>

        <p>
          The Rank-Nullity Theorem connects the kernel and image, showing that every linear map
          has a dimensional balance. Eigenvalues reveal the natural scaling directions of a
          transformation, while diagonalization simplifies matrix computations to their essence.
        </p>

        <p class="bridge-note">
          <strong>The Categorical Perspective:</strong>
          In category theory, we study not objects in isolation but the relationships between them.
          Linear algebra exemplifies this philosophy: a vector space is interesting not for its
          elements, but for the linear maps to and from it. The composition of linear maps, the
          kernel and image as functors, and the duality between spaces and their duals all reflect
          a deeper truth: <em>structure is preserved by morphisms, and morphisms are the true objects
          of study</em>.
        </p>

        <p>
          This perspective will deepen as we explore inner product spaces, where we can measure
          angles and lengths, and operator theory, where transformations on infinite-dimensional
          spaces reveal connections to functional analysis and quantum mechanics.
        </p>

        <div style="margin-top: 2rem; padding: 1rem; background: rgba(0,255,136,0.1); border-left: 3px solid #00ff88;">
          <strong>Next Chapter Preview:</strong> In <em>Chapter D08: The Inner Product</em>, we
          introduce geometry into vector spaces through the inner product, enabling us to define
          orthogonality, projections, and the Gram-Schmidt process. We'll see how the spectral
          theorem becomes even more powerful with orthonormal eigenvectors.
        </div>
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
