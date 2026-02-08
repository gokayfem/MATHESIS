import { createCanvas, clearCanvas, drawParametricSurface, drawVector, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd22',
  title: 'The Curvature',
  subtitle: 'Connections & Curvature',
  theme: { accent: '#ff66aa', bg: '#050510' },
  heroImage: '../images-deep/d22.png',
  sections: [
    {
      id: 'd22-intro',
      title: 'Introduction',
      content: `
<p>We have learned manifolds, tangent bundles, and flows. Now we ask: <em>how does a manifold curve?</em> Curvature is the intrinsic measure of how space deviates from flatness. A sphere curves positively, a saddle negatively, a plane not at all.</p>

<p>To define curvature rigorously, we need three tools:</p>
<ul>
  <li><strong>Differential forms</strong>: a calculus on manifolds beyond vector fields.</li>
  <li><strong>Connections</strong>: how to differentiate vector fields along curves (covariant derivative).</li>
  <li><strong>Parallel transport</strong>: moving vectors along paths; curvature measures the failure of parallel transport to close.</li>
</ul>

<p>This chapter builds these foundations and culminates in the <strong>Riemann curvature tensor</strong> and the <strong>Gauss-Bonnet theorem</strong>, a deep link between geometry and topology.</p>
`
    },

    {
      id: 'd22-differential-forms',
      title: '1. Differential Forms',
      content: `
<p>A <strong>differential 1-form</strong> on a manifold \\(M\\) is a smooth section of the cotangent bundle \\(T^*M\\). At each point \\(p\\), \\(\\omega_p\\) is a linear map \\(T_pM \\to \\mathbb{R}\\). In coordinates, \\(\\omega = \\sum_i a_i\\,dx^i\\).</p>

<div class="definition-block">
<strong>Definition (k-Forms).</strong> A <strong>differential k-form</strong> \\(\\omega \\in \\Omega^k(M)\\) is an alternating multilinear map from \\(k\\) tangent vectors to \\(\\mathbb{R}\\). In coordinates:
\\[
\\omega = \\sum_{i_1 < \\cdots < i_k} a_{i_1\\cdots i_k}\\,dx^{i_1}\\wedge\\cdots\\wedge dx^{i_k}
\\]
The <strong>wedge product</strong> \\(\\alpha\\wedge\\beta\\) is anticommutative: \\(dx^i\\wedge dx^j = -dx^j\\wedge dx^i\\).
</div>

<p><strong>Exterior algebra</strong>: \\(\\Omega^*(M) = \\bigoplus_{k=0}^{\\dim M} \\Omega^k(M)\\) is a graded algebra under \\(\\wedge\\).</p>

<p><strong>Examples:</strong></p>
<ul>
  <li>In \\(\\mathbb{R}^3\\): \\(\\omega = f\\,dx + g\\,dy + h\\,dz\\) is a 1-form; \\(\\eta = A\\,dy\\wedge dz + B\\,dz\\wedge dx + C\\,dx\\wedge dy\\) is a 2-form.</li>
  <li>Volume form: \\(\\text{vol} = dx^1\\wedge\\cdots\\wedge dx^n\\).</li>
</ul>

<div class="theorem-block">
<strong>Theorem (Exterior Derivative).</strong> There is a unique linear operator \\(d: \\Omega^k \\to \\Omega^{k+1}\\) such that
\\[
d^2 = 0, \\quad d(\\alpha\\wedge\\beta) = (d\\alpha)\\wedge\\beta + (-1)^{\\deg\\alpha}\\alpha\\wedge d\\beta,
\\]
and on 0-forms (functions): \\(df = \\sum_i \\frac{\\partial f}{\\partial x^i}\\,dx^i\\).
</div>

<p>The relation \\(d^2=0\\) is fundamental: it says "the boundary of a boundary is zero." This is the foundation of de Rham cohomology.</p>
`
    },

    {
      id: 'd22-riemannian-metric',
      title: '2. Riemannian Metrics',
      content: `
<p>A <strong>Riemannian metric</strong> \\(g\\) on \\(M\\) is a smooth choice of inner product \\(g_p: T_pM \\times T_pM \\to \\mathbb{R}\\) for each \\(p\\in M\\), varying smoothly. In coordinates,
\\[
g = \\sum_{i,j} g_{ij}\\,dx^i \\otimes dx^j.
\\]
The metric lets us measure <strong>lengths</strong>, <strong>angles</strong>, and <strong>areas</strong>.</p>

<div class="definition-block">
<strong>Definition (First Fundamental Form).</strong> For a surface \\(\\mathbf{r}(u,v)\\subset\\mathbb{R}^3\\), the induced metric is
\\[
I = E\\,du^2 + 2F\\,du\\,dv + G\\,dv^2,
\\]
where \\(E = \\mathbf{r}_u\\cdot\\mathbf{r}_u\\), \\(F = \\mathbf{r}_u\\cdot\\mathbf{r}_v\\), \\(G = \\mathbf{r}_v\\cdot\\mathbf{r}_v\\).
</div>

<p><strong>Arc length</strong>: The length of a curve \\(\\gamma:[a,b]\\to M\\) is
\\[
L(\\gamma) = \\int_a^b \\sqrt{g(\\dot\\gamma,\\dot\\gamma)}\\,dt.
\\]
</p>

<p><strong>Volume element</strong>: \\(dV = \\sqrt{\\det(g_{ij})}\\,dx^1\\cdots dx^n\\).</p>

<p><strong>Example (Sphere).</strong> On \\(S^2\\), using spherical coordinates \\((\\theta,\\phi)\\),
\\[
g = d\\theta^2 + \\sin^2\\theta\\,d\\phi^2.
\\]
</p>
`
    },

    {
      id: 'd22-connections',
      title: '3. Connections and Covariant Derivative',
      content: `
<p>On \\(\\mathbb{R}^n\\), we differentiate vector fields component-wise. But on a curved manifold, we need a notion of <strong>differentiation along curves</strong> that respects the geometry. This is the <strong>connection</strong> or <strong>covariant derivative</strong>.</p>

<div class="definition-block">
<strong>Definition (Connection).</strong> A connection \\(\\nabla\\) on \\(TM\\) assigns to each vector field \\(X\\) a map \\(\\nabla_X: \\Gamma(TM)\\to\\Gamma(TM)\\) such that:
<ol>
  <li>\\(\\nabla_X(Y+Z) = \\nabla_X Y + \\nabla_X Z\\) (linearity in \\(Y\\));</li>
  <li>\\(\\nabla_{fX}Y = f\\nabla_X Y\\) (\\(C^\\infty\\)-linearity in \\(X\\));</li>
  <li>\\(\\nabla_X(fY) = (X f)Y + f\\nabla_X Y\\) (Leibniz rule).</li>
</ol>
</div>

<p>In coordinates, \\(\\nabla_{\\partial_i}\\partial_j = \\sum_k \\Gamma^k_{ij}\\partial_k\\), where \\(\\Gamma^k_{ij}\\) are the <strong>Christoffel symbols</strong>.</p>

<div class="theorem-block">
<strong>Theorem (Levi-Civita Connection).</strong> On a Riemannian manifold \\((M,g)\\), there is a unique connection \\(\\nabla\\) that is
<ul>
  <li><strong>metric-compatible</strong>: \\(X\\langle Y,Z\\rangle = \\langle\\nabla_X Y,Z\\rangle + \\langle Y,\\nabla_X Z\\rangle\\);</li>
  <li><strong>torsion-free</strong>: \\(\\nabla_X Y - \\nabla_Y X = [X,Y]\\).</li>
</ul>
The Christoffel symbols are given by
\\[
\\Gamma^k_{ij} = \\frac{1}{2}\\sum_l g^{kl}\\left(\\frac{\\partial g_{jl}}{\\partial x^i} + \\frac{\\partial g_{il}}{\\partial x^j} - \\frac{\\partial g_{ij}}{\\partial x^l}\\right).
\\]
</div>

<p>The Levi-Civita connection is the canonical way to differentiate on Riemannian manifolds. It generalizes the flat derivative to curved spaces.</p>
`
    },

    {
      id: 'd22-parallel-transport',
      title: '4. Parallel Transport',
      content: `
<p>Given a curve \\(\\gamma:[0,1]\\to M\\) and a vector \\(v_0\\in T_{\\gamma(0)}M\\), <strong>parallel transport</strong> yields a vector field \\(V(t)\\) along \\(\\gamma\\) such that \\(\\nabla_{\\dot\\gamma}V = 0\\) and \\(V(0)=v_0\\).</p>

<p>Intuitively, \\(V(t)\\) is "constant" along \\(\\gamma\\) in the sense of the connection. On a flat space, this is literal constancy. On curved spaces, the parallel-transported vector rotates.</p>

<div class="definition-block">
<strong>Definition (Parallel Transport).</strong> A vector field \\(V(t)\\) along \\(\\gamma\\) is <strong>parallel</strong> if \\(\\nabla_{\\dot\\gamma}V = 0\\). Parallel transport gives a linear isomorphism
\\[
P_\\gamma: T_{\\gamma(0)}M \\to T_{\\gamma(1)}M.
\\]
</div>

<p><strong>Curvature intuition:</strong> If \\(M\\) is flat, parallel transport around a closed loop returns \\(v_0\\). If \\(M\\) is curved, the vector rotates. <em>Curvature measures this holonomy.</em></p>

<p><strong>Example (Sphere).</strong> Transport a vector from the north pole along a meridian to the equator, then along the equator, then back. The vector rotates by the area enclosed — a manifestation of Gaussian curvature.</p>
`
    },

    {
      id: 'd22-geodesics',
      title: '5. Geodesics',
      content: `
<p>A <strong>geodesic</strong> is a curve that "parallel transports its own tangent vector." Geodesics are the straightest possible curves on a manifold — generalizations of straight lines in \\(\\mathbb{R}^n\\).</p>

<div class="definition-block">
<strong>Definition (Geodesic).</strong> A curve \\(\\gamma(t)\\) is a <strong>geodesic</strong> if
\\[
\\nabla_{\\dot\\gamma}\\dot\\gamma = 0.
\\]
In coordinates, the <strong>geodesic equation</strong> is
\\[
\\ddot x^k + \\sum_{i,j}\\Gamma^k_{ij}\\dot x^i\\dot x^j = 0.
\\]
</div>

<p><strong>Properties:</strong></p>
<ul>
  <li>Geodesics locally minimize arc length (in normal neighborhoods).</li>
  <li>On \\(\\mathbb{R}^n\\): geodesics are straight lines.</li>
  <li>On \\(S^2\\): geodesics are great circles.</li>
  <li>On a flat torus: geodesics are straight lines in the covering space \\(\\mathbb{R}^2\\).</li>
</ul>

<div class="theorem-block">
<strong>Theorem (Existence and Uniqueness).</strong> Given \\(p\\in M\\) and \\(v\\in T_pM\\), there exists a unique maximal geodesic \\(\\gamma(t)\\) with \\(\\gamma(0)=p\\) and \\(\\dot\\gamma(0)=v\\).
</div>

<p>The <strong>exponential map</strong> \\(\\exp_p: T_pM \\to M\\) is \\(\\exp_p(v) = \\gamma_v(1)\\), where \\(\\gamma_v\\) is the geodesic starting at \\(p\\) with velocity \\(v\\).</p>
`
    },

    {
      id: 'd22-curvature',
      title: '6. Curvature',
      content: `
<p>Curvature quantifies the failure of parallel transport to be path-independent. The <strong>Riemann curvature tensor</strong> measures how much the covariant derivative fails to commute.</p>

<div class="definition-block">
<strong>Definition (Riemann Curvature Tensor).</strong> For vector fields \\(X,Y,Z\\),
\\[
R(X,Y)Z = \\nabla_X\\nabla_Y Z - \\nabla_Y\\nabla_X Z - \\nabla_{[X,Y]}Z.
\\]
In coordinates, \\(R^l_{ijk}\\) are the components:
\\[
R(\\partial_i,\\partial_j)\\partial_k = \\sum_l R^l_{ijk}\\partial_l.
\\]
</div>

<p><strong>Properties:</strong></p>
<ul>
  <li>\\(R(X,Y)Z = -R(Y,X)Z\\) (antisymmetry in \\(X,Y\\)).</li>
  <li>\\(R(X,Y)Z + R(Y,Z)X + R(Z,X)Y = 0\\) (first Bianchi identity).</li>
  <li>\\(\\nabla_X R(Y,Z) + \\nabla_Y R(Z,X) + \\nabla_Z R(X,Y) = 0\\) (second Bianchi identity).</li>
</ul>

<div class="definition-block">
<strong>Definition (Gaussian Curvature).</strong> For a surface \\(S\\subset\\mathbb{R}^3\\), the <strong>Gaussian curvature</strong> \\(K\\) is the product of the principal curvatures:
\\[
K = \\kappa_1\\kappa_2 = \\frac{\\det(\\text{II})}{\\det(I)},
\\]
where \\(\\text{II}\\) is the second fundamental form. Intrinsically,
\\[
K = \\frac{R_{1212}}{\\det(g)}.
\\]
</div>

<p><strong>Examples:</strong></p>
<ul>
  <li><strong>Sphere of radius \\(R\\)</strong>: \\(K = 1/R^2\\) (positive, constant).</li>
  <li><strong>Plane</strong>: \\(K = 0\\) (flat).</li>
  <li><strong>Hyperbolic plane</strong>: \\(K = -1\\) (negative, constant).</li>
  <li><strong>Torus</strong>: \\(K\\) varies; positive on outer equator, negative on inner.</li>
</ul>

<div class="theorem-block">
<strong>Theorem (Gauss's Theorema Egregium).</strong> The Gaussian curvature \\(K\\) of a surface is an <em>intrinsic</em> invariant: it depends only on the first fundamental form \\(I\\), not on how the surface sits in \\(\\mathbb{R}^3\\).
</div>

<p>This means you can measure \\(K\\) by living <em>on</em> the surface, without reference to ambient space — a profound result that inspired Riemann's generalization to \\(n\\)-manifolds.</p>
`
    },

    {
      id: 'd22-gauss-bonnet',
      title: '7. The Gauss-Bonnet Theorem',
      content: `
<p>The <strong>Gauss-Bonnet theorem</strong> is a jewel connecting geometry (curvature) and topology (Euler characteristic). It states that the total curvature of a closed surface equals a topological invariant.</p>

<div class="theorem-block">
<strong>Theorem (Gauss-Bonnet).</strong> Let \\(M\\) be a compact, orientable surface without boundary. Then
\\[
\\int_M K\\,dA = 2\\pi\\chi(M),
\\]
where \\(K\\) is Gaussian curvature and \\(\\chi(M)\\) is the Euler characteristic.
</div>

<div class="proof-block">
<strong>Sketch of Proof.</strong>
<ol>
  <li>Triangulate \\(M\\) into \\(V\\) vertices, \\(E\\) edges, \\(F\\) faces; \\(\\chi=V-E+F\\).</li>
  <li>On each triangle \\(T\\), the integral \\(\\int_T K\\,dA\\) equals \\(\\alpha+\\beta+\\gamma-\\pi\\), where \\(\\alpha,\\beta,\\gamma\\) are the interior angles.</li>
  <li>Sum over all faces: \\(\\sum_F (\\alpha+\\beta+\\gamma-\\pi)\\).</li>
  <li>The angle sum at each vertex is \\(2\\pi\\); edges cancel. The result is \\(2\\pi V - \\pi F\\cdot 3\\). Accounting for Euler formula gives \\(2\\pi\\chi\\).</li>
</ol>
</div>

<p><strong>Corollaries:</strong></p>
<ul>
  <li><strong>Sphere</strong> \\((\\chi=2)\\): \\(\\int_{S^2} K\\,dA = 4\\pi\\). For \\(K=1/R^2\\), \\(4\\pi R^2/R^2=4\\pi\\). ✓</li>
  <li><strong>Torus</strong> \\((\\chi=0)\\): \\(\\int_{T^2} K\\,dA = 0\\). Positive and negative curvature regions cancel exactly.</li>
  <li><strong>Genus \\(g\\) surface</strong>: \\(\\chi=2-2g\\); so \\(\\int_M K\\,dA = 4\\pi(1-g)\\).</li>
</ul>

<p>Gauss-Bonnet shows that <em>topology constrains geometry</em>. You cannot put a metric of constant positive curvature on a torus, for instance. This interplay deepens in higher dimensions with the generalized Gauss-Bonnet-Chern theorem.</p>
`
    },

    {
      id: 'd22-visualization',
      title: 'Interactive Visualization: Surface Curvature',
      content: `
<p>Below is a deformable surface color-coded by Gaussian curvature. <strong>Red</strong> regions have positive curvature (elliptic points), <strong>blue</strong> negative (hyperbolic), and <strong>gray</strong> zero (parabolic or flat). Drag the control points to deform the surface and observe how curvature changes. Watch geodesic lines bend with the curvature.</p>
<div id="d22-surface-canvas-container"></div>
<p><em>Drag control points to reshape the surface. Geodesics (yellow) follow the straightest paths; parallel-transported vectors (green arrows) rotate according to local curvature.</em></p>
`
    },

    {
      id: 'd22-exercises',
      title: 'Exercises',
      content: `
<p>Test your understanding of differential forms, connections, and curvature.</p>

<div class="exercise-block">
<strong>Exercise D22.1.</strong> Compute \\(dx\\wedge dy + dy\\wedge dx\\).
<div class="options-list" data-qid="d22-q1">
  <label><input type="radio" name="d22-q1" value="A"> (A) \\(2dx\\wedge dy\\)</label>
  <label><input type="radio" name="d22-q1" value="B"> (B) \\(0\\)</label>
  <label><input type="radio" name="d22-q1" value="C"> (C) \\(dx\\wedge dy - dy\\wedge dx\\)</label>
  <label><input type="radio" name="d22-q1" value="D"> (D) \\(dx\\otimes dy\\)</label>
</div>
<div class="feedback" data-qid="d22-q1"></div>
</div>

<div class="exercise-block">
<strong>Exercise D22.2.</strong> What is the Gaussian curvature \\(K\\) of a sphere of radius \\(R\\)?
<div class="options-list" data-qid="d22-q2">
  <label><input type="radio" name="d22-q2" value="A"> (A) \\(K=R\\)</label>
  <label><input type="radio" name="d22-q2" value="B"> (B) \\(K=1/R\\)</label>
  <label><input type="radio" name="d22-q2" value="C"> (C) \\(K=1/R^2\\)</label>
  <label><input type="radio" name="d22-q2" value="D"> (D) \\(K=0\\)</label>
</div>
<div class="feedback" data-qid="d22-q2"></div>
</div>

<div class="exercise-block">
<strong>Exercise D22.3 (Proof Step).</strong> Apply the Gauss-Bonnet theorem to a closed surface of genus \\(g=2\\). What is \\(\\int_M K\\,dA\\)?
<div class="options-list" data-qid="d22-q3">
  <label><input type="radio" name="d22-q3" value="A"> (A) \\(4\\pi\\)</label>
  <label><input type="radio" name="d22-q3" value="B"> (B) \\(0\\)</label>
  <label><input type="radio" name="d22-q3" value="C"> (C) \\(-4\\pi\\)</label>
  <label><input type="radio" name="d22-q3" value="D"> (D) \\(2\\pi\\)</label>
</div>
<div class="feedback" data-qid="d22-q3"></div>
</div>

<div class="exercise-block">
<strong>Exercise D22.4 (Drag-Drop Matching).</strong> Match each term to its definition.
<div id="d22-q4-drag-drop">
  <div class="dd-sources">
    <div class="dd-item" draggable="true" data-id="1">Levi-Civita connection</div>
    <div class="dd-item" draggable="true" data-id="2">Geodesic</div>
    <div class="dd-item" draggable="true" data-id="3">Riemann tensor</div>
    <div class="dd-item" draggable="true" data-id="4">Gauss-Bonnet</div>
  </div>
  <div class="dd-targets">
    <div class="dd-target" data-answer="3">Measures failure of covariant derivatives to commute</div>
    <div class="dd-target" data-answer="1">Unique metric-compatible, torsion-free connection</div>
    <div class="dd-target" data-answer="4">Relates total curvature to Euler characteristic</div>
    <div class="dd-target" data-answer="2">Curve that parallel transports its tangent</div>
  </div>
</div>
<div class="feedback" data-qid="d22-q4"></div>
</div>

<div class="exercise-block">
<strong>Exercise D22.5.</strong> When you parallel transport a vector around a closed loop on a flat torus, what happens?
<div class="options-list" data-qid="d22-q5">
  <label><input type="radio" name="d22-q5" value="A"> (A) The vector rotates by the area enclosed</label>
  <label><input type="radio" name="d22-q5" value="B"> (B) The vector returns unchanged</label>
  <label><input type="radio" name="d22-q5" value="C"> (C) The vector flips direction</label>
  <label><input type="radio" name="d22-q5" value="D"> (D) Parallel transport is undefined on a torus</label>
</div>
<div class="feedback" data-qid="d22-q5"></div>
</div>
`
    },

    {
      id: 'd22-bridge',
      title: 'Philosophical Bridge',
      content: `
<p>Curvature is the intrinsic geometry of a manifold — a property that lives <em>in</em> the space itself, not imposed from outside. Einstein realized that gravity is not a force but curvature of spacetime: mass bends space, and objects follow geodesics in that curved geometry. "Matter tells space how to curve; space tells matter how to move."</p>

<p>Perhaps consciousness also curves a space — the space of experience. Different states of awareness might correspond to different curvatures of "psychospace." Meditation flattens this space (zero curvature, calm clarity); emotional peaks curve it sharply (intense, localized). The total curvature, constrained by some Gauss-Bonnet-like principle, might determine the topology of a life: how many holes, how many handles, how many distinct regions of experience.</p>

<p>Curvature measures <em>deviation from flatness</em>; in human terms, deviation from the neutral, the default. To live is to curve the space of possibility. The question is: toward what shape do you bend your world?</p>
`
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Render all KaTeX
    if (window.renderMathInElement) {
      window.renderMathInElement(main, {
        delimiters: [
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ]
      })
    }

    // Initialize curvature visualization
    const container = main.querySelector('#d22-surface-canvas-container')
    if (container) {
      initCurvatureVisualization(container)
    }

    // Exercise handlers
    const exercises = [
      { qid: 'd22-q1', answer: 'B', explanation: 'Because the wedge product is anticommutative, \\(dy\\wedge dx = -dx\\wedge dy\\), so \\(dx\\wedge dy + dy\\wedge dx = 0\\).' },
      { qid: 'd22-q2', answer: 'C', explanation: 'The Gaussian curvature of a sphere of radius \\(R\\) is \\(K=1/R^2\\). Larger spheres have less curvature.' },
      { qid: 'd22-q3', answer: 'C', explanation: 'For genus \\(g=2\\), \\(\\chi=2-2g=2-4=-2\\). By Gauss-Bonnet, \\(\\int_M K\\,dA = 2\\pi\\chi = -4\\pi\\).' },
      { qid: 'd22-q5', answer: 'B', explanation: 'A flat torus has zero curvature everywhere, so parallel transport around any loop returns the vector unchanged.' }
    ]

    exercises.forEach(ex => {
      const radios = main.querySelectorAll(`input[name="${ex.qid}"]`)
      const feedback = main.querySelector(`.feedback[data-qid="${ex.qid}"]`)
      radios.forEach(r => {
        r.addEventListener('change', () => {
          if (r.value === ex.answer) {
            feedback.innerHTML = `<span class="correct">✓ Correct!</span> ${ex.explanation}`
            feedback.style.color = '#00ff88'
          } else {
            feedback.innerHTML = `<span class="incorrect">✗ Incorrect.</span> Try again.`
            feedback.style.color = '#ff6b6b'
          }
        })
      })
    })

    // Drag-drop exercise d22-q4
    initDragDrop(main, 'd22-q4')

    // Store cleanup
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

export default chapter

// -------------------- Curvature Visualization --------------------

function initCurvatureVisualization(container) {
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })

  // Control points for surface deformation
  const controlPoints = [
    { x: 0.3, y: 0.3, z: 0 },
    { x: 0.7, y: 0.3, z: 0 },
    { x: 0.3, y: 0.7, z: 0 },
    { x: 0.7, y: 0.7, z: 0 }
  ]

  let dragging = null
  let time = 0

  // Surface function: sum of Gaussian bumps at control points
  function surfaceZ(u, v) {
    let z = 0
    for (const cp of controlPoints) {
      const dx = u - cp.x
      const dy = v - cp.y
      const r2 = dx * dx + dy * dy
      z += cp.z * Math.exp(-r2 / 0.04)
    }
    return z
  }

  // Approximate Gaussian curvature via finite differences
  function gaussianCurvature(u, v) {
    const h = 0.01
    const zc = surfaceZ(u, v)
    const zx = (surfaceZ(u + h, v) - surfaceZ(u - h, v)) / (2 * h)
    const zy = (surfaceZ(u, v + h) - surfaceZ(u, v - h)) / (2 * h)
    const zxx = (surfaceZ(u + h, v) - 2 * zc + surfaceZ(u - h, v)) / (h * h)
    const zyy = (surfaceZ(u, v + h) - 2 * zc + surfaceZ(u, v - h)) / (h * h)
    const zxy = (surfaceZ(u + h, v + h) - surfaceZ(u + h, v - h) - surfaceZ(u - h, v + h) + surfaceZ(u - h, v - h)) / (4 * h * h)

    const E = 1 + zx * zx
    const F = zx * zy
    const G = 1 + zy * zy
    const denom = E * G - F * F
    if (denom < 1e-9) return 0
    const K = (zxx * zyy - zxy * zxy) / denom
    return K
  }

  // Color from curvature
  function curvatureColor(K) {
    const scale = 20
    const clamped = Math.max(-1, Math.min(1, K * scale))
    if (clamped > 0) {
      // positive curvature → red
      const t = clamped
      return `rgba(${Math.floor(255 * t)}, 0, 0, 0.8)`
    } else if (clamped < 0) {
      // negative curvature → blue
      const t = -clamped
      return `rgba(0, 0, ${Math.floor(255 * t)}, 0.8)`
    } else {
      return 'rgba(100,100,100,0.5)'
    }
  }

  // Geodesic approximation (Euler integration of geodesic equation simplified)
  function computeGeodesic(u0, v0, du, dv, steps = 50) {
    const path = []
    let u = u0, v = v0
    let velU = du, velV = dv
    const dt = 0.01
    for (let i = 0; i < steps; i++) {
      path.push({ u, v, z: surfaceZ(u, v) })
      // Simple Euler: in real geodesic we'd use Christoffel symbols; here approximate
      u += velU * dt
      v += velV * dt
      // Clamp
      if (u < 0 || u > 1 || v < 0 || v > 1) break
    }
    return path
  }

  // Parallel transport: approximate by keeping vector orthogonal to surface gradient
  function parallelTransportVector(u, v, vecU, vecV) {
    const h = 0.01
    const zx = (surfaceZ(u + h, v) - surfaceZ(u - h, v)) / (2 * h)
    const zy = (surfaceZ(u, v + h) - surfaceZ(u, v - h)) / (2 * h)
    // Project out component parallel to gradient
    const dot = vecU * zx + vecV * zy
    const norm2 = zx * zx + zy * zy + 1e-9
    vecU -= dot * zx / norm2
    vecV -= dot * zy / norm2
    // Normalize
    const len = Math.sqrt(vecU * vecU + vecV * vecV) + 1e-9
    return { vecU: vecU / len, vecV: vecV / len }
  }

  function draw() {
    clearCanvas(canvas, ctx)
    ctx.fillStyle = chapter.theme.bg
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw surface as a grid colored by curvature
    const res = 30
    const W = canvas.width, H = canvas.height
    const scale = 300
    const offsetX = W / 2, offsetY = H / 2

    ctx.save()
    ctx.translate(offsetX, offsetY)

    // 3D projection: simple isometric
    function project(u, v, z) {
      const x = (u - 0.5) * scale - (v - 0.5) * scale * 0.5
      const y = (v - 0.5) * scale * 0.5 - z * scale
      return { x, y }
    }

    // Draw surface mesh
    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        const u0 = i / res, v0 = j / res
        const u1 = (i + 1) / res, v1 = (j + 1) / res
        const z00 = surfaceZ(u0, v0)
        const z10 = surfaceZ(u1, v0)
        const z01 = surfaceZ(u0, v1)
        const z11 = surfaceZ(u1, v1)

        const K = gaussianCurvature((u0 + u1) / 2, (v0 + v1) / 2)
        ctx.fillStyle = curvatureColor(K)
        ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.2)

        const p00 = project(u0, v0, z00)
        const p10 = project(u1, v0, z10)
        const p11 = project(u1, v1, z11)
        const p01 = project(u0, v1, z01)

        ctx.beginPath()
        ctx.moveTo(p00.x, p00.y)
        ctx.lineTo(p10.x, p10.y)
        ctx.lineTo(p11.x, p11.y)
        ctx.lineTo(p01.x, p01.y)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      }
    }

    // Draw a sample geodesic
    const geo = computeGeodesic(0.2, 0.5, 1, 0.3, 60)
    ctx.strokeStyle = '#ffff00'
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let i = 0; i < geo.length; i++) {
      const p = project(geo[i].u, geo[i].v, geo[i].z)
      if (i === 0) ctx.moveTo(p.x, p.y)
      else ctx.lineTo(p.x, p.y)
    }
    ctx.stroke()

    // Draw parallel transport along a path
    const ptPath = computeGeodesic(0.5, 0.2, 0.5, 1, 40)
    let vecU = 1, vecV = 0
    for (let i = 0; i < ptPath.length; i += 5) {
      const pt = ptPath[i]
      const p = project(pt.u, pt.v, pt.z)
      const transported = parallelTransportVector(pt.u, pt.v, vecU, vecV)
      vecU = transported.vecU
      vecV = transported.vecV
      // Draw arrow
      const arrowLen = 20
      const endX = p.x + vecU * arrowLen
      const endY = p.y + vecV * arrowLen
      drawVector(ctx, p.x, p.y, endX, endY, { color: '#00ff88', width: 2 })
    }

    // Draw control points
    for (const cp of controlPoints) {
      const p = project(cp.x, cp.y, cp.z)
      drawGlow(ctx, p.x, p.y, 8, chapter.theme.accent)
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()

    // Labels
    ctx.fillStyle = withAlpha('#ffffff', 0.7)
    ctx.font = '13px Inter, sans-serif'
    ctx.fillText('Red = positive curvature | Blue = negative | Gray = flat', 10, 20)
    ctx.fillText('Yellow = geodesic | Green = parallel transport', 10, 40)
  }

  // Mouse interaction
  canvas.addEventListener('mousedown', e => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const W = canvas.width, H = canvas.height
    const scale = 300
    const offsetX = W / 2, offsetY = H / 2

    function project(u, v, z) {
      const x = (u - 0.5) * scale - (v - 0.5) * scale * 0.5 + offsetX
      const y = (v - 0.5) * scale * 0.5 - z * scale + offsetY
      return { x, y }
    }

    for (let i = 0; i < controlPoints.length; i++) {
      const cp = controlPoints[i]
      const p = project(cp.x, cp.y, cp.z)
      if (dist(mx, my, p.x, p.y) < 10) {
        dragging = i
        break
      }
    }
  })

  canvas.addEventListener('mousemove', e => {
    if (dragging !== null) {
      const rect = canvas.getBoundingClientRect()
      const my = e.clientY - rect.top
      const H = canvas.height
      // Change z based on vertical mouse movement
      const centerY = H / 2
      controlPoints[dragging].z = (centerY - my) / 300
      draw()
    }
  })

  canvas.addEventListener('mouseup', () => { dragging = null })
  canvas.addEventListener('mouseleave', () => { dragging = null })

  // Animation loop (slight rotation)
  let animFrame
  function animate() {
    time += 0.002
    // Optional: rotate view slightly
    draw()
    animFrame = requestAnimationFrame(animate)
  }
  animate()

  canvas._cleanup = () => {
    cancelAnimationFrame(animFrame)
    cleanup()
  }
}

// -------------------- Drag-Drop Utility --------------------

function initDragDrop(main, qid) {
  const container = main.querySelector(`#${qid}-drag-drop`)
  if (!container) return

  const sources = container.querySelectorAll('.dd-sources .dd-item')
  const targets = container.querySelectorAll('.dd-targets .dd-target')
  const feedback = main.querySelector(`.feedback[data-qid="${qid}"]`)

  let draggedItem = null

  sources.forEach(item => {
    item.addEventListener('dragstart', e => {
      draggedItem = item
      e.dataTransfer.effectAllowed = 'move'
    })
    item.addEventListener('dragend', () => { draggedItem = null })
  })

  targets.forEach(target => {
    target.addEventListener('dragover', e => {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'move'
      target.style.background = 'rgba(255,255,255,0.1)'
    })
    target.addEventListener('dragleave', () => {
      target.style.background = ''
    })
    target.addEventListener('drop', e => {
      e.preventDefault()
      target.style.background = ''
      if (draggedItem) {
        const droppedId = draggedItem.getAttribute('data-id')
        const correctId = target.getAttribute('data-answer')
        if (droppedId === correctId) {
          target.textContent = draggedItem.textContent + ' ✓'
          target.style.color = '#00ff88'
          draggedItem.remove()
          checkAllMatched()
        } else {
          feedback.innerHTML = `<span class="incorrect">✗ Incorrect match. Try again.</span>`
          feedback.style.color = '#ff6b6b'
        }
      }
    })
  })

  function checkAllMatched() {
    const remaining = container.querySelectorAll('.dd-sources .dd-item')
    if (remaining.length === 0) {
      feedback.innerHTML = `<span class="correct">✓ All correct!</span> You've matched all curvature concepts.`
      feedback.style.color = '#00ff88'
    }
  }
}
