import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd24',
  title: 'The Spectrum',
  subtitle: 'Operator Algebras',
  theme: { accent: '#ff66aa', bg: '#050510' },
  heroImage: '../images-deep/d24.png',

  sections: [
    {
      type: 'narrative',
      title: 'The Algebra of Observation',
      content: `
        <p>In quantum mechanics, measurement transforms potential into actuality. The mathematical framework that captures this delicate dance between observer and observed is the theory of <strong>operator algebras</strong>—structures where multiplication is non-commutative, just as measurements in quantum mechanics depend on their order.</p>

        <p>An operator algebra is not merely a collection of transformations; it is a space where the act of observation itself becomes a mathematical object, where states and observables intertwine in a formalism that blurs the line between what is measured and what exists.</p>

        <div class="bridge-quote">
          "The spectrum of an operator reveals its eigenvalues—the discrete outcomes of measurement, the sharp notes in the continuous hum of possibility."
        </div>
      `
    },

    {
      type: 'definition',
      title: 'C*-Algebras',
      content: `
        <div class="definition-block">
          <h4>Definition: C*-Algebra</h4>
          <p>A <strong>C*-algebra</strong> is a Banach algebra \\(\\mathcal{A}\\) over \\(\\mathbb{C}\\) equipped with an involution \\(*: \\mathcal{A} \\to \\mathcal{A}\\) satisfying:</p>
          <ol>
            <li>\\((a^*)^* = a\\) for all \\(a \\in \\mathcal{A}\\)</li>
            <li>\\((ab)^* = b^* a^*\\) for all \\(a, b \\in \\mathcal{A}\\)</li>
            <li>\\((\\lambda a + b)^* = \\bar{\\lambda} a^* + b^*\\)</li>
            <li><strong>C*-identity:</strong> \\(\\|a^* a\\| = \\|a\\|^2\\)</li>
          </ol>
        </div>

        <p><strong>Examples:</strong></p>
        <ul>
          <li>\\(\\mathbb{C}\\) with complex conjugation as involution</li>
          <li>\\(M_n(\\mathbb{C})\\), the algebra of \\(n \\times n\\) complex matrices with adjoint \\(A^* = \\bar{A}^T\\)</li>
          <li>\\(B(H)\\), bounded operators on a Hilbert space \\(H\\) with operator adjoint</li>
          <li>\\(C(X)\\), continuous functions on a compact Hausdorff space \\(X\\) with pointwise conjugation</li>
        </ul>

        <p>The C*-identity connects the algebraic structure (multiplication) with the metric structure (norm), ensuring that algebraic properties reflect geometric ones.</p>
      `
    },

    {
      type: 'definition',
      title: 'The Spectrum',
      content: `
        <div class="definition-block">
          <h4>Definition: Spectrum of an Element</h4>
          <p>Let \\(\\mathcal{A}\\) be a unital C*-algebra and \\(a \\in \\mathcal{A}\\). The <strong>spectrum</strong> of \\(a\\) is:</p>
          <p class="math-display">$$\\sigma(a) = \\{\\lambda \\in \\mathbb{C} : a - \\lambda \\mathbf{1} \\text{ is not invertible}\\}$$</p>
          <p>The <strong>resolvent set</strong> is \\(\\rho(a) = \\mathbb{C} \\setminus \\sigma(a)\\).</p>
          <p>The <strong>spectral radius</strong> is:</p>
          <p class="math-display">$$r(a) = \\sup\\{|\\lambda| : \\lambda \\in \\sigma(a)\\}$$</p>
        </div>

        <div class="theorem-block">
          <h4>Theorem: Spectral Radius Formula</h4>
          <p>For any \\(a\\) in a C*-algebra:</p>
          <p class="math-display">$$r(a) = \\lim_{n \\to \\infty} \\|a^n\\|^{1/n}$$</p>
        </div>

        <p>For a matrix \\(A \\in M_n(\\mathbb{C})\\), the spectrum \\(\\sigma(A)\\) is precisely the set of eigenvalues. The spectrum generalizes this notion to infinite-dimensional operators where eigenvalues may not tell the whole story.</p>

        <p><strong>Key Properties:</strong></p>
        <ul>
          <li>\\(\\sigma(a)\\) is always compact and non-empty</li>
          <li>If \\(a\\) is self-adjoint (\\(a = a^*\\)), then \\(\\sigma(a) \\subset \\mathbb{R}\\)</li>
          <li>If \\(a\\) is unitary (\\(a^* a = aa^* = \\mathbf{1}\\)), then \\(\\sigma(a) \\subset \\mathbb{S}^1\\) (unit circle)</li>
        </ul>
      `
    },

    {
      type: 'definition',
      title: 'The GNS Construction',
      content: `
        <p>The <strong>Gelfand-Naimark-Segal (GNS) construction</strong> bridges the abstract world of C*-algebras with concrete Hilbert spaces and operators. It shows that every state gives rise to a representation.</p>

        <div class="definition-block">
          <h4>Definition: State</h4>
          <p>A <strong>state</strong> on a C*-algebra \\(\\mathcal{A}\\) is a linear functional \\(\\omega: \\mathcal{A} \\to \\mathbb{C}\\) such that:</p>
          <ol>
            <li>\\(\\omega(a^* a) \\geq 0\\) for all \\(a \\in \\mathcal{A}\\) (positivity)</li>
            <li>\\(\\|\\omega\\| = 1\\) (normalization)</li>
          </ol>
        </div>

        <div class="theorem-block">
          <h4>Theorem: GNS Construction</h4>
          <p>Given a state \\(\\omega\\) on \\(\\mathcal{A}\\), there exists a triple \\((H_\\omega, \\pi_\\omega, \\xi_\\omega)\\) where:</p>
          <ul>
            <li>\\(H_\\omega\\) is a Hilbert space</li>
            <li>\\(\\pi_\\omega: \\mathcal{A} \\to B(H_\\omega)\\) is a *-representation</li>
            <li>\\(\\xi_\\omega \\in H_\\omega\\) is a cyclic vector: \\(\\overline{\\pi_\\omega(\\mathcal{A})\\xi_\\omega} = H_\\omega\\)</li>
            <li>\\(\\omega(a) = \\langle \\xi_\\omega, \\pi_\\omega(a) \\xi_\\omega \\rangle\\) for all \\(a \\in \\mathcal{A}\\)</li>
          </ul>
        </div>

        <p>The GNS construction reveals a profound truth: every abstract state can be realized as a concrete vector state in some Hilbert space representation. The algebra becomes operators, the state becomes a vector, and expectation values become inner products.</p>
      `
    },

    {
      type: 'narrative',
      title: 'The Quantum Formalism',
      content: `
        <p>Quantum mechanics finds its natural home in operator algebras. The framework is elegant:</p>

        <div class="definition-block">
          <h4>The Quantum Picture</h4>
          <ul>
            <li><strong>System:</strong> A Hilbert space \\(\\mathcal{H}\\)</li>
            <li><strong>Observables:</strong> Self-adjoint operators \\(A = A^*\\) on \\(\\mathcal{H}\\)</li>
            <li><strong>Pure States:</strong> Unit vectors \\(|\\psi\\rangle \\in \\mathcal{H}\\) (up to phase)</li>
            <li><strong>Mixed States:</strong> Density operators \\(\\rho\\), positive with \\(\\text{Tr}(\\rho) = 1\\)</li>
            <li><strong>Measurement:</strong> Expectation value \\(\\langle A \\rangle = \\text{Tr}(\\rho A)\\)</li>
            <li><strong>Evolution:</strong> Unitary: \\(\\rho(t) = U(t) \\rho(0) U(t)^*\\), where \\(U(t) = e^{-iHt/\\hbar}\\)</li>
          </ul>
        </div>

        <p>A density matrix \\(\\rho\\) is <strong>pure</strong> if \\(\\rho^2 = \\rho\\) (equivalently, rank 1), and <strong>mixed</strong> otherwise. A mixed state represents statistical uncertainty or entanglement with another system.</p>

        <p>For a qubit (2-level system), the density matrix can be written as:</p>
        <p class="math-display">$$\\rho = \\frac{1}{2}(\\mathbf{1} + \\vec{r} \\cdot \\vec{\\sigma})$$</p>
        <p>where \\(\\vec{r} = (r_x, r_y, r_z)\\) is the <strong>Bloch vector</strong> with \\(|\\vec{r}| \\leq 1\\), and \\(\\vec{\\sigma} = (\\sigma_x, \\sigma_y, \\sigma_z)\\) are the Pauli matrices. Pure states have \\(|\\vec{r}| = 1\\) (surface of Bloch sphere), mixed states have \\(|\\vec{r}| < 1\\) (interior).</p>
      `
    },

    {
      type: 'definition',
      title: 'Von Neumann Entropy',
      content: `
        <p>The <strong>von Neumann entropy</strong> quantifies the uncertainty or mixedness of a quantum state.</p>

        <div class="definition-block">
          <h4>Definition: Von Neumann Entropy</h4>
          <p>For a density operator \\(\\rho\\) with eigenvalues \\(\\lambda_1, \\lambda_2, \\ldots\\):</p>
          <p class="math-display">$$S(\\rho) = -\\text{Tr}(\\rho \\log \\rho) = -\\sum_i \\lambda_i \\log \\lambda_i$$</p>
          <p>(Convention: \\(0 \\log 0 = 0\\))</p>
        </div>

        <p><strong>Properties:</strong></p>
        <ul>
          <li>\\(S(\\rho) \\geq 0\\), with equality iff \\(\\rho\\) is pure</li>
          <li>For a \\(d\\)-dimensional system: \\(0 \\leq S(\\rho) \\leq \\log d\\)</li>
          <li>Maximum entropy \\(\\log d\\) achieved by maximally mixed state \\(\\rho = \\frac{1}{d}\\mathbf{1}\\)</li>
          <li>Invariant under unitary conjugation: \\(S(U\\rho U^*) = S(\\rho)\\)</li>
          <li><strong>Subadditivity:</strong> For a bipartite system \\(\\rho_{AB}\\): \\(S(\\rho_{AB}) \\leq S(\\rho_A) + S(\\rho_B)\\)</li>
        </ul>

        <p>For a qubit with Bloch vector \\(\\vec{r}\\), the entropy depends only on \\(r = |\\vec{r}|\\):</p>
        <p class="math-display">$$S(\\rho) = -\\frac{1+r}{2}\\log\\frac{1+r}{2} - \\frac{1-r}{2}\\log\\frac{1-r}{2}$$</p>

        <p>The von Neumann entropy measures entanglement: for a pure bipartite state \\(|\\psi\\rangle_{AB}\\), the entropy \\(S(\\rho_A)\\) of the reduced state quantifies how entangled \\(A\\) is with \\(B\\).</p>
      `
    },

    {
      type: 'visualization',
      title: 'Interactive: Bloch Sphere & Entanglement Entropy',
      content: `
        <p>Explore quantum states on the Bloch sphere. Click to place a qubit state, adjust entanglement to see how von Neumann entropy changes for a two-qubit system.</p>
        <div id="bloch-canvas-container"></div>
        <div style="margin-top: 20px;">
          <label for="entanglement-slider">Entanglement Parameter α: <span id="entanglement-value">0.00</span></label><br>
          <input type="range" id="entanglement-slider" min="0" max="100" value="0" style="width: 300px;">
          <p style="margin-top: 10px; font-size: 0.95em; color: #ccc;">
            State: |ψ⟩ = cos(α)|00⟩ + sin(α)|11⟩<br>
            <span id="entropy-display">S(ρ_A) = 0.00</span>
          </p>
        </div>
      `
    },

    {
      type: 'definition',
      title: 'Quantum Channels',
      content: `
        <p>A <strong>quantum channel</strong> is a physically realizable map between quantum states.</p>

        <div class="definition-block">
          <h4>Definition: Quantum Channel</h4>
          <p>A map \\(\\Phi: M_n(\\mathbb{C}) \\to M_m(\\mathbb{C})\\) is a quantum channel if it is:</p>
          <ol>
            <li><strong>Linear:</strong> \\(\\Phi(\\alpha \\rho + \\beta \\sigma) = \\alpha \\Phi(\\rho) + \\beta \\Phi(\\sigma)\\)</li>
            <li><strong>Completely Positive (CP):</strong> \\(\\Phi \\otimes \\text{id}_k\\) maps positive operators to positive operators for all \\(k\\)</li>
            <li><strong>Trace-Preserving (TP):</strong> \\(\\text{Tr}(\\Phi(\\rho)) = \\text{Tr}(\\rho)\\)</li>
          </ol>
        </div>

        <div class="theorem-block">
          <h4>Theorem: Kraus Representation</h4>
          <p>A map \\(\\Phi\\) is a quantum channel iff it can be written as:</p>
          <p class="math-display">$$\\Phi(\\rho) = \\sum_{k} K_k \\rho K_k^*$$</p>
          <p>where \\(\\{K_k\\}\\) are <strong>Kraus operators</strong> satisfying \\(\\sum_k K_k^* K_k = \\mathbf{1}\\).</p>
        </div>

        <p><strong>Examples:</strong></p>
        <ul>
          <li><strong>Unitary evolution:</strong> \\(\\Phi(\\rho) = U\\rho U^*\\) (single Kraus operator)</li>
          <li><strong>Depolarizing channel:</strong> \\(\\Phi(\\rho) = (1-p)\\rho + \\frac{p}{d}\\mathbf{1}\\) (adds white noise)</li>
          <li><strong>Amplitude damping:</strong> Models energy loss (e.g., spontaneous emission)</li>
        </ul>

        <p>Complete positivity is stronger than mere positivity and is necessary to ensure that the channel remains physical when applied to part of an entangled system.</p>
      `
    },

    {
      type: 'theorem',
      title: 'The No-Cloning Theorem',
      content: `
        <p>One of the most profound results in quantum information theory is the impossibility of copying arbitrary quantum states.</p>

        <div class="theorem-block">
          <h4>Theorem: No-Cloning</h4>
          <p>There does not exist a unitary operator \\(U\\) such that for all states \\(|\\psi\\rangle\\):</p>
          <p class="math-display">$$U(|\\psi\\rangle \\otimes |0\\rangle) = |\\psi\\rangle \\otimes |\\psi\\rangle$$</p>
        </div>

        <div class="proof-block">
          <h4>Proof Sketch</h4>
          <p>Suppose such a \\(U\\) exists. For any two states \\(|\\psi\\rangle\\) and \\(|\\phi\\rangle\\):</p>
          <p class="math-display">$$U(|\\psi\\rangle \\otimes |0\\rangle) = |\\psi\\rangle \\otimes |\\psi\\rangle$$</p>
          <p class="math-display">$$U(|\\phi\\rangle \\otimes |0\\rangle) = |\\phi\\rangle \\otimes |\\phi\\rangle$$</p>

          <p>Taking inner products (and using unitarity of \\(U\\)):</p>
          <p class="math-display">$$\\langle \\psi | \\phi \\rangle \\langle 0 | 0 \\rangle = \\langle \\psi | \\phi \\rangle \\langle \\psi | \\phi \\rangle$$</p>
          <p class="math-display">$$\\langle \\psi | \\phi \\rangle = \\langle \\psi | \\phi \\rangle^2$$</p>

          <p>This implies \\(\\langle \\psi | \\phi \\rangle \\in \\{0, 1\\}\\), so \\(|\\psi\\rangle\\) and \\(|\\phi\\rangle\\) must be either orthogonal or identical. Since this must hold for <em>all</em> pairs of states, we have a contradiction. ∎</p>
        </div>

        <p>The no-cloning theorem has deep implications: quantum information cannot be copied, which forms the basis of quantum cryptography and shows that quantum mechanics is fundamentally different from classical information theory.</p>

        <p>However, <strong>teleportation</strong> is possible: a state can be transferred from one location to another (destroying the original) using entanglement and classical communication.</p>
      `
    },

    {
      type: 'narrative',
      title: 'The Bridge to Consciousness',
      content: `
        <p>Operator algebras provide the rigorous mathematical framework for quantum mechanics—the theory where observation and state are inseparable, much like consciousness and experience.</p>

        <div class="bridge-quote">
          "In the quantum world, the observer and the observed cannot be cleanly separated. The spectrum of an operator is only revealed through measurement, and measurement changes the state. Just as consciousness shapes experience even as it perceives it, the quantum formalism shows that knowledge and being are intertwined at the deepest level."
        </div>

        <p>The GNS construction reveals that every state is a perspective—a way of representing the algebra as concrete operators. Different states yield different representations, different Hilbert spaces, different realities. This plurality of representations mirrors the plurality of conscious experiences: each observer constructs their own experiential space from the raw material of the algebra of observables.</p>

        <p>Von Neumann entropy measures not just disorder but <em>entanglement</em>—the degree to which a system's state cannot be described independently of another. In a bipartite pure state, the entropy of one subsystem equals that of the other, quantifying their mutual entanglement. This is the quantum analogue of correlation, but deeper: entangled systems share a single state that cannot be factored into independent parts.</p>

        <p>Perhaps consciousness, too, involves this kind of entanglement—between subject and object, between self and world, between moments in time. The no-cloning theorem tells us quantum information is unique and cannot be duplicated; similarly, each moment of experience is singular, unrepeatable, and bound to a specific perspective.</p>

        <p>As we move forward, we will see how these quantum structures connect to the geometry of information, the flow of entropy, and ultimately to the question of how systems represent themselves—the heart of the mystery of awareness.</p>
      `
    },

    {
      type: 'exercises',
      title: 'Exercises',
      questions: [
        {
          id: 'd24-q1',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT a property required for a C*-algebra?',
          options: [
            'The involution satisfies (a*)* = a',
            'The C*-identity: ||a*a|| = ||a||²',
            'The algebra is commutative',
            'The space is complete with respect to the norm'
          ],
          correctIndex: 2,
          explanation: 'C*-algebras are generally non-commutative. Commutativity is not required; in fact, the non-commutativity of operator algebras is essential for quantum mechanics.'
        },
        {
          id: 'd24-q2',
          type: 'multiple-choice',
          prompt: 'What is the spectrum σ(A) of the matrix A = [[2, 1], [0, 2]]?',
          options: [
            '{0, 2}',
            '{2}',
            '{1, 2}',
            '{0, 1, 2}'
          ],
          correctIndex: 1,
          explanation: 'The matrix A has a repeated eigenvalue λ = 2 (found by solving det(A - λI) = 0). The spectrum is the set of eigenvalues: σ(A) = {2}.'
        },
        {
          id: 'd24-q3',
          type: 'proof-steps',
          prompt: 'Arrange the steps of the no-cloning theorem proof in the correct order:',
          steps: [
            'Assume a cloning unitary U exists: U(|ψ⟩⊗|0⟩) = |ψ⟩⊗|ψ⟩',
            'Apply U to two different states |ψ⟩ and |φ⟩',
            'Take inner products: ⟨ψ|φ⟩⟨0|0⟩ = ⟨ψ|φ⟩⟨ψ|φ⟩',
            'Simplify to obtain ⟨ψ|φ⟩ = ⟨ψ|φ⟩²',
            'Conclude ⟨ψ|φ⟩ ∈ {0,1}, contradicting arbitrary state pairs'
          ],
          correctOrder: [0, 1, 2, 3, 4]
        },
        {
          id: 'd24-q4',
          type: 'matching',
          prompt: 'Match each quantum concept with its mathematical description:',
          pairs: [
            { left: 'Pure state', right: 'Density operator with ρ² = ρ' },
            { left: 'Observable', right: 'Self-adjoint operator' },
            { left: 'Quantum channel', right: 'Completely positive trace-preserving map' },
            { left: 'Von Neumann entropy', right: '-Tr(ρ log ρ)' }
          ]
        },
        {
          id: 'd24-q5',
          type: 'multiple-choice',
          prompt: 'For a two-level system (qubit), what is the maximum von Neumann entropy?',
          options: [
            '0',
            'log 2 ≈ 0.693',
            '1',
            '∞'
          ],
          correctIndex: 1,
          explanation: 'For a d-dimensional system, the maximum entropy is log(d), achieved by the maximally mixed state. For a qubit (d=2), this is log(2) ≈ 0.693 nats (or 1 bit if using log₂).'
        }
      ]
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Setup Bloch sphere visualization
    const container = main.querySelector('#bloch-canvas-container')
    if (container) {
      const canvas = createCanvas(container, { height: 420 })
      const ctx = canvas.ctx
      const { width, height } = canvas

      // State
      let theta = Math.PI / 4  // polar angle
      let phi = 0               // azimuthal angle
      let dragging = false

      const slider = main.querySelector('#entanglement-slider')
      const sliderValue = main.querySelector('#entanglement-value')
      const entropyDisplay = main.querySelector('#entropy-display')

      let alpha = 0  // entanglement parameter in radians

      // Bloch sphere geometry
      const cx = width / 2
      const cy = height / 2
      const radius = 120

      // Convert spherical to 3D Cartesian (with simple projection)
      function sphericalTo2D(th, ph) {
        const x = Math.sin(th) * Math.cos(ph)
        const y = Math.sin(th) * Math.sin(ph)
        const z = Math.cos(th)

        // Simple orthographic projection (z is depth)
        const scale = 0.6
        return {
          x: cx + radius * x * scale,
          y: cy - radius * z * scale,
          depth: y
        }
      }

      // Von Neumann entropy for two-qubit state |ψ⟩ = cos(α)|00⟩ + sin(α)|11⟩
      function computeEntropy(a) {
        const c = Math.cos(a)
        const s = Math.sin(a)
        // Reduced density matrix eigenvalues
        const lambda1 = c * c
        const lambda2 = s * s

        let entropy = 0
        if (lambda1 > 1e-10) entropy -= lambda1 * Math.log(lambda1)
        if (lambda2 > 1e-10) entropy -= lambda2 * Math.log(lambda2)
        return entropy
      }

      function draw() {
        clearCanvas(canvas)

        // Draw sphere outline (circle)
        ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.3)
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.stroke()

        // Draw axes
        ctx.strokeStyle = withAlpha('#ffffff', 0.4)
        ctx.lineWidth = 1

        // X axis (horizontal)
        ctx.beginPath()
        ctx.moveTo(cx - radius * 0.9, cy)
        ctx.lineTo(cx + radius * 0.9, cy)
        ctx.stroke()

        // Z axis (vertical)
        ctx.beginPath()
        ctx.moveTo(cx, cy - radius * 0.9)
        ctx.lineTo(cx, cy + radius * 0.9)
        ctx.stroke()

        // Y axis (into/out of screen) - dashed
        ctx.setLineDash([5, 5])
        ctx.beginPath()
        ctx.moveTo(cx - radius * 0.5, cy + radius * 0.3)
        ctx.lineTo(cx + radius * 0.5, cy - radius * 0.3)
        ctx.stroke()
        ctx.setLineDash([])

        // Labels
        ctx.fillStyle = withAlpha('#ffffff', 0.6)
        ctx.font = '14px serif'
        ctx.fillText('x', cx + radius * 0.95, cy - 5)
        ctx.fillText('z', cx + 5, cy - radius * 0.95)
        ctx.fillText('|0⟩', cx + 5, cy - radius * 0.95 - 10)
        ctx.fillText('|1⟩', cx + 5, cy + radius * 0.95 + 15)

        // Draw state vector
        const pos = sphericalTo2D(theta, phi)

        // Arrow from center to state
        drawArrow(ctx, cx, cy, pos.x, pos.y, chapter.theme.accent, 2)

        // State point
        const glowSize = 16
        drawGlow(ctx, pos.x, pos.y, glowSize, chapter.theme.accent)
        drawParticle(ctx, pos.x, pos.y, 6, chapter.theme.accent)

        // Display state
        const cosHalf = Math.cos(theta / 2)
        const sinHalf = Math.sin(theta / 2)
        const phaseStr = phi === 0 ? '' : `e^{i${phi.toFixed(2)}}`

        ctx.fillStyle = '#ffffff'
        ctx.font = '16px serif'
        ctx.fillText(`θ = ${theta.toFixed(2)}, φ = ${phi.toFixed(2)}`, 20, height - 60)
        ctx.font = '14px serif'
        ctx.fillText(`|ψ⟩ = ${cosHalf.toFixed(2)}|0⟩ + ${phaseStr}${sinHalf.toFixed(2)}|1⟩`, 20, height - 35)
      }

      function updateEntropy() {
        const entropy = computeEntropy(alpha)
        if (entropyDisplay) {
          entropyDisplay.textContent = `S(ρ_A) = ${entropy.toFixed(3)}`
        }
      }

      // Event handlers
      function onMouseDown(e) {
        const rect = canvas.canvas.getBoundingClientRect()
        const mx = e.clientX - rect.left
        const my = e.clientY - rect.top

        const pos = sphericalTo2D(theta, phi)
        if (dist(mx, my, pos.x, pos.y) < 15) {
          dragging = true
        }
      }

      function onMouseMove(e) {
        if (!dragging) return

        const rect = canvas.canvas.getBoundingClientRect()
        const mx = e.clientX - rect.left
        const my = e.clientY - rect.top

        // Convert mouse to angles (simplified)
        const dx = mx - cx
        const dy = cy - my  // flip y

        // Project onto sphere
        const r = Math.sqrt(dx * dx + dy * dy)
        if (r > radius) return

        const scale = 0.6
        const x = dx / (radius * scale)
        const z = dy / (radius * scale)

        // Reconstruct theta (constrain y = 0 plane for simplicity)
        const rho = Math.sqrt(x * x + z * z)
        if (rho > 1) return

        theta = Math.acos(z)
        phi = Math.atan2(0, x)  // Keep in xz plane

        draw()
      }

      function onMouseUp() {
        dragging = false
      }

      function onSliderChange() {
        const val = parseInt(slider.value)
        alpha = (val / 100) * (Math.PI / 2)  // 0 to π/2
        if (sliderValue) sliderValue.textContent = alpha.toFixed(2)
        updateEntropy()
      }

      canvas.canvas.addEventListener('mousedown', onMouseDown)
      canvas.canvas.addEventListener('mousemove', onMouseMove)
      canvas.canvas.addEventListener('mouseup', onMouseUp)
      canvas.canvas.addEventListener('mouseleave', onMouseUp)

      if (slider) {
        slider.addEventListener('input', onSliderChange)
      }

      // Animation loop
      let animating = true
      function animate() {
        if (!animating) return
        draw()
        requestAnimationFrame(animate)
      }
      animate()
      updateEntropy()

      // Cleanup
      canvas._cleanup = () => {
        animating = false
        canvas.canvas.removeEventListener('mousedown', onMouseDown)
        canvas.canvas.removeEventListener('mousemove', onMouseMove)
        canvas.canvas.removeEventListener('mouseup', onMouseUp)
        canvas.canvas.removeEventListener('mouseleave', onMouseUp)
        if (slider) slider.removeEventListener('input', onSliderChange)
      }

      cleanupFns.push(canvas._cleanup)
    }

    // Collect all canvas cleanups
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error('Cleanup error:', e) }
    }
    cleanupFns = []
  }
}

export default chapter
