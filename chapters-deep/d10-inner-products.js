import { createCanvas, clearCanvas, drawGrid, drawVector, drawGlow, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd10',
  title: 'The Inner',
  subtitle: 'Inner Products',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d10.png',

  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      content: `
        <p>
          In linear algebra, we have studied vector spaces as algebraic structures.
          But to measure <em>distance</em>, <em>angle</em>, and <em>orthogonality</em>,
          we need additional structure: an <strong>inner product</strong>.
        </p>
        <p>
          An inner product transforms a vector space into a geometric space where we can
          speak of length, projection, and perpendicularity—concepts that bridge pure
          algebra and geometric intuition.
        </p>
        <blockquote class="bridge-quote">
          "The inner product is the bridge between algebra and geometry—it lets us
          measure what was previously only symbolic."
        </blockquote>
      `
    },

    {
      id: 'definition',
      title: 'Inner Product Axioms',
      content: `
        <div class="definition-block">
          <strong>Definition (Inner Product).</strong>
          Let \\(V\\) be a vector space over \\(\\mathbb{F}\\) (where \\(\\mathbb{F} = \\mathbb{R}\\)
          or \\(\\mathbb{C}\\)). An <em>inner product</em> on \\(V\\) is a function
          \\(\\langle \\cdot, \\cdot \\rangle : V \\times V \\to \\mathbb{F}\\) satisfying:
          <ol>
            <li><strong>Linearity in the first argument:</strong><br>
              \\(\\langle au + bv, w \\rangle = a\\langle u, w \\rangle + b\\langle v, w \\rangle\\)
            </li>
            <li><strong>Conjugate symmetry:</strong><br>
              \\(\\langle u, v \\rangle = \\overline{\\langle v, u \\rangle}\\)<br>
              (For real vector spaces, this reduces to \\(\\langle u, v \\rangle = \\langle v, u \\rangle\\))
            </li>
            <li><strong>Positive-definiteness:</strong><br>
              \\(\\langle v, v \\rangle \\geq 0\\) and \\(\\langle v, v \\rangle = 0 \\iff v = 0\\)
            </li>
          </ol>
        </div>

        <p>
          The standard inner product (or <em>dot product</em>) on \\(\\mathbb{R}^n\\) is:
          \\[
            \\langle x, y \\rangle = x \\cdot y = \\sum_{i=1}^n x_i y_i
          \\]
        </p>

        <p>
          For complex vector spaces \\(\\mathbb{C}^n\\), the standard inner product is:
          \\[
            \\langle x, y \\rangle = \\sum_{i=1}^n x_i \\overline{y_i}
          \\]
        </p>

        <div class="example-block">
          <strong>Example.</strong>
          In \\(\\mathbb{R}^3\\), if \\(u = (1, 2, 3)\\) and \\(v = (4, 0, -1)\\), then:
          \\[
            \\langle u, v \\rangle = 1 \\cdot 4 + 2 \\cdot 0 + 3 \\cdot (-1) = 4 - 3 = 1
          \\]
        </div>

        <div class="example-block">
          <strong>Example (Function Space).</strong>
          On \\(C([0,1])\\), the space of continuous real-valued functions on \\([0,1]\\),
          we can define:
          \\[
            \\langle f, g \\rangle = \\int_0^1 f(x)g(x)\\,dx
          \\]
          This satisfies all axioms and gives a notion of "orthogonality" for functions.
        </div>
      `
    },

    {
      id: 'norm',
      title: 'Norm and Distance',
      content: `
        <p>
          Every inner product induces a <strong>norm</strong> (length) and a <strong>metric</strong> (distance).
        </p>

        <div class="definition-block">
          <strong>Definition (Induced Norm).</strong>
          The <em>norm</em> of a vector \\(v\\) is:
          \\[
            \\|v\\| = \\sqrt{\\langle v, v \\rangle}
          \\]
        </div>

        <div class="definition-block">
          <strong>Definition (Induced Metric).</strong>
          The <em>distance</em> between vectors \\(u\\) and \\(v\\) is:
          \\[
            d(u, v) = \\|u - v\\| = \\sqrt{\\langle u - v, u - v \\rangle}
          \\]
        </div>

        <p>
          The norm satisfies the following properties for all \\(u, v \\in V\\) and \\(a \\in \\mathbb{F}\\):
        </p>
        <ol>
          <li><strong>Non-negativity:</strong> \\(\\|v\\| \\geq 0\\), with equality iff \\(v = 0\\)</li>
          <li><strong>Homogeneity:</strong> \\(\\|av\\| = |a| \\cdot \\|v\\|\\)</li>
          <li><strong>Triangle inequality:</strong> \\(\\|u + v\\| \\leq \\|u\\| + \\|v\\|\\)</li>
        </ol>

        <div class="example-block">
          <strong>Example.</strong>
          For \\(v = (3, 4)\\) in \\(\\mathbb{R}^2\\):
          \\[
            \\|v\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5
          \\]
        </div>
      `
    },

    {
      id: 'cauchy-schwarz',
      title: 'Cauchy-Schwarz Inequality',
      content: `
        <div class="theorem-block">
          <strong>Theorem (Cauchy-Schwarz Inequality).</strong>
          For any vectors \\(u, v\\) in an inner product space:
          \\[
            |\\langle u, v \\rangle| \\leq \\|u\\| \\cdot \\|v\\|
          \\]
          Equality holds if and only if \\(u\\) and \\(v\\) are linearly dependent.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong>
          If \\(v = 0\\), the inequality is trivial. Assume \\(v \\neq 0\\).
          For any scalar \\(t \\in \\mathbb{F}\\), we have:
          \\[
            0 \\leq \\langle u - tv, u - tv \\rangle
          \\]
          Expanding using linearity and conjugate symmetry:
          \\[
            0 \\leq \\langle u, u \\rangle - t\\langle v, u \\rangle - \\overline{t}\\langle u, v \\rangle
            + |t|^2 \\langle v, v \\rangle
          \\]
          Choose \\(t = \\frac{\\langle u, v \\rangle}{\\langle v, v \\rangle}\\). Then:
          \\[
            0 \\leq \\|u\\|^2 - \\frac{|\\langle u, v \\rangle|^2}{\\|v\\|^2}
          \\]
          Rearranging:
          \\[
            |\\langle u, v \\rangle|^2 \\leq \\|u\\|^2 \\|v\\|^2
          \\]
          Taking square roots yields the result. \\(\\square\\)
        </div>

        <p>
          The Cauchy-Schwarz inequality is fundamental—it ensures that the angle between
          vectors (defined via the inner product) is always well-defined.
        </p>

        <div class="definition-block">
          <strong>Definition (Angle).</strong>
          For nonzero vectors \\(u, v\\), the <em>angle</em> \\(\\theta\\) between them satisfies:
          \\[
            \\cos \\theta = \\frac{\\langle u, v \\rangle}{\\|u\\| \\cdot \\|v\\|}
          \\]
          By Cauchy-Schwarz, \\(|\\cos \\theta| \\leq 1\\), so \\(\\theta \\in [0, \\pi]\\).
        </div>
      `
    },

    {
      id: 'orthogonality',
      title: 'Orthogonality',
      content: `
        <div class="definition-block">
          <strong>Definition (Orthogonality).</strong>
          Vectors \\(u\\) and \\(v\\) are <em>orthogonal</em> (written \\(u \\perp v\\)) if:
          \\[
            \\langle u, v \\rangle = 0
          \\]
        </div>

        <p>
          Orthogonality generalizes the geometric notion of perpendicularity. A set of vectors
          \\(\\{v_1, \\ldots, v_k\\}\\) is <strong>orthogonal</strong> if \\(\\langle v_i, v_j \\rangle = 0\\)
          for all \\(i \\neq j\\). If additionally \\(\\|v_i\\| = 1\\) for all \\(i\\), the set is
          <strong>orthonormal</strong>.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Pythagoras).</strong>
          If \\(u \\perp v\\), then:
          \\[
            \\|u + v\\|^2 = \\|u\\|^2 + \\|v\\|^2
          \\]
        </div>

        <div class="proof-block">
          <strong>Proof.</strong>
          \\[
            \\|u + v\\|^2 = \\langle u + v, u + v \\rangle
            = \\langle u, u \\rangle + \\langle u, v \\rangle + \\langle v, u \\rangle + \\langle v, v \\rangle
          \\]
          Since \\(u \\perp v\\), \\(\\langle u, v \\rangle = \\langle v, u \\rangle = 0\\), so:
          \\[
            \\|u + v\\|^2 = \\|u\\|^2 + \\|v\\|^2 \\quad \\square
          \\]
        </div>

        <div class="definition-block">
          <strong>Definition (Orthogonal Complement).</strong>
          For a subspace \\(W \\subseteq V\\), the <em>orthogonal complement</em> is:
          \\[
            W^\\perp = \\{ v \\in V : \\langle v, w \\rangle = 0 \\text{ for all } w \\in W \\}
          \\]
        </div>

        <p>
          Key properties:
        </p>
        <ul>
          <li>\\(W^\\perp\\) is a subspace of \\(V\\)</li>
          <li>\\(W \\cap W^\\perp = \\{0\\}\\)</li>
          <li>If \\(V\\) is finite-dimensional, \\(V = W \\oplus W^\\perp\\)</li>
        </ul>
      `
    },

    {
      id: 'gram-schmidt',
      title: 'Gram-Schmidt Process',
      content: `
        <p>
          The <strong>Gram-Schmidt process</strong> transforms any linearly independent set
          into an orthogonal (or orthonormal) set spanning the same subspace.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Gram-Schmidt).</strong>
          Let \\(\\{v_1, \\ldots, v_k\\}\\) be linearly independent vectors in an inner product space.
          Define recursively:
          \\[
            u_1 = v_1
          \\]
          \\[
            u_i = v_i - \\sum_{j=1}^{i-1} \\frac{\\langle v_i, u_j \\rangle}{\\langle u_j, u_j \\rangle} u_j
            \\quad \\text{for } i = 2, \\ldots, k
          \\]
          Then \\(\\{u_1, \\ldots, u_k\\}\\) is orthogonal and \\(\\text{span}(u_1, \\ldots, u_i) =
          \\text{span}(v_1, \\ldots, v_i)\\) for all \\(i\\).
          <br><br>
          To obtain an orthonormal set, normalize: \\(e_i = \\frac{u_i}{\\|u_i\\|}\\).
        </div>

        <div class="proof-block">
          <strong>Proof.</strong>
          We prove by induction that \\(\\{u_1, \\ldots, u_i\\}\\) is orthogonal and spans the same
          space as \\(\\{v_1, \\ldots, v_i\\}\\).
          <br><br>
          <em>Base case:</em> \\(u_1 = v_1\\) is trivially orthogonal (to itself) and spans \\(\\text{span}(v_1)\\).
          <br><br>
          <em>Inductive step:</em> Assume \\(\\{u_1, \\ldots, u_{i-1}\\}\\) is orthogonal and
          \\(\\text{span}(u_1, \\ldots, u_{i-1}) = \\text{span}(v_1, \\ldots, v_{i-1})\\).
          <br><br>
          By construction, \\(u_i\\) is \\(v_i\\) minus its projection onto
          \\(\\text{span}(u_1, \\ldots, u_{i-1})\\). Thus \\(u_i \\perp u_j\\) for \\(j < i\\):
          \\[
            \\langle u_i, u_m \\rangle = \\langle v_i, u_m \\rangle
            - \\sum_{j=1}^{i-1} \\frac{\\langle v_i, u_j \\rangle}{\\langle u_j, u_j \\rangle} \\langle u_j, u_m \\rangle
          \\]
          Since \\(\\{u_1, \\ldots, u_{i-1}\\}\\) is orthogonal, \\(\\langle u_j, u_m \\rangle = 0\\)
          unless \\(j = m\\), giving:
          \\[
            \\langle u_i, u_m \\rangle = \\langle v_i, u_m \\rangle
            - \\frac{\\langle v_i, u_m \\rangle}{\\langle u_m, u_m \\rangle} \\langle u_m, u_m \\rangle = 0
          \\]
          Also, \\(u_i\\) is a linear combination of \\(v_i\\) and \\(\\{u_1, \\ldots, u_{i-1}\\}\\),
          hence of \\(\\{v_1, \\ldots, v_i\\}\\). Since \\(v_i\\) is not in
          \\(\\text{span}(v_1, \\ldots, v_{i-1})\\), \\(u_i \\neq 0\\), and we have
          \\(\\text{span}(u_1, \\ldots, u_i) = \\text{span}(v_1, \\ldots, v_i)\\). \\(\\square\\)
        </div>

        <div class="example-block">
          <strong>Example.</strong>
          Let \\(v_1 = (1, 1, 0)\\), \\(v_2 = (1, 0, 1)\\) in \\(\\mathbb{R}^3\\).
          <br><br>
          <strong>Step 1:</strong> \\(u_1 = v_1 = (1, 1, 0)\\)
          <br><br>
          <strong>Step 2:</strong>
          \\[
            u_2 = v_2 - \\frac{\\langle v_2, u_1 \\rangle}{\\langle u_1, u_1 \\rangle} u_1
          \\]
          \\(\\langle v_2, u_1 \\rangle = 1 \\cdot 1 + 0 \\cdot 1 + 1 \\cdot 0 = 1\\),
          \\(\\langle u_1, u_1 \\rangle = 1 + 1 = 2\\)
          \\[
            u_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)
          \\]
          Verify: \\(\\langle u_1, u_2 \\rangle = 1 \\cdot \\frac{1}{2} + 1 \\cdot (-\\frac{1}{2}) + 0 \\cdot 1 = 0\\).
          <br><br>
          To normalize: \\(\\|u_1\\| = \\sqrt{2}\\), so \\(e_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)\\).
          <br>
          \\(\\|u_2\\| = \\sqrt{\\frac{1}{4} + \\frac{1}{4} + 1} = \\frac{\\sqrt{6}}{2}\\),
          so \\(e_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)\\).
        </div>
      `
    },

    {
      id: 'visualization',
      title: 'Interactive Gram-Schmidt Process',
      content: `
        <p>
          Watch the Gram-Schmidt process in action. Drag the input vectors \\(v_1\\) and \\(v_2\\),
          then step through the algorithm to see how orthogonal vectors \\(u_1\\) and \\(u_2\\) are constructed.
        </p>
        <div class="canvas-container" id="gram-schmidt-canvas-container"></div>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <button id="gs-reset" class="control-btn">Reset</button>
          <button id="gs-step" class="control-btn">Next Step</button>
          <button id="gs-auto" class="control-btn">Auto Play</button>
        </div>
        <div id="gs-step-info" style="margin-top: 1rem; font-family: 'Courier New', monospace;
                                       color: var(--accent, #00ff88); min-height: 3rem;"></div>
      `
    },

    {
      id: 'projections',
      title: 'Orthogonal Projections',
      content: `
        <p>
          Given a subspace \\(W\\) of an inner product space \\(V\\), we can decompose any
          vector \\(v \\in V\\) uniquely as:
          \\[
            v = w + w^\\perp
          \\]
          where \\(w \\in W\\) and \\(w^\\perp \\in W^\\perp\\). The vector \\(w\\) is the
          <strong>orthogonal projection</strong> of \\(v\\) onto \\(W\\).
        </p>

        <div class="definition-block">
          <strong>Definition (Orthogonal Projection).</strong>
          Let \\(W\\) be a subspace with orthonormal basis \\(\\{e_1, \\ldots, e_k\\}\\).
          The orthogonal projection of \\(v\\) onto \\(W\\) is:
          \\[
            \\text{proj}_W(v) = \\sum_{i=1}^k \\langle v, e_i \\rangle e_i
          \\]
        </div>

        <p>
          If \\(W = \\text{span}(u)\\) for a single nonzero vector \\(u\\), then:
          \\[
            \\text{proj}_u(v) = \\frac{\\langle v, u \\rangle}{\\langle u, u \\rangle} u
          \\]
        </p>

        <div class="theorem-block">
          <strong>Theorem (Best Approximation).</strong>
          The orthogonal projection \\(\\text{proj}_W(v)\\) is the unique vector in \\(W\\)
          closest to \\(v\\):
          \\[
            \\|v - \\text{proj}_W(v)\\| = \\min_{w \\in W} \\|v - w\\|
          \\]
        </div>

        <div class="proof-block">
          <strong>Proof.</strong>
          Let \\(w_0 = \\text{proj}_W(v)\\) and \\(w \\in W\\) be arbitrary. Write:
          \\[
            v - w = (v - w_0) + (w_0 - w)
          \\]
          Since \\(v - w_0 \\in W^\\perp\\) and \\(w_0 - w \\in W\\), these are orthogonal. By Pythagoras:
          \\[
            \\|v - w\\|^2 = \\|v - w_0\\|^2 + \\|w_0 - w\\|^2 \\geq \\|v - w_0\\|^2
          \\]
          Equality holds iff \\(w = w_0\\). \\(\\square\\)
        </div>

        <div class="example-block">
          <strong>Example.</strong>
          In \\(\\mathbb{R}^3\\), project \\(v = (1, 2, 3)\\) onto the line \\(W = \\text{span}((1, 0, 1))\\).
          \\[
            \\text{proj}_W(v) = \\frac{\\langle (1,2,3), (1,0,1) \\rangle}{\\langle (1,0,1), (1,0,1) \\rangle} (1,0,1)
            = \\frac{1 + 3}{1 + 1} (1,0,1) = 2(1,0,1) = (2, 0, 2)
          \\]
        </div>
      `
    },

    {
      id: 'spectral',
      title: 'Spectral Theorem (Preview)',
      content: `
        <p>
          Inner products allow us to define <strong>adjoint operators</strong> and
          <strong>self-adjoint (symmetric) matrices</strong>. The Spectral Theorem is one of
          the crown jewels of linear algebra.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Spectral Theorem for Real Symmetric Matrices).</strong>
          If \\(A\\) is a real symmetric matrix (\\(A = A^T\\)), then:
          <ol>
            <li>All eigenvalues of \\(A\\) are real.</li>
            <li>Eigenvectors corresponding to distinct eigenvalues are orthogonal.</li>
            <li>\\(A\\) is orthogonally diagonalizable: \\(A = Q\\Lambda Q^T\\), where
                \\(Q\\) is orthogonal (\\(Q^T Q = I\\)) and \\(\\Lambda\\) is diagonal.</li>
          </ol>
        </div>

        <p>
          This theorem guarantees that symmetric matrices have a complete set of orthogonal
          eigenvectors—a fact exploited in principal component analysis (PCA), quantum mechanics,
          and countless other applications.
        </p>

        <div class="example-block">
          <strong>Example.</strong>
          Consider \\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\).
          <br><br>
          Eigenvalues: \\(\\lambda_1 = 3\\), \\(\\lambda_2 = 1\\).
          <br>
          Eigenvectors: \\(v_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}\\),
          \\(v_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}\\).
          <br><br>
          Note \\(\\langle v_1, v_2 \\rangle = 1 \\cdot 1 + 1 \\cdot (-1) = 0\\), confirming orthogonality.
          <br>
          Normalizing: \\(e_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}\\),
          \\(e_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}\\).
          <br>
          Then \\(A = Q\\Lambda Q^T\\) with
          \\(Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\),
          \\(\\Lambda = \\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}\\).
        </div>

        <p>
          We will explore the Spectral Theorem in depth in later chapters. For now, recognize
          that inner products unlock a rich geometric structure for linear operators.
        </p>
      `
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of inner products and orthogonality.</p>

        <div class="exercise-block">
          <strong>Exercise D10.1.</strong>
          <p>Compute \\(\\langle u, v \\rangle\\) where \\(u = (2, -1, 3)\\) and \\(v = (1, 4, 0)\\) in \\(\\mathbb{R}^3\\).</p>
          <div class="multiple-choice" data-question-id="d10-q1">
            <label><input type="radio" name="d10-q1" value="a"> \\(-2\\)</label>
            <label><input type="radio" name="d10-q1" value="b"> \\(2\\)</label>
            <label><input type="radio" name="d10-q1" value="c"> \\(0\\)</label>
            <label><input type="radio" name="d10-q1" value="d"> \\(6\\)</label>
          </div>
          <div class="feedback" id="feedback-d10-q1"></div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D10.2.</strong>
          <p>Apply Gram-Schmidt to \\(v_1 = (1, 0, 0)\\) and \\(v_2 = (1, 1, 0)\\) in \\(\\mathbb{R}^3\\).
             What is \\(u_2\\) (before normalization)?</p>
          <div class="multiple-choice" data-question-id="d10-q2">
            <label><input type="radio" name="d10-q2" value="a"> \\((0, 1, 0)\\)</label>
            <label><input type="radio" name="d10-q2" value="b"> \\((1, 1, 0)\\)</label>
            <label><input type="radio" name="d10-q2" value="c"> \\((1, -1, 0)\\)</label>
            <label><input type="radio" name="d10-q2" value="d"> \\((0, 0, 1)\\)</label>
          </div>
          <div class="feedback" id="feedback-d10-q2"></div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D10.3.</strong>
          <p>By the Cauchy-Schwarz inequality, if \\(\\|u\\| = 3\\) and \\(\\|v\\| = 4\\),
             what is the maximum possible value of \\(|\\langle u, v \\rangle|\\)?</p>
          <div class="multiple-choice" data-question-id="d10-q3">
            <label><input type="radio" name="d10-q3" value="a"> \\(7\\)</label>
            <label><input type="radio" name="d10-q3" value="b"> \\(12\\)</label>
            <label><input type="radio" name="d10-q3" value="c"> \\(5\\)</label>
            <label><input type="radio" name="d10-q3" value="d"> \\(1\\)</label>
          </div>
          <div class="feedback" id="feedback-d10-q3"></div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D10.4.</strong>
          <p>Arrange the Gram-Schmidt steps in correct order:</p>
          <div class="drag-drop-container" id="d10-q4-container">
            <div class="drag-drop-zone" data-question-id="d10-q4">
              <div class="draggable-item" draggable="true" data-value="a">
                Set \\(u_1 = v_1\\)
              </div>
              <div class="draggable-item" draggable="true" data-value="b">
                For each \\(i > 1\\), subtract projections of \\(v_i\\) onto previous \\(u_j\\)
              </div>
              <div class="draggable-item" draggable="true" data-value="c">
                Normalize each \\(u_i\\) to get \\(e_i\\)
              </div>
            </div>
          </div>
          <div class="feedback" id="feedback-d10-q4"></div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D10.5.</strong>
          <p>Project \\(v = (4, 2)\\) onto \\(W = \\text{span}((1, 1))\\). What is \\(\\text{proj}_W(v)\\)?</p>
          <div class="multiple-choice" data-question-id="d10-q5">
            <label><input type="radio" name="d10-q5" value="a"> \\((3, 3)\\)</label>
            <label><input type="radio" name="d10-q5" value="b"> \\((2, 2)\\)</label>
            <label><input type="radio" name="d10-q5" value="c"> \\((4, 4)\\)</label>
            <label><input type="radio" name="d10-q5" value="d"> \\((1, 1)\\)</label>
          </div>
          <div class="feedback" id="feedback-d10-q5"></div>
        </div>
      `
    },

    {
      id: 'bridge',
      title: 'Bridge to Consciousness',
      content: `
        <blockquote class="bridge-quote">
          "To measure closeness is to perceive similarity—the foundation of pattern recognition,
          learning, and memory. Inner products are the geometry of meaning."
        </blockquote>

        <p>
          Inner products allow us to quantify <em>similarity</em>. In machine learning,
          the cosine similarity \\(\\frac{\\langle u, v \\rangle}{\\|u\\| \\|v\\|}\\) measures
          how "aligned" two vectors are—whether they represent word embeddings, user preferences,
          or neural activations.
        </p>

        <p>
          Orthogonality means <em>independence</em>: orthogonal features carry distinct information.
          The Gram-Schmidt process is a way to discover independent directions in data—an idea
          central to principal component analysis and dimensionality reduction.
        </p>

        <p>
          Projections are <em>approximations</em>: when we project onto a subspace, we find the
          "best fit" within a limited representation. This is how neural networks compress
          high-dimensional sensory input into meaningful features, and how the brain might
          encode the essence of experience.
        </p>

        <p>
          Distance, angle, projection—these are not just mathematical abstractions. They are
          the language of similarity, the calculus of relevance, the geometry of information.
          In the space of ideas, consciousness navigates by inner products.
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

    // Initialize Gram-Schmidt visualization
    initGramSchmidtVisualization()

    // Initialize exercises
    initExercises()
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch {}
    }
    cleanupFns = []
  }
}

// Gram-Schmidt Visualization
function initGramSchmidtVisualization() {
  const container = document.getElementById('gram-schmidt-canvas-container')
  if (!container) return

  const canvas = createCanvas(container, { height: 420 })
  const ctx = canvas.getContext('2d')
  const w = canvas.width
  const h = canvas.height

  // State
  let v1 = { x: 120, y: -80 }
  let v2 = { x: 60, y: -120 }
  let step = 0
  let animProgress = 0
  let isAnimating = false
  let autoPlay = false
  let dragging = null

  // Computed vectors
  let u1, u2, proj, temp

  const scale = 1.5
  const centerX = w / 2
  const centerY = h / 2

  function toScreen(v) {
    return { x: centerX + v.x * scale, y: centerY - v.y * scale }
  }

  function toWorld(sx, sy) {
    return { x: (sx - centerX) / scale, y: -(sy - centerY) / scale }
  }

  function computeVectors() {
    u1 = { ...v1 }
    const dotV2U1 = v2.x * u1.x + v2.y * u1.y
    const dotU1U1 = u1.x * u1.x + u1.y * u1.y
    const projCoeff = dotV2U1 / dotU1U1
    proj = { x: projCoeff * u1.x, y: projCoeff * u1.y }
    temp = { x: v2.x - proj.x, y: v2.y - proj.y }
    u2 = { ...temp }
  }

  computeVectors()

  function lerp(a, b, t) {
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
  }

  function draw() {
    clearCanvas(canvas, chapter.theme.bg)
    drawGrid(canvas, { color: withAlpha(chapter.theme.accent, 0.1), spacing: 40 * scale })

    ctx.save()
    computeVectors()

    const stepInfo = document.getElementById('gs-step-info')

    if (step === 0) {
      // Show original vectors
      const p1 = toScreen(v1)
      const p2 = toScreen(v2)
      drawVector(canvas, centerX, centerY, p1.x, p1.y, {
        color: '#ff6b9d',
        label: 'v₁',
        width: 2
      })
      drawVector(canvas, centerX, centerY, p2.x, p2.y, {
        color: '#ffa500',
        label: 'v₂',
        width: 2
      })
      if (stepInfo) stepInfo.innerHTML = 'Step 0: Original vectors v₁ and v₂'
    } else if (step === 1) {
      // u1 = v1
      const p1 = toScreen(v1)
      drawVector(canvas, centerX, centerY, p1.x, p1.y, {
        color: chapter.theme.accent,
        label: 'u₁ = v₁',
        width: 3
      })
      drawGlow(canvas, p1.x, p1.y, { color: chapter.theme.accent, radius: 8 })
      if (stepInfo) stepInfo.innerHTML = 'Step 1: Set u₁ = v₁'
    } else if (step === 2) {
      // Show projection of v2 onto u1
      const p1 = toScreen(u1)
      const p2 = toScreen(v2)
      const pProj = toScreen(proj)

      drawVector(canvas, centerX, centerY, p1.x, p1.y, {
        color: chapter.theme.accent,
        label: 'u₁',
        width: 2
      })
      drawVector(canvas, centerX, centerY, p2.x, p2.y, {
        color: '#ffa500',
        label: 'v₂',
        width: 2,
        alpha: 0.5
      })

      const interpProj = lerp({ x: 0, y: 0 }, proj, animProgress)
      const pInterpProj = toScreen(interpProj)
      drawVector(canvas, centerX, centerY, pInterpProj.x, pInterpProj.y, {
        color: '#ffff00',
        label: 'proj',
        width: 2
      })

      // Draw projection line
      if (animProgress > 0.5) {
        ctx.strokeStyle = withAlpha('#ffff00', 0.3)
        ctx.lineWidth = 1
        ctx.setLineDash([5, 5])
        ctx.beginPath()
        ctx.moveTo(p2.x, p2.y)
        ctx.lineTo(pProj.x, pProj.y)
        ctx.stroke()
        ctx.setLineDash([])
      }

      if (stepInfo) {
        const dotV2U1 = (v2.x * u1.x + v2.y * u1.y).toFixed(2)
        const dotU1U1 = (u1.x * u1.x + u1.y * u1.y).toFixed(2)
        stepInfo.innerHTML = `Step 2: Project v₂ onto u₁<br>proj = (⟨v₂,u₁⟩ / ⟨u₁,u₁⟩) u₁ = (${dotV2U1} / ${dotU1U1}) u₁`
      }
    } else if (step === 3) {
      // Subtract projection to get u2
      const p1 = toScreen(u1)
      const pProj = toScreen(proj)
      const pV2 = toScreen(v2)
      const interpU2 = lerp({ x: 0, y: 0 }, u2, animProgress)
      const pU2 = toScreen(interpU2)

      drawVector(canvas, centerX, centerY, p1.x, p1.y, {
        color: chapter.theme.accent,
        label: 'u₁',
        width: 2,
        alpha: 0.5
      })
      drawVector(canvas, centerX, centerY, pProj.x, pProj.y, {
        color: '#ffff00',
        label: 'proj',
        width: 1,
        alpha: 0.3
      })
      drawVector(canvas, centerX, centerY, pV2.x, pV2.y, {
        color: '#ffa500',
        label: 'v₂',
        width: 1,
        alpha: 0.3
      })
      drawVector(canvas, centerX, centerY, pU2.x, pU2.y, {
        color: '#00ddff',
        label: 'u₂',
        width: 3
      })
      drawGlow(canvas, pU2.x, pU2.y, { color: '#00ddff', radius: 8 })

      if (stepInfo) stepInfo.innerHTML = 'Step 3: Subtract projection: u₂ = v₂ - proj'
    } else if (step === 4) {
      // Final orthogonal set
      const p1 = toScreen(u1)
      const p2 = toScreen(u2)
      drawVector(canvas, centerX, centerY, p1.x, p1.y, {
        color: chapter.theme.accent,
        label: 'u₁',
        width: 3
      })
      drawVector(canvas, centerX, centerY, p2.x, p2.y, {
        color: '#00ddff',
        label: 'u₂',
        width: 3
      })
      drawGlow(canvas, p1.x, p1.y, { color: chapter.theme.accent, radius: 8 })
      drawGlow(canvas, p2.x, p2.y, { color: '#00ddff', radius: 8 })

      // Verify orthogonality
      const dot = (u1.x * u2.x + u1.y * u2.y).toFixed(4)
      if (stepInfo) stepInfo.innerHTML = `Step 4: Orthogonal set {u₁, u₂}<br>⟨u₁, u₂⟩ = ${dot} ≈ 0`
    }

    ctx.restore()
  }

  function animate() {
    if (isAnimating) {
      animProgress += 0.03
      if (animProgress >= 1) {
        animProgress = 1
        isAnimating = false
        if (autoPlay && step < 4) {
          setTimeout(() => {
            step++
            animProgress = 0
            isAnimating = true
          }, 800)
        }
      }
      draw()
      if (isAnimating) requestAnimationFrame(animate)
    }
  }

  function reset() {
    step = 0
    animProgress = 0
    isAnimating = false
    autoPlay = false
    draw()
  }

  function nextStep() {
    if (step < 4) {
      step++
      animProgress = 0
      isAnimating = true
      requestAnimationFrame(animate)
    }
  }

  function startAutoPlay() {
    reset()
    autoPlay = true
    step = 1
    animProgress = 0
    isAnimating = true
    requestAnimationFrame(animate)
  }

  // Mouse interaction
  canvas.addEventListener('mousedown', e => {
    if (step !== 0) return
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const p1 = toScreen(v1)
    const p2 = toScreen(v2)
    if (dist(mx, my, p1.x, p1.y) < 15) dragging = 'v1'
    else if (dist(mx, my, p2.x, p2.y) < 15) dragging = 'v2'
  })

  canvas.addEventListener('mousemove', e => {
    if (!dragging || step !== 0) return
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const world = toWorld(mx, my)
    if (dragging === 'v1') v1 = world
    else if (dragging === 'v2') v2 = world
    computeVectors()
    draw()
  })

  canvas.addEventListener('mouseup', () => {
    dragging = null
  })

  canvas.addEventListener('mouseleave', () => {
    dragging = null
  })

  // Buttons
  const resetBtn = document.getElementById('gs-reset')
  const stepBtn = document.getElementById('gs-step')
  const autoBtn = document.getElementById('gs-auto')

  if (resetBtn) resetBtn.addEventListener('click', reset)
  if (stepBtn) stepBtn.addEventListener('click', nextStep)
  if (autoBtn) autoBtn.addEventListener('click', startAutoPlay)

  draw()

  canvas._cleanup = () => {
    if (resetBtn) resetBtn.removeEventListener('click', reset)
    if (stepBtn) stepBtn.removeEventListener('click', nextStep)
    if (autoBtn) autoBtn.removeEventListener('click', startAutoPlay)
  }
}

// Exercise initialization
function initExercises() {
  const answers = {
    'd10-q1': 'a',  // 2*1 + (-1)*4 + 3*0 = 2 - 4 = -2
    'd10-q2': 'a',  // u2 = (1,1,0) - 1*(1,0,0) = (0,1,0)
    'd10-q3': 'b',  // |⟨u,v⟩| ≤ 3*4 = 12
    'd10-q4': 'a,b,c',  // Correct order
    'd10-q5': 'a'   // proj = ((4+2)/(1+1))*(1,1) = 3*(1,1) = (3,3)
  }

  // Multiple choice
  document.querySelectorAll('.multiple-choice').forEach(mc => {
    const qid = mc.dataset.questionId
    const inputs = mc.querySelectorAll('input[type="radio"]')
    inputs.forEach(input => {
      input.addEventListener('change', () => {
        const feedback = document.getElementById(`feedback-${qid}`)
        if (input.value === answers[qid]) {
          feedback.textContent = 'Correct!'
          feedback.style.color = '#00ff88'
        } else {
          feedback.textContent = 'Incorrect. Try again.'
          feedback.style.color = '#ff6b9d'
        }
      })
    })
  })

  // Drag-drop for d10-q4
  const dragZone = document.querySelector('[data-question-id="d10-q4"]')
  if (dragZone) {
    let draggedItem = null
    const items = dragZone.querySelectorAll('.draggable-item')

    items.forEach(item => {
      item.addEventListener('dragstart', e => {
        draggedItem = item
        e.dataTransfer.effectAllowed = 'move'
      })

      item.addEventListener('dragover', e => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
      })

      item.addEventListener('drop', e => {
        e.preventDefault()
        if (draggedItem && draggedItem !== item) {
          const allItems = Array.from(dragZone.querySelectorAll('.draggable-item'))
          const draggedIndex = allItems.indexOf(draggedItem)
          const targetIndex = allItems.indexOf(item)
          if (draggedIndex < targetIndex) {
            item.parentNode.insertBefore(draggedItem, item.nextSibling)
          } else {
            item.parentNode.insertBefore(draggedItem, item)
          }
        }
      })
    })

    // Check button
    const checkBtn = document.createElement('button')
    checkBtn.textContent = 'Check Order'
    checkBtn.className = 'control-btn'
    checkBtn.style.marginTop = '0.5rem'
    dragZone.parentNode.insertBefore(checkBtn, dragZone.nextSibling)

    checkBtn.addEventListener('click', () => {
      const currentOrder = Array.from(dragZone.querySelectorAll('.draggable-item'))
        .map(item => item.dataset.value).join(',')
      const feedback = document.getElementById('feedback-d10-q4')
      if (currentOrder === answers['d10-q4']) {
        feedback.textContent = 'Correct order!'
        feedback.style.color = '#00ff88'
      } else {
        feedback.textContent = 'Incorrect order. Try again.'
        feedback.style.color = '#ff6b9d'
      }
    })
  }
}

export default chapter
