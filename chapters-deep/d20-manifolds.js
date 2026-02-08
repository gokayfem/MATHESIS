import {
  createCanvas,
  clearCanvas,
  drawGrid,
  drawVector,
  drawParametricSurface,
  drawGlow,
  hitTest,
  withAlpha,
  dist,
  lerp
} from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd20',
  title: 'The Manifold',
  subtitle: 'Smooth Manifolds',
  theme: { accent: '#ff66aa', bg: '#050510' },
  heroImage: '../images-deep/d20.png',
  sections: [
    // ========================================================================
    // 1. Topological Manifolds
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Topological Manifolds</h2>
        <p>
          A <strong>topological manifold</strong> is a topological space that locally
          resembles Euclidean space. More precisely, an $n$-dimensional topological
          manifold is a topological space $M$ satisfying:
        </p>
        <div class="definition-block">
          <span class="block-label">Definition (Topological Manifold)</span>
          <ol>
            <li><strong>Locally Euclidean</strong>: Each point $p \\in M$ has a neighborhood
            homeomorphic to an open subset of $\\mathbb{R}^n$</li>
            <li><strong>Hausdorff</strong>: Any two distinct points have disjoint neighborhoods</li>
            <li><strong>Second-countable</strong>: The topology has a countable basis</li>
          </ol>
        </div>

        <p>
          The local Euclidean property is fundamental: although $M$ may have global
          curvature or topology, near any point it "looks like" flat $\\mathbb{R}^n$.
        </p>

        <div class="example-block">
          <span class="block-label">Examples</span>
          <ul>
            <li>$\\mathbb{R}^n$ itself is an $n$-manifold</li>
            <li>The circle $S^1 = \\{(x,y) : x^2 + y^2 = 1\\}$ is a 1-manifold</li>
            <li>The 2-sphere $S^2 = \\{(x,y,z) : x^2 + y^2 + z^2 = 1\\}$ is a 2-manifold</li>
            <li>The $n$-torus $T^n = S^1 \\times \\cdots \\times S^1$ is an $n$-manifold</li>
          </ul>
        </div>

        <p>
          The dimension $n$ is well-defined: a topological manifold cannot be locally
          homeomorphic to $\\mathbb{R}^m$ and $\\mathbb{R}^n$ for $m \\neq n$ (invariance of domain).
        </p>
      `
    },

    // ========================================================================
    // 2. Charts and Atlases
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Charts and Atlases</h2>
        <p>
          To work with manifolds rigorously, we introduce <strong>charts</strong> — local
          coordinate systems that parameterize patches of the manifold.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Chart)</span>
          A <strong>chart</strong> on an $n$-manifold $M$ is a pair $(U, \\varphi)$ where:
          <ul>
            <li>$U \\subseteq M$ is an open set</li>
            <li>$\\varphi: U \\to \\varphi(U) \\subseteq \\mathbb{R}^n$ is a homeomorphism onto an open subset</li>
          </ul>
          The map $\\varphi$ assigns <em>coordinates</em> $(x^1, \\ldots, x^n)$ to each point in $U$.
        </div>

        <p>
          A single chart typically cannot cover the entire manifold. We need an <strong>atlas</strong>
          — a collection of charts whose domains cover $M$.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Atlas)</span>
          An <strong>atlas</strong> on $M$ is a collection $\\mathcal{A} = \\{(U_\\alpha, \\varphi_\\alpha)\\}$
          of charts such that:
          $$
          M = \\bigcup_\\alpha U_\\alpha
          $$
          The atlas is <strong>smooth</strong> if for all overlapping charts $(U_\\alpha, \\varphi_\\alpha)$
          and $(U_\\beta, \\varphi_\\beta)$, the transition map:
          $$
          \\varphi_\\beta \\circ \\varphi_\\alpha^{-1} : \\varphi_\\alpha(U_\\alpha \\cap U_\\beta) \\to \\varphi_\\beta(U_\\alpha \\cap U_\\beta)
          $$
          is a smooth (infinitely differentiable) map between open subsets of $\\mathbb{R}^n$.
        </div>

        <div class="example-block">
          <span class="block-label">Example (Circle $S^1$)</span>
          Cover $S^1$ with two charts:
          <ul>
            <li>$U_1 = S^1 \\setminus \\{(-1, 0)\\}$, $\\varphi_1(\\cos\\theta, \\sin\\theta) = \\theta \\in (-\\pi, \\pi)$</li>
            <li>$U_2 = S^1 \\setminus \\{(1, 0)\\}$, $\\varphi_2(\\cos\\theta, \\sin\\theta) = \\theta \\in (0, 2\\pi)$</li>
          </ul>
          On the overlap, the transition maps are smooth shifts modulo $2\\pi$.
        </div>
      `
    },

    // ========================================================================
    // 3. Smooth Manifolds
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Smooth Manifolds</h2>
        <p>
          A <strong>smooth structure</strong> on a topological manifold is given by a maximal
          smooth atlas.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Smooth Manifold)</span>
          A <strong>smooth manifold</strong> is a topological manifold $M$ together with a
          maximal smooth atlas — an equivalence class of smooth atlases under the relation
          of smooth compatibility.
        </div>

        <p>
          Two charts $(U, \\varphi)$ and $(V, \\psi)$ are <strong>smoothly compatible</strong>
          if their transition map $\\psi \\circ \\varphi^{-1}$ is smooth wherever defined.
          The maximal atlas is the union of all charts compatible with a given smooth atlas.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          Every smooth atlas is contained in a unique maximal smooth atlas.
        </div>

        <div class="example-block">
          <span class="block-label">Examples of Smooth Manifolds</span>
          <ul>
            <li><strong>$\\mathbb{R}^n$</strong>: Single global chart (identity map)</li>
            <li><strong>$S^n$</strong>: The $n$-sphere with stereographic projection charts</li>
            <li><strong>$T^n$</strong>: The $n$-torus as a product of circles</li>
            <li><strong>$\\mathbb{RP}^n$</strong>: Real projective space, the space of lines through origin in $\\mathbb{R}^{n+1}$</li>
            <li><strong>Lie groups</strong>: Matrix groups like $\\text{SO}(n)$, $\\text{SU}(n)$</li>
            <li><strong>Smooth submanifolds</strong>: Level sets of regular values</li>
          </ul>
        </div>

        <p>
          Smooth manifolds form a category: <strong>morphisms</strong> are smooth maps
          $f: M \\to N$ (smooth in local coordinates).
        </p>
      `
    },

    // ========================================================================
    // 4. Interactive Visualization
    // ========================================================================
    {
      type: 'visual',
      render(container) {
        container.innerHTML = `
          <h3>Interactive Tangent Planes</h3>
          <p>
            Click on the surface to visualize the tangent plane at that point. The tangent
            plane is the best linear approximation to the manifold. Drag to rotate.
          </p>
          <div style="text-align:center; margin: 1rem 0;">
            <button id="toggle-surface" style="padding:0.5rem 1rem; cursor:pointer;">
              Switch to Torus
            </button>
          </div>
        `

        const { canvas, ctx } = createCanvas(container, { height: 420 })
        let animId = null
        let angleX = 0.3
        let angleY = 0.3
        let isDragging = false
        let lastMouse = { x: 0, y: 0 }
        let selectedPoint = null
        let showTorus = false

        // Sphere parametrization
        function spherePoint(u, v) {
          const theta = u * Math.PI
          const phi = v * 2 * Math.PI
          return {
            x: Math.sin(theta) * Math.cos(phi),
            y: Math.sin(theta) * Math.sin(phi),
            z: Math.cos(theta)
          }
        }

        // Torus parametrization
        function torusPoint(u, v) {
          const R = 1.5, r = 0.6
          const theta = u * 2 * Math.PI
          const phi = v * 2 * Math.PI
          return {
            x: (R + r * Math.cos(theta)) * Math.cos(phi),
            y: (R + r * Math.cos(theta)) * Math.sin(phi),
            z: r * Math.sin(theta)
          }
        }

        // Tangent vectors
        function sphereTangents(u, v) {
          const eps = 0.01
          const p = spherePoint(u, v)
          const pu = spherePoint(u + eps, v)
          const pv = spherePoint(u, v + eps)
          return {
            tu: { x: (pu.x - p.x) / eps, y: (pu.y - p.y) / eps, z: (pu.z - p.z) / eps },
            tv: { x: (pv.x - p.x) / eps, y: (pv.y - p.y) / eps, z: (pv.z - p.z) / eps }
          }
        }

        function torusTangents(u, v) {
          const eps = 0.01
          const p = torusPoint(u, v)
          const pu = torusPoint(u + eps, v)
          const pv = torusPoint(u, v + eps)
          return {
            tu: { x: (pu.x - p.x) / eps, y: (pu.y - p.y) / eps, z: (pu.z - p.z) / eps },
            tv: { x: (pv.x - p.x) / eps, y: (pv.y - p.y) / eps, z: (pv.z - p.z) / eps }
          }
        }

        // Rotation matrices
        function rotateX(p, angle) {
          const c = Math.cos(angle), s = Math.sin(angle)
          return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c }
        }

        function rotateY(p, angle) {
          const c = Math.cos(angle), s = Math.sin(angle)
          return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c }
        }

        function rotate(p) {
          return rotateY(rotateX(p, angleX), angleY)
        }

        function project(p) {
          const scale = 120
          const perspective = 5
          const factor = perspective / (perspective + p.z)
          return {
            x: canvas.width / 2 + p.x * scale * factor,
            y: canvas.height / 2 - p.y * scale * factor,
            z: p.z
          }
        }

        function drawSurface() {
          const paramFn = showTorus ? torusPoint : spherePoint
          const uDiv = 20, vDiv = 20

          ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.3)
          ctx.lineWidth = 1

          // Draw grid
          for (let i = 0; i <= uDiv; i++) {
            ctx.beginPath()
            for (let j = 0; j <= vDiv; j++) {
              const p3d = paramFn(i / uDiv, j / vDiv)
              const p = project(rotate(p3d))
              if (j === 0) ctx.moveTo(p.x, p.y)
              else ctx.lineTo(p.x, p.y)
            }
            ctx.stroke()
          }

          for (let j = 0; j <= vDiv; j++) {
            ctx.beginPath()
            for (let i = 0; i <= uDiv; i++) {
              const p3d = paramFn(i / uDiv, j / vDiv)
              const p = project(rotate(p3d))
              if (i === 0) ctx.moveTo(p.x, p.y)
              else ctx.lineTo(p.x, p.y)
            }
            ctx.stroke()
          }
        }

        function drawTangentPlane() {
          if (!selectedPoint) return

          const { u, v } = selectedPoint
          const paramFn = showTorus ? torusPoint : spherePoint
          const tangentFn = showTorus ? torusTangents : sphereTangents

          const p3d = paramFn(u, v)
          const { tu, tv } = tangentFn(u, v)

          const p = project(rotate(p3d))

          // Draw tangent plane grid
          const size = 0.4
          const steps = 5
          ctx.strokeStyle = withAlpha('#ffaa00', 0.4)
          ctx.lineWidth = 1

          for (let i = -steps; i <= steps; i++) {
            const t = (i / steps) * size
            const start3d = {
              x: p3d.x + tu.x * t - tv.x * size,
              y: p3d.y + tu.y * t - tv.y * size,
              z: p3d.z + tu.z * t - tv.z * size
            }
            const end3d = {
              x: p3d.x + tu.x * t + tv.x * size,
              y: p3d.y + tu.y * t + tv.y * size,
              z: p3d.z + tu.z * t + tv.z * size
            }
            const start = project(rotate(start3d))
            const end = project(rotate(end3d))
            ctx.beginPath()
            ctx.moveTo(start.x, start.y)
            ctx.lineTo(end.x, end.y)
            ctx.stroke()
          }

          for (let i = -steps; i <= steps; i++) {
            const t = (i / steps) * size
            const start3d = {
              x: p3d.x - tu.x * size + tv.x * t,
              y: p3d.y - tu.y * size + tv.y * t,
              z: p3d.z - tu.z * size + tv.z * t
            }
            const end3d = {
              x: p3d.x + tu.x * size + tv.x * t,
              y: p3d.y + tu.y * size + tv.y * t,
              z: p3d.z + tu.z * size + tv.z * t
            }
            const start = project(rotate(start3d))
            const end = project(rotate(end3d))
            ctx.beginPath()
            ctx.moveTo(start.x, start.y)
            ctx.lineTo(end.x, end.y)
            ctx.stroke()
          }

          // Draw basis vectors
          const scale = 80
          const tu_end3d = { x: p3d.x + tu.x * scale / 120, y: p3d.y + tu.y * scale / 120, z: p3d.z + tu.z * scale / 120 }
          const tv_end3d = { x: p3d.x + tv.x * scale / 120, y: p3d.y + tv.y * scale / 120, z: p3d.z + tv.z * scale / 120 }
          const tu_end = project(rotate(tu_end3d))
          const tv_end = project(rotate(tv_end3d))

          // ∂/∂u vector
          ctx.strokeStyle = '#00ff88'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(tu_end.x, tu_end.y)
          ctx.stroke()
          drawGlow(ctx, tu_end.x, tu_end.y, 4, '#00ff88')

          // ∂/∂v vector
          ctx.strokeStyle = '#ff4488'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(tv_end.x, tv_end.y)
          ctx.stroke()
          drawGlow(ctx, tv_end.x, tv_end.y, 4, '#ff4488')

          // Point
          drawGlow(ctx, p.x, p.y, 6, chapter.theme.accent)

          // Labels
          ctx.fillStyle = '#00ff88'
          ctx.font = '14px Arial'
          ctx.fillText('∂/∂u', tu_end.x + 10, tu_end.y - 10)

          ctx.fillStyle = '#ff4488'
          ctx.fillText('∂/∂v', tv_end.x + 10, tv_end.y + 20)

          ctx.fillStyle = '#fff'
          ctx.font = '12px Arial'
          ctx.fillText(`TₚM`, p.x + 10, p.y - 10)
        }

        function render() {
          clearCanvas(canvas, ctx, chapter.theme.bg)
          drawSurface()
          drawTangentPlane()
        }

        function animate() {
          render()
          animId = requestAnimationFrame(animate)
        }

        // Mouse handlers
        canvas.addEventListener('mousedown', (e) => {
          const rect = canvas.getBoundingClientRect()
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top

          // Check if clicking on surface
          const paramFn = showTorus ? torusPoint : spherePoint
          let closestU = 0.5, closestV = 0.5
          let closestDist = Infinity

          for (let i = 0; i <= 20; i++) {
            for (let j = 0; j <= 20; j++) {
              const u = i / 20
              const v = j / 20
              const p3d = paramFn(u, v)
              const p = project(rotate(p3d))
              const d = Math.sqrt((p.x - mx) ** 2 + (p.y - my) ** 2)
              if (d < closestDist) {
                closestDist = d
                closestU = u
                closestV = v
              }
            }
          }

          if (closestDist < 30) {
            selectedPoint = { u: closestU, v: closestV }
          } else {
            isDragging = true
            lastMouse = { x: mx, y: my }
          }
        })

        canvas.addEventListener('mousemove', (e) => {
          if (!isDragging) return
          const rect = canvas.getBoundingClientRect()
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top
          const dx = mx - lastMouse.x
          const dy = my - lastMouse.y
          angleY += dx * 0.01
          angleX += dy * 0.01
          lastMouse = { x: mx, y: my }
        })

        canvas.addEventListener('mouseup', () => {
          isDragging = false
        })

        canvas.addEventListener('mouseleave', () => {
          isDragging = false
        })

        const toggleBtn = container.querySelector('#toggle-surface')
        toggleBtn.addEventListener('click', () => {
          showTorus = !showTorus
          toggleBtn.textContent = showTorus ? 'Switch to Sphere' : 'Switch to Torus'
          selectedPoint = null
        })

        animate()

        canvas._cleanup = () => {
          if (animId) cancelAnimationFrame(animId)
        }
      }
    },

    // ========================================================================
    // 5. Tangent Vectors as Derivations
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Tangent Vectors as Derivations</h2>
        <p>
          What <em>is</em> a tangent vector? In Euclidean space, we think of vectors as arrows.
          On a manifold, we need a coordinate-independent definition.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Tangent Vector as Derivation)</span>
          A <strong>tangent vector</strong> at $p \\in M$ is a linear map
          $$
          v : C^\\infty(M) \\to \\mathbb{R}
          $$
          (a derivation at $p$) satisfying:
          <ol>
            <li><strong>Linearity</strong>: $v(af + bg) = av(f) + bv(g)$</li>
            <li><strong>Leibniz rule</strong>: $v(fg) = f(p) \\, v(g) + g(p) \\, v(f)$</li>
          </ol>
          The set of all tangent vectors at $p$ forms a vector space $T_p M$, the <strong>tangent space</strong>.
        </div>

        <p>
          In local coordinates $(x^1, \\ldots, x^n)$, the partial derivatives
          $$
          \\frac{\\partial}{\\partial x^i} \\bigg|_p
          $$
          form a basis for $T_p M$. Any tangent vector $v$ can be written:
          $$
          v = v^i \\frac{\\partial}{\\partial x^i} \\bigg|_p
          $$
          (Einstein summation convention).
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          If $M$ is an $n$-manifold, then $\\dim T_p M = n$ for all $p \\in M$.
        </div>

        <div class="example-block">
          <span class="block-label">Example (Circle)</span>
          For $S^1 \\subset \\mathbb{R}^2$, the tangent space at $p = (\\cos\\theta_0, \\sin\\theta_0)$ is:
          $$
          T_p S^1 = \\text{span}\\{(-\\sin\\theta_0, \\cos\\theta_0)\\}
          $$
          A 1-dimensional subspace of $\\mathbb{R}^2$ tangent to the circle.
        </div>
      `
    },

    // ========================================================================
    // 6. Differential / Pushforward
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Differential / Pushforward</h2>
        <p>
          Given a smooth map $f: M \\to N$ between manifolds, we can "push forward" tangent
          vectors from $M$ to $N$.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Differential)</span>
          The <strong>differential</strong> (or pushforward) of $f$ at $p$ is the linear map
          $$
          df_p : T_p M \\to T_{f(p)} N
          $$
          defined by: for $v \\in T_p M$ and $g \\in C^\\infty(N)$,
          $$
          (df_p(v))(g) = v(g \\circ f)
          $$
        </div>

        <p>
          In local coordinates, if $f = (f^1, \\ldots, f^m)$ and $v = v^i \\frac{\\partial}{\\partial x^i}$, then:
          $$
          df_p(v) = v^i \\frac{\\partial f^j}{\\partial x^i}(p) \\, \\frac{\\partial}{\\partial y^j}\\bigg|_{f(p)}
          $$
          The matrix $\\left[\\frac{\\partial f^j}{\\partial x^i}\\right]$ is the <strong>Jacobian</strong> of $f$.
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem (Chain Rule)</span>
          For smooth maps $f: M \\to N$ and $g: N \\to P$,
          $$
          d(g \\circ f)_p = dg_{f(p)} \\circ df_p
          $$
        </div>

        <div class="example-block">
          <span class="block-label">Example (Inclusion)</span>
          For the inclusion $\\iota: S^n \\to \\mathbb{R}^{n+1}$, the differential
          $d\\iota_p : T_p S^n \\to T_p \\mathbb{R}^{n+1} \\cong \\mathbb{R}^{n+1}$ embeds
          the tangent space as an $n$-dimensional subspace orthogonal to the radius vector.
        </div>
      `
    },

    // ========================================================================
    // 7. Vector Fields
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Vector Fields</h2>
        <p>
          A <strong>vector field</strong> on $M$ is a smooth assignment of a tangent vector
          to each point.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Vector Field)</span>
          A <strong>vector field</strong> is a smooth section $X$ of the tangent bundle $TM$:
          $$
          X : M \\to TM, \\quad p \\mapsto X_p \\in T_p M
          $$
          In local coordinates, $X = X^i(x) \\frac{\\partial}{\\partial x^i}$.
        </div>

        <p>
          Vector fields act as derivations on smooth functions: $(Xf)(p) = X_p(f)$.
          The space $\\mathfrak{X}(M)$ of vector fields is both a vector space and a Lie algebra.
        </p>

        <div class="definition-block">
          <span class="block-label">Lie Bracket</span>
          For vector fields $X, Y$, the <strong>Lie bracket</strong> $[X, Y]$ is defined by:
          $$
          [X, Y](f) = X(Y(f)) - Y(X(f))
          $$
          In coordinates:
          $$
          [X, Y] = \\left( X^i \\frac{\\partial Y^j}{\\partial x^i} - Y^i \\frac{\\partial X^j}{\\partial x^i} \\right) \\frac{\\partial}{\\partial x^j}
          $$
        </div>

        <p>
          The Lie bracket measures the non-commutativity of the flows generated by $X$ and $Y$.
          It satisfies:
        </p>
        <ul>
          <li>Bilinearity</li>
          <li>Antisymmetry: $[X, Y] = -[Y, X]$</li>
          <li>Jacobi identity: $[X, [Y, Z]] + [Y, [Z, X]] + [Z, [X, Y]] = 0$</li>
        </ul>
      `
    },

    // ========================================================================
    // 8. Tangent Bundle
    // ========================================================================
    {
      type: 'content',
      html: `
        <h2>Tangent Bundle</h2>
        <p>
          The collection of all tangent spaces forms a new manifold, the <strong>tangent bundle</strong>.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition (Tangent Bundle)</span>
          The <strong>tangent bundle</strong> of an $n$-manifold $M$ is:
          $$
          TM = \\bigsqcup_{p \\in M} T_p M = \\{(p, v) : p \\in M, \\, v \\in T_p M\\}
          $$
          with the projection $\\pi : TM \\to M$, $\\pi(p, v) = p$.
        </div>

        <p>
          $TM$ itself is a smooth manifold of dimension $2n$. If $(U, \\varphi)$ is a chart on $M$
          with coordinates $(x^1, \\ldots, x^n)$, then $(\\pi^{-1}(U), \\tilde{\\varphi})$ is a chart
          on $TM$ with coordinates $(x^1, \\ldots, x^n, v^1, \\ldots, v^n)$, where:
          $$
          v = v^i \\frac{\\partial}{\\partial x^i}
          $$
        </p>

        <div class="theorem-block">
          <span class="block-label">Theorem</span>
          If $M$ is an $n$-dimensional smooth manifold, then $TM$ is a $2n$-dimensional smooth manifold.
        </div>

        <p>
          The tangent bundle is the first example of a <strong>vector bundle</strong> — locally
          a product $U \\times \\mathbb{R}^n$, but globally may have nontrivial topology.
        </p>

        <div class="example-block">
          <span class="block-label">Example</span>
          <ul>
            <li>$T\\mathbb{R}^n \\cong \\mathbb{R}^n \\times \\mathbb{R}^n$ (trivial bundle)</li>
            <li>$TS^1 \\cong S^1 \\times \\mathbb{R}$ (trivial)</li>
            <li>$TS^2$ is <em>nontrivial</em> — the "hairy ball theorem" implies $S^2$ has no
            nonvanishing vector field, so $TS^2$ cannot be trivialized</li>
          </ul>
        </div>
      `
    },

    // ========================================================================
    // EXERCISES
    // ========================================================================
    {
      type: 'exercise',
      config: {
        id: 'd20-q1',
        type: 'multiple-choice',
        title: 'Smooth Manifolds',
        prompt: 'Which of the following is a smooth manifold?',
        options: [
          { id: 'a', text: 'The figure-eight curve in $\\mathbb{R}^2$ (with self-intersection)' },
          { id: 'b', text: 'The 2-sphere $S^2 = \\{(x,y,z) : x^2 + y^2 + z^2 = 1\\}$' },
          { id: 'c', text: 'The rational numbers $\\mathbb{Q}$ with the subspace topology from $\\mathbb{R}$' },
          { id: 'd', text: 'A line with two origins (non-Hausdorff)' }
        ],
        correctAnswer: 'b',
        hints: [
          'Check the definition: locally Euclidean, Hausdorff, second-countable.',
          'Self-intersections violate the Hausdorff property locally.',
          'The rationals are not locally Euclidean (no interior points).'
        ],
        successMsg: 'Correct! $S^2$ is the prototypical 2-manifold.'
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd20-q2',
        type: 'multiple-choice',
        title: 'Tangent Spaces',
        prompt: 'What is the dimension of the tangent space $T_p M$ at any point $p$ of a 5-manifold $M$?',
        options: [
          { id: 'a', text: '5' },
          { id: 'b', text: '10' },
          { id: 'c', text: '25' },
          { id: 'd', text: 'Depends on the point $p$' }
        ],
        correctAnswer: 'a',
        hints: [
          'The tangent space at a point has the same dimension as the manifold itself.',
          'In local coordinates $(x^1, \\ldots, x^n)$, the basis is $\\{\\frac{\\partial}{\\partial x^i}\\}$.'
        ],
        successMsg: 'Correct! $\\dim T_p M = \\dim M = 5$ for all $p$.'
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd20-q3',
        type: 'proof-steps',
        title: 'Circle as a Manifold',
        prompt: 'Show that $S^1 = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 1\\}$ is a 1-manifold by providing an atlas.',
        steps: [
          'Define $U_1 = S^1 \\setminus \\{(-1, 0)\\}$ and $\\varphi_1(\\cos\\theta, \\sin\\theta) = \\theta \\in (-\\pi, \\pi)$',
          'Define $U_2 = S^1 \\setminus \\{(1, 0)\\}$ and $\\varphi_2(\\cos\\theta, \\sin\\theta) = \\theta \\in (0, 2\\pi)$',
          'Verify that $U_1 \\cup U_2 = S^1$',
          'Check transition map $\\varphi_2 \\circ \\varphi_1^{-1}$ on overlap is smooth',
          'Verify $S^1$ is Hausdorff and second-countable as a subspace of $\\mathbb{R}^2$'
        ],
        hints: [
          'Two charts suffice to cover $S^1$.',
          'The transition map is essentially a shift modulo $2\\pi$.',
          'Inherited properties from $\\mathbb{R}^2$ make Hausdorff and second-countable automatic.'
        ],
        successMsg: 'Excellent! You have constructed a smooth atlas for $S^1$.'
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd20-q4',
        type: 'drag-drop',
        title: 'Manifold Concepts',
        prompt: 'Match each concept to its definition.',
        items: [
          { id: 'chart', text: 'Chart' },
          { id: 'atlas', text: 'Atlas' },
          { id: 'tangent-space', text: 'Tangent space $T_p M$' },
          { id: 'differential', text: 'Differential $df_p$' },
          { id: 'vector-field', text: 'Vector field' },
          { id: 'tangent-bundle', text: 'Tangent bundle $TM$' }
        ],
        targets: [
          { id: 'A', text: 'A homeomorphism $(U, \\varphi)$ from an open set to $\\mathbb{R}^n$', correctItemId: 'chart' },
          { id: 'B', text: 'Collection of charts covering $M$', correctItemId: 'atlas' },
          { id: 'C', text: 'Space of derivations at a point', correctItemId: 'tangent-space' },
          { id: 'D', text: 'Pushforward map $T_p M \\to T_{f(p)} N$', correctItemId: 'differential' },
          { id: 'E', text: 'Smooth section of tangent bundle', correctItemId: 'vector-field' },
          { id: 'F', text: 'Disjoint union of all tangent spaces', correctItemId: 'tangent-bundle' }
        ],
        hints: [
          'Charts are local coordinate systems.',
          'An atlas is a collection that covers the manifold.',
          'The differential connects tangent spaces under a map.'
        ],
        successMsg: 'Perfect matching! You understand the manifold hierarchy.'
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd20-q5',
        type: 'multiple-choice',
        title: 'Pushforward Computation',
        prompt: 'Let $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ be given by $f(x, y) = (x^2, xy)$. Compute $df_{(1,2)}\\left(\\frac{\\partial}{\\partial x}\\right)$.',
        options: [
          { id: 'a', text: '$2\\frac{\\partial}{\\partial x} + 2\\frac{\\partial}{\\partial y}$' },
          { id: 'b', text: '$\\frac{\\partial}{\\partial x} + \\frac{\\partial}{\\partial y}$' },
          { id: 'c', text: '$2\\frac{\\partial}{\\partial x} + \\frac{\\partial}{\\partial y}$' },
          { id: 'd', text: '$2\\frac{\\partial}{\\partial y}$' }
        ],
        correctAnswer: 'a',
        hints: [
          'Compute the Jacobian matrix $\\left[\\frac{\\partial f^j}{\\partial x^i}\\right]$ at $(1, 2)$.',
          '$\\frac{\\partial f^1}{\\partial x} = 2x$, $\\frac{\\partial f^2}{\\partial x} = y$.',
          'Evaluate at $(1, 2)$: $\\frac{\\partial f^1}{\\partial x} = 2$, $\\frac{\\partial f^2}{\\partial x} = 2$.'
        ],
        successMsg: 'Correct! The Jacobian at $(1,2)$ maps $\\frac{\\partial}{\\partial x}$ to $2\\frac{\\partial}{\\partial x} + 2\\frac{\\partial}{\\partial y}$.'
      }
    },

    // ========================================================================
    // BRIDGE
    // ========================================================================
    {
      type: 'bridge',
      html: `
        <h2>Coda: The Shape of Space</h2>
        <p>
          Manifolds are the mathematical formalization of <em>space</em> — not the rigid,
          flat space of Euclid, but the flexible, curved spaces of modern physics and geometry.
          A manifold is <strong>locally flat</strong> (any small patch looks like $\\mathbb{R}^n$)
          but <strong>globally curved</strong> (the universe might be a 3-sphere, or a torus,
          or something more exotic).
        </p>

        <p>
          General relativity models spacetime as a 4-dimensional Lorentzian manifold, curved
          by the presence of matter. The equations of motion are geometric — particles follow
          geodesics, the straightest paths in curved space. The manifold framework lets us
          speak precisely about curvature, topology, and the large-scale structure of the cosmos.
        </p>

        <p>
          But manifolds are not just for physics. They appear everywhere:
        </p>
        <ul>
          <li><strong>Data science</strong>: High-dimensional data often lies on a low-dimensional manifold</li>
          <li><strong>Robotics</strong>: Configuration spaces of mechanical systems are manifolds</li>
          <li><strong>Optimization</strong>: Constrained optimization on curved spaces (Riemannian optimization)</li>
          <li><strong>Neural networks</strong>: Weight spaces, representation manifolds, loss landscapes</li>
        </ul>

        <p>
          Perhaps most intriguingly, the space of <strong>conscious experiences</strong> might
          form a manifold. Qualia, the raw feels of perception, could be parameterized by
          continuous coordinates — color space is a 3-manifold, pitch space a 1-manifold.
          Consciousness itself might be a point on some vast manifold, moving along geodesics
          of thought.
        </p>

        <p>
          The manifold is the mathematical soul of <em>shape</em>. To understand the universe —
          its space, its possibilities, its structure — we must first understand manifolds.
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
