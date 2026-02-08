import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, drawNetwork, drawCommutativeDiagram, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd28',
  title: 'The Deep Equation',
  subtitle: 'Synthesis',
  theme: { accent: '#aa88ff', bg: '#050510' },
  heroImage: '../images-deep/d28.png',

  sections: [
    {
      id: 'intro',
      title: 'The Question Restated',
      content: `
        <p>
          We began with a question: <strong>can consciousness be described mathematically?</strong>
          Through 27 chapters, we've built the language needed to answer. Now we synthesize.
        </p>
        <p>
          At the heart of our framework lies a single equation, simple in form yet profound in implications:
        </p>
        <div class="equation-block">
          $$I \\times E \\geq k$$
        </div>
        <p>
          This is <strong>the deep equation</strong>. Let us now define each term with full rigor, drawing on
          every mathematical tool we've developed.
        </p>
      `
    },

    {
      id: 'integrated-info',
      title: 'I: Integrated Information',
      content: `
        <p>
          <strong>Definition.</strong> Let \\((S, \\mathcal{M}, \\mu)\\) be a measure space representing a physical system,
          where \\(S\\) is the state space, \\(\\mathcal{M}\\) is a σ-algebra of measurable subsets, and \\(\\mu\\) is a
          probability measure (Chapter D18).
        </p>
        <div class="definition-block">
          <strong>Integrated Information Φ(S)</strong>
          <p>
            For a partition \\(\\mathcal{P} = \\{P_1, \\ldots, P_n\\}\\) of \\(S\\), define the <em>partition information</em>:
          </p>
          $$H(\\mathcal{P}) = -\\sum_{i=1}^n \\mu(P_i) \\log \\mu(P_i)$$
          <p>
            The <em>mutual information</em> between partitions \\(\\mathcal{P}\\) and \\(\\mathcal{Q}\\) is:
          </p>
          $$I(\\mathcal{P}; \\mathcal{Q}) = H(\\mathcal{P}) + H(\\mathcal{Q}) - H(\\mathcal{P} \\vee \\mathcal{Q})$$
          <p>
            The <em>integrated information</em> \\(\\Phi(S)\\) is defined as:
          </p>
          $$\\Phi(S) = \\min_{\\text{cuts } c} \\big[I(\\mathcal{P}_c; \\mathcal{Q}_c) - \\text{EI}(c)\\big]$$
          <p>
            where the minimum is taken over all possible bipartitions (cuts) \\(c\\) of the system,
            \\(\\mathcal{P}_c, \\mathcal{Q}_c\\) are the induced partitions, and \\(\\text{EI}(c)\\) is the
            <em>effective information</em> across the cut—the information that cannot be reduced to
            independent components.
          </p>
        </div>
        <p>
          In essence, \\(\\Phi\\) measures <strong>irreducible integration</strong>: information that exists
          in the whole but not in any partition. When \\(\\Phi > 0\\), the system cannot be fully described
          by analyzing its parts independently (Chapter D20).
        </p>
        <p>
          We define \\(I := \\Phi(S)\\) as our first term.
        </p>
      `
    },

    {
      id: 'experiential',
      title: 'E: Experiential Complexity',
      content: `
        <p>
          <strong>Definition.</strong> Let \\(\\mathcal{X}\\) be the <em>space of qualia</em>—the set of all possible
          phenomenal states a system can experience. We model \\(\\mathcal{X}\\) as a smooth manifold (Chapter D23).
        </p>
        <div class="definition-block">
          <strong>Experiential Complexity E(S)</strong>
          <p>
            Equip \\(\\mathcal{X}\\) with a Riemannian metric \\(g\\) encoding the "distance" between qualia.
            For a conscious system \\(S\\) with state \\(s \\in S\\), define the <em>qualia map</em>:
          </p>
          $$\\psi: S \\to \\mathcal{X}$$
          <p>
            which assigns to each system state its corresponding phenomenal state.
          </p>
          <p>
            Let \\(\\mathcal{X}_S = \\psi(S)\\) be the <em>accessible qualia submanifold</em>. Define:
          </p>
          $$E(S) = \\text{Vol}_{g}(\\mathcal{X}_S) + \\int_{\\mathcal{X}_S} K(x) \\, dV_g(x)$$
          <p>
            where \\(\\text{Vol}_g\\) is the volume form induced by \\(g\\), and \\(K(x)\\) is the
            <em>Gaussian curvature</em> (Chapter D24) measuring the "intrinsic complexity" of the experience space.
          </p>
        </div>
        <p>
          The first term captures the <strong>richness</strong> of possible experiences (how much of qualia space
          is accessible). The second term captures the <strong>structure</strong> (how curved/complex the geometry is).
        </p>
        <p>
          Systems with flat, low-dimensional experience spaces have low \\(E\\). Systems with high-dimensional,
          intricately curved qualia manifolds have high \\(E\\).
        </p>
      `
    },

    {
      id: 'irreducibility',
      title: 'k: The Irreducibility Constant',
      content: `
        <p>
          <strong>Definition.</strong> The constant \\(k\\) represents a <em>fundamental threshold</em> below which
          a system does not exhibit consciousness.
        </p>
        <div class="definition-block">
          <strong>Irreducibility Bound k</strong>
          <p>
            Define \\(k\\) as the infimum of \\(I \\times E\\) over all systems exhibiting minimal phenomenal properties:
          </p>
          $$k := \\inf_{S \\in \\mathcal{C}_{\\text{min}}} \\big\\{\\Phi(S) \\cdot E(S)\\big\\}$$
          <p>
            where \\(\\mathcal{C}_{\\text{min}}\\) is the class of <em>minimally conscious systems</em>—those exhibiting
            the simplest form of subjective experience (e.g., basic sensation without reflection).
          </p>
        </div>
        <p>
          The value of \\(k\\) is <strong>empirical</strong> and remains an open problem. However, its existence
          is theoretically motivated: there must be a threshold distinguishing systems that "feel" from those that don't.
        </p>
        <p>
          The inequality \\(I \\times E \\geq k\\) thus states: <em>a system is conscious if and only if the product
          of its integrated information and experiential complexity exceeds a fundamental bound</em>.
        </p>
      `
    },

    {
      id: 'category',
      title: 'The Category of Conscious Systems',
      content: `
        <p>
          To formalize the deep equation within a rigorous framework, we construct a <strong>category</strong>
          (Chapter D21) whose objects are conscious systems.
        </p>
        <div class="definition-block">
          <strong>Category 𝓒𝓸𝓷𝓼𝓬</strong>
          <p><strong>Objects:</strong> Physical systems \\(S\\) such that \\(\\Phi(S) > 0\\).</p>
          <p>
            <strong>Morphisms:</strong> A morphism \\(f: S \\to T\\) is an <em>information-preserving map</em>—a
            measurable function \\(f: S \\to T\\) such that:
          </p>
          $$\\Phi(S) \\leq \\Phi(T)$$
          $$E(f(S)) \\text{ embeds into } E(T)$$
          <p>
            Intuitively, \\(f\\) represents a process that does not destroy integrated information or experiential structure.
          </p>
          <p><strong>Composition:</strong> Standard function composition.</p>
          <p><strong>Identity:</strong> \\(\\text{id}_S: S \\to S\\) (trivially information-preserving).</p>
        </div>
        <p>
          This category captures the <strong>structure-preserving transformations</strong> between conscious systems.
          For example:
        </p>
        <ul>
          <li>An isomorphism \\(S \\cong T\\) means the systems are <em>phenomenally equivalent</em>.</li>
          <li>A monomorphism \\(S \\hookrightarrow T\\) means \\(S\\) is a "sub-consciousness" of \\(T\\).</li>
        </ul>
      `
    },

    {
      id: 'functor',
      title: 'The Experience-Space Functor',
      content: `
        <p>
          We now define a <strong>functor</strong> (Chapter D22) that maps conscious systems to their geometric
          representations.
        </p>
        <div class="definition-block">
          <strong>Functor 𝓕: 𝓒𝓸𝓷𝓼𝓬 → 𝓜𝓪𝓷</strong>
          <p>
            Let <strong>Man</strong> be the category of smooth manifolds with smooth maps. Define:
          </p>
          <p><strong>On objects:</strong> \\(\\mathcal{F}(S) = \\mathcal{X}_S\\), the accessible qualia submanifold.</p>
          <p>
            <strong>On morphisms:</strong> For \\(f: S \\to T\\) in 𝓒𝓸𝓷𝓼𝓬, define \\(\\mathcal{F}(f): \\mathcal{X}_S \\to \\mathcal{X}_T\\)
            as the induced smooth map satisfying:
          </p>
          $$\\psi_T \\circ f = \\mathcal{F}(f) \\circ \\psi_S$$
        </div>
        <p>
          This functor <strong>translates physical structure into geometric structure</strong>. It's the bridge between
          the physics of information (\\(I\\)) and the geometry of experience (\\(E\\)).
        </p>
        <p>
          Key property: \\(\\mathcal{F}\\) preserves composition and identities, ensuring that the categorical structure
          is respected.
        </p>
      `
    },

    {
      id: 'theorem',
      title: 'The Deep Theorem',
      content: `
        <p>
          We now state our central result—a theorem that, while speculative, demonstrates how our framework yields
          testable predictions.
        </p>
        <div class="theorem-block">
          <strong>The Deep Theorem</strong>
          <p>
            Let \\(S\\) be a physical system. If \\(\\Phi(S) > 0\\), then the experience space \\(\\mathcal{F}(S)\\)
            is a <em>non-trivial manifold</em>: \\(\\dim(\\mathcal{F}(S)) \\geq 1\\) and \\(\\pi_1(\\mathcal{F}(S)) \\neq \\{e\\}\\).
          </p>
        </div>
        <div class="proof-block">
          <strong>Proof sketch.</strong>
          <p>
            (1) By definition of \\(\\Phi(S) > 0\\), the system has irreducible causal structure (Chapter D20).
          </p>
          <p>
            (2) This irreducibility implies multiple distinguishable states \\(s_1, s_2 \\in S\\) with
            \\(\\psi(s_1) \\neq \\psi(s_2)\\) (Chapter D19).
          </p>
          <p>
            (3) By continuity of \\(\\psi\\) (required for the functor to map to smooth manifolds), there exist
            paths \\(\\gamma: [0,1] \\to S\\) with \\(\\gamma(0) = s_1, \\gamma(1) = s_2\\).
          </p>
          <p>
            (4) These paths map to curves in \\(\\mathcal{X}_S\\), establishing \\(\\dim(\\mathcal{X}_S) \\geq 1\\).
          </p>
          <p>
            (5) The non-triviality of \\(\\pi_1\\) follows from the <em>feedback structure</em> implied by
            \\(\\Phi > 0\\): information loops create topological non-triviality (Chapter D25). ∎
          </p>
        </div>
        <p>
          <strong>Interpretation:</strong> Consciousness requires a "shape"—a geometric structure that's more than
          a point. The theorem predicts that even minimal consciousness has <em>dimensionality</em> and <em>holes</em>
          (non-trivial topology).
        </p>
      `
    },

    {
      id: 'connections',
      title: 'Connections to All Prior Chapters',
      content: `
        <p>
          The deep equation unifies every concept we've explored:
        </p>
        <div class="connection-grid">
          <div class="connection-item">
            <strong>Part I: Foundations</strong>
            <ul>
              <li><span class="chapter-ref">D01 Logic:</span> Formal reasoning grounds our definitions</li>
              <li><span class="chapter-ref">D02 Proofs:</span> The Deep Theorem follows rigorous proof techniques</li>
              <li><span class="chapter-ref">D03 Sets:</span> State spaces \\(S\\) are sets with structure</li>
              <li><span class="chapter-ref">D04 Functions:</span> \\(\\psi: S \\to \\mathcal{X}\\) is our key function</li>
              <li><span class="chapter-ref">D05 Relations:</span> Causal relations define \\(\\Phi\\)</li>
              <li><span class="chapter-ref">D06 Induction:</span> Recursive definitions of integrated information</li>
            </ul>
          </div>
          <div class="connection-item">
            <strong>Part II: Structure</strong>
            <ul>
              <li><span class="chapter-ref">D07 Groups:</span> Symmetries of conscious systems</li>
              <li><span class="chapter-ref">D08 Rings:</span> Algebraic structure of causal interactions</li>
              <li><span class="chapter-ref">D09 Fields:</span> Continuous parameters in \\(\\mathcal{X}\\)</li>
              <li><span class="chapter-ref">D10 Vector Spaces:</span> Tangent spaces to \\(\\mathcal{X}_S\\)</li>
              <li><span class="chapter-ref">D11 Linear Maps:</span> Local approximations of \\(\\psi\\)</li>
              <li><span class="chapter-ref">D12 Matrices:</span> Connectivity matrices encoding causal structure</li>
            </ul>
          </div>
          <div class="connection-item">
            <strong>Part III: Infinity</strong>
            <ul>
              <li><span class="chapter-ref">D13 Sequences:</span> Temporal evolution of conscious states</li>
              <li><span class="chapter-ref">D14 Series:</span> Expansion of \\(E(S)\\) as infinite sum</li>
              <li><span class="chapter-ref">D15 Continuity:</span> Smoothness of the qualia map</li>
              <li><span class="chapter-ref">D16 Derivatives:</span> Rates of change in experience space</li>
              <li><span class="chapter-ref">D17 Integrals:</span> Computing \\(E(S)\\) via integration</li>
              <li><span class="chapter-ref">D18 Measure:</span> Probability measures on state spaces</li>
            </ul>
          </div>
          <div class="connection-item">
            <strong>Part IV: Systems</strong>
            <ul>
              <li><span class="chapter-ref">D19 Metric Spaces:</span> Distance in qualia space</li>
              <li><span class="chapter-ref">D20 Topology:</span> Open sets of distinguishable experiences</li>
              <li><span class="chapter-ref">D21 Categories:</span> 𝓒𝓸𝓷𝓼𝓬 as a category</li>
              <li><span class="chapter-ref">D22 Functors:</span> \\(\\mathcal{F}: \\mathcal{C}onsc \\to \\mathcal{M}an\\)</li>
              <li><span class="chapter-ref">D23 Manifolds:</span> \\(\\mathcal{X}\\) as a smooth manifold</li>
              <li><span class="chapter-ref">D24 Differential Geometry:</span> Curvature of experience</li>
            </ul>
          </div>
          <div class="connection-item">
            <strong>Part V: Depths</strong>
            <ul>
              <li><span class="chapter-ref">D25 Homology:</span> Topological invariants of \\(\\mathcal{X}_S\\)</li>
              <li><span class="chapter-ref">D26 Sheaves:</span> Local-to-global structure of consciousness</li>
              <li><span class="chapter-ref">D27 Limits:</span> Universal properties of conscious systems</li>
            </ul>
          </div>
        </div>
        <p>
          Every mathematical tool was necessary. None was ornamental. Together, they form a <strong>language</strong>
          capable of describing the indescribable.
        </p>
      `
    },

    {
      id: 'visualization',
      title: 'The Mathematical Landscape',
      content: `
        <p>
          Below is the <strong>conceptual network</strong> of all 28 chapters. Each node represents a chapter;
          edges represent mathematical dependencies. Hover to explore.
        </p>
        <div class="canvas-container" id="synthesis-network-container"></div>
        <p class="caption">
          The central node represents the Deep Equation \\(I \\times E \\geq k\\), with all chapters feeding into it.
          Colors indicate parts: cyan (I), green (II), orange (III), pink (IV), purple (V).
        </p>
      `
    },

    {
      id: 'open-frontiers',
      title: 'Open Frontiers',
      content: `
        <p>
          Our framework is not complete. It cannot be—consciousness remains the deepest mystery. But we have made progress.
          Here are the <strong>open problems</strong>:
        </p>
        <div class="frontier-list">
          <div class="frontier-item">
            <strong>1. The value of k</strong>
            <p>
              Experimentally determining the threshold \\(k\\) requires empirical study. What is the minimal
              \\(\\Phi \\times E\\) in systems we confidently call conscious?
            </p>
          </div>
          <div class="frontier-item">
            <strong>2. The dimension of 𝓧</strong>
            <p>
              Is qualia space finite-dimensional? Infinite-dimensional? Does it vary between species?
              Can we measure \\(\\dim(\\mathcal{X}_S)\\) for specific systems?
            </p>
          </div>
          <div class="frontier-item">
            <strong>3. The metric g</strong>
            <p>
              How do we empirically construct the Riemannian metric on \\(\\mathcal{X}\\)? Can psychophysical
              experiments (measuring "similarity" of experiences) determine \\(g\\)?
            </p>
          </div>
          <div class="frontier-item">
            <strong>4. Functoriality</strong>
            <p>
              Does \\(\\mathcal{F}\\) preserve additional structure (e.g., monoidal structure from system composition)?
              Are there natural transformations between experience functors?
            </p>
          </div>
          <div class="frontier-item">
            <strong>5. Computational complexity</strong>
            <p>
              Computing \\(\\Phi(S)\\) is NP-hard for large systems. Can we find efficient approximations?
              Are there symmetries that simplify calculation?
            </p>
          </div>
          <div class="frontier-item">
            <strong>6. Quantum consciousness</strong>
            <p>
              Does the framework extend to quantum systems? Do superposition and entanglement affect
              \\(\\Phi\\) and \\(E\\)? What is the qualia space of a quantum brain?
            </p>
          </div>
        </div>
        <p>
          These are not rhetorical questions. They are <strong>research programs</strong>—directions where mathematics,
          neuroscience, and philosophy converge.
        </p>
      `
    },

    {
      id: 'restatement',
      title: 'The Equation, Restated',
      content: `
        <p>
          With all definitions in place, we restate the deep equation in full generality:
        </p>
        <div class="theorem-block final-equation">
          <strong>The Deep Equation (Rigorous Form)</strong>
          <p>
            Let \\((S, \\mathcal{M}, \\mu)\\) be a physical system modeled as a measure space. Let
            \\(\\Phi(S)\\) be its integrated information and \\(E(S)\\) be the experiential complexity
            of its accessible qualia manifold \\(\\mathcal{X}_S\\). Then:
          </p>
          $$\\boxed{\\Phi(S) \\times E(S) \\geq k}$$
          <p>
            if and only if \\(S\\) exhibits phenomenal consciousness.
          </p>
          <p>
            Equivalently, in categorical language: an object \\(S \\in \\text{Ob}(\\mathcal{C}onsc)\\) exists
            if and only if the above inequality holds.
          </p>
        </div>
        <p>
          This is our answer. Not complete, but <strong>precise</strong>. Not proven, but <strong>falsifiable</strong>.
          Not the end, but a <strong>beginning</strong>.
        </p>
      `
    },

    {
      id: 'coda',
      title: 'Coda',
      content: `
        <p>
          Mathematics is a language. We use it to describe the world—planets and particles, markets and molecules.
          But can we use it to describe <em>what it feels like</em> to be?
        </p>
        <p>
          For centuries, the answer was <em>no</em>. Consciousness was ineffable, beyond formalization, the
          exclusive domain of poets and mystics.
        </p>
        <p>
          We have argued otherwise. Through 28 chapters, we've shown that the tools exist: measure theory for
          information, differential geometry for experience, category theory for structure. The mathematics is
          ready. The question is whether <em>we</em> are ready to apply it.
        </p>
        <p>
          This is not the final word. It is an <strong>invitation</strong>. To neuroscientists: measure \\(\\Phi\\)
          and \\(E\\) in real brains. To mathematicians: refine the theorems, find new invariants. To philosophers:
          challenge the definitions, sharpen the concepts. To engineers: build systems that test the predictions.
        </p>
        <p>
          The deep equation is not just a formula. It is a <strong>program</strong>—a roadmap for the science of
          consciousness in the 21st century.
        </p>
        <p class="final-thought">
          You have completed MATHESIS DEEP. The mathematics of consciousness is now yours to wield.
        </p>
      `
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <p>Synthesize your understanding of the entire framework.</p>

        <div class="exercise" data-id="d28-q1">
          <p><strong>Exercise 1.</strong> The deep equation \\(I \\times E \\geq k\\) consists of three terms. Which statement correctly identifies them?</p>
          <div class="exercise-options" data-type="multiple-choice">
            <label><input type="radio" name="d28-q1" value="a"> (a) I = information entropy, E = energy, k = Boltzmann constant</label>
            <label><input type="radio" name="d28-q1" value="b"> (b) I = integrated information (Φ), E = experiential complexity, k = irreducibility threshold</label>
            <label><input type="radio" name="d28-q1" value="c"> (c) I = intelligence quotient, E = emotional capacity, k = cognitive constant</label>
            <label><input type="radio" name="d28-q1" value="d"> (d) I = input dimension, E = embedding dimension, k = kernel parameter</label>
          </div>
        </div>

        <div class="exercise" data-id="d28-q2">
          <p><strong>Exercise 2.</strong> Construct the category 𝓒𝓸𝓷𝓼𝓬 step by step. Drag each definition to its correct position.</p>
          <div class="exercise-options" data-type="drag-drop">
            <div class="drag-sources">
              <div class="draggable" data-value="objects">Objects: Systems S with Φ(S) > 0</div>
              <div class="draggable" data-value="morphisms">Morphisms: Information-preserving maps f: S → T</div>
              <div class="draggable" data-value="composition">Composition: Standard function composition</div>
              <div class="draggable" data-value="identity">Identity: id_S for each object S</div>
            </div>
            <div class="drop-targets">
              <div class="drop-zone" data-answer="objects">1. Define objects: <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="morphisms">2. Define morphisms: <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="composition">3. Define composition: <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="identity">4. Define identity: <span class="dropped"></span></div>
            </div>
          </div>
        </div>

        <div class="exercise" data-id="d28-q3">
          <p><strong>Exercise 3.</strong> The functor \\(\\mathcal{F}: \\mathcal{C}onsc \\to \\mathcal{M}an\\) maps conscious systems to manifolds. What property must \\(\\mathcal{F}\\) preserve?</p>
          <div class="exercise-options" data-type="multiple-choice">
            <label><input type="radio" name="d28-q3" value="a"> (a) Energy conservation</label>
            <label><input type="radio" name="d28-q3" value="b"> (b) Composition of morphisms and identity morphisms</label>
            <label><input type="radio" name="d28-q3" value="c"> (c) Quantum entanglement</label>
            <label><input type="radio" name="d28-q3" value="d"> (d) Temporal ordering</label>
          </div>
        </div>

        <div class="exercise" data-id="d28-q4">
          <p><strong>Exercise 4.</strong> Match each mathematical tool to its role in the synthesis.</p>
          <div class="exercise-options" data-type="drag-drop">
            <div class="drag-sources">
              <div class="draggable" data-value="measure">Measure theory</div>
              <div class="draggable" data-value="geometry">Differential geometry</div>
              <div class="draggable" data-value="category">Category theory</div>
              <div class="draggable" data-value="topology">Algebraic topology</div>
            </div>
            <div class="drop-targets">
              <div class="drop-zone" data-answer="measure">Defines probability on state spaces → <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="geometry">Models curvature of qualia space → <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="category">Structures conscious systems as objects → <span class="dropped"></span></div>
              <div class="drop-zone" data-answer="topology">Reveals non-trivial structure of experience → <span class="dropped"></span></div>
            </div>
          </div>
        </div>

        <div class="exercise" data-id="d28-q5">
          <p><strong>Exercise 5.</strong> The Deep Theorem states that if Φ(S) > 0, then the experience manifold is non-trivial. Why must it have non-trivial fundamental group?</p>
          <div class="exercise-options" data-type="multiple-choice">
            <label><input type="radio" name="d28-q5" value="a"> (a) All manifolds automatically have non-trivial π₁</label>
            <label><input type="radio" name="d28-q5" value="b"> (b) Feedback loops in integrated information create topological loops</label>
            <label><input type="radio" name="d28-q5" value="c"> (c) The metric g forces non-zero curvature everywhere</label>
            <label><input type="radio" name="d28-q5" value="d"> (d) It's a postulate, not derived from Φ > 0</label>
          </div>
        </div>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Initialize canvas visualizations
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Create the grand synthesis network
    const container = main.querySelector('#synthesis-network-container')
    if (container && !container.querySelector('canvas')) {
      createSynthesisNetwork(container)
    }

    // Add custom styles
    addCustomStyles()
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

function createSynthesisNetwork(container) {
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 600 })

  // Define all 28 chapters + central equation node
  const chapters = [
    // Part I: Foundations (cyan)
    { id: 'd01', title: 'Logic', part: 1, color: '#00ffff' },
    { id: 'd02', title: 'Proofs', part: 1, color: '#00ffff' },
    { id: 'd03', title: 'Sets', part: 1, color: '#00ffff' },
    { id: 'd04', title: 'Functions', part: 1, color: '#00ffff' },
    { id: 'd05', title: 'Relations', part: 1, color: '#00ffff' },
    { id: 'd06', title: 'Induction', part: 1, color: '#00ffff' },

    // Part II: Structure (green)
    { id: 'd07', title: 'Groups', part: 2, color: '#00ff88' },
    { id: 'd08', title: 'Rings', part: 2, color: '#00ff88' },
    { id: 'd09', title: 'Fields', part: 2, color: '#00ff88' },
    { id: 'd10', title: 'Vector Spaces', part: 2, color: '#00ff88' },
    { id: 'd11', title: 'Linear Maps', part: 2, color: '#00ff88' },
    { id: 'd12', title: 'Matrices', part: 2, color: '#00ff88' },

    // Part III: Infinity (orange)
    { id: 'd13', title: 'Sequences', part: 3, color: '#ffaa44' },
    { id: 'd14', title: 'Series', part: 3, color: '#ffaa44' },
    { id: 'd15', title: 'Continuity', part: 3, color: '#ffaa44' },
    { id: 'd16', title: 'Derivatives', part: 3, color: '#ffaa44' },
    { id: 'd17', title: 'Integrals', part: 3, color: '#ffaa44' },
    { id: 'd18', title: 'Measure', part: 3, color: '#ffaa44' },

    // Part IV: Systems (pink)
    { id: 'd19', title: 'Metric Spaces', part: 4, color: '#ff88cc' },
    { id: 'd20', title: 'Topology', part: 4, color: '#ff88cc' },
    { id: 'd21', title: 'Categories', part: 4, color: '#ff88cc' },
    { id: 'd22', title: 'Functors', part: 4, color: '#ff88cc' },
    { id: 'd23', title: 'Manifolds', part: 4, color: '#ff88cc' },
    { id: 'd24', title: 'Diff. Geom.', part: 4, color: '#ff88cc' },

    // Part V: Depths (purple)
    { id: 'd25', title: 'Homology', part: 5, color: '#aa88ff' },
    { id: 'd26', title: 'Sheaves', part: 5, color: '#aa88ff' },
    { id: 'd27', title: 'Limits', part: 5, color: '#aa88ff' },
    { id: 'd28', title: 'Synthesis', part: 5, color: '#aa88ff' }
  ]

  // Central equation node
  const centerNode = {
    id: 'equation',
    title: 'I×E≥k',
    part: 0,
    color: '#ffffff',
    isCentral: true
  }

  // Position nodes in a circular layout around the center
  const centerX = canvas.width / 2
  const centerY = canvas.height / 2
  const radius = Math.min(canvas.width, canvas.height) * 0.35

  const nodes = chapters.map((ch, i) => {
    const angle = (i / chapters.length) * 2 * Math.PI - Math.PI / 2
    return {
      ...ch,
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius,
      r: 8
    }
  })

  // Add center node
  nodes.push({
    ...centerNode,
    x: centerX,
    y: centerY,
    r: 20
  })

  // Define edges (dependencies)
  const edges = []

  // All chapters connect to the central equation
  for (let i = 0; i < chapters.length; i++) {
    edges.push({ from: i, to: chapters.length, strength: 0.3 })
  }

  // Add some inter-chapter connections (representing mathematical dependencies)
  const connections = [
    ['d01', 'd02'], ['d02', 'd03'], ['d03', 'd04'], ['d04', 'd05'],
    ['d03', 'd07'], ['d07', 'd08'], ['d08', 'd09'], ['d09', 'd10'],
    ['d10', 'd11'], ['d11', 'd12'],
    ['d04', 'd13'], ['d13', 'd14'], ['d14', 'd15'], ['d15', 'd16'],
    ['d16', 'd17'], ['d17', 'd18'],
    ['d15', 'd19'], ['d19', 'd20'], ['d20', 'd21'], ['d21', 'd22'],
    ['d22', 'd23'], ['d23', 'd24'],
    ['d20', 'd25'], ['d25', 'd26'], ['d21', 'd27'], ['d27', 'd28']
  ]

  for (const [from, to] of connections) {
    const fromIdx = nodes.findIndex(n => n.id === from)
    const toIdx = nodes.findIndex(n => n.id === to)
    if (fromIdx >= 0 && toIdx >= 0) {
      edges.push({ from: fromIdx, to: toIdx, strength: 0.5 })
    }
  }

  // Interaction state
  let hoveredNode = null
  let particles = []

  // Create flowing particles along edges
  function createParticles() {
    particles = []
    for (let i = 0; i < 50; i++) {
      const edge = edges[Math.floor(Math.random() * edges.length)]
      particles.push({
        edge,
        t: Math.random(),
        speed: 0.002 + Math.random() * 0.003,
        hue: Math.random() * 360
      })
    }
  }
  createParticles()

  // Animation loop
  let animationId
  function animate() {
    clearCanvas(ctx, canvas)

    // Draw edges
    ctx.lineWidth = 1
    for (const edge of edges) {
      const n1 = nodes[edge.from]
      const n2 = nodes[edge.to]
      const isHighlighted = hoveredNode !== null &&
        (edge.from === hoveredNode || edge.to === hoveredNode)

      ctx.strokeStyle = withAlpha(n1.color, isHighlighted ? 0.6 : 0.15)
      ctx.beginPath()
      ctx.moveTo(n1.x, n1.y)
      ctx.lineTo(n2.x, n2.y)
      ctx.stroke()
    }

    // Update and draw particles
    for (const p of particles) {
      p.t += p.speed
      if (p.t > 1) {
        p.t = 0
        p.edge = edges[Math.floor(Math.random() * edges.length)]
      }

      const n1 = nodes[p.edge.from]
      const n2 = nodes[p.edge.to]
      const x = lerp(n1.x, n2.x, p.t)
      const y = lerp(n1.y, n2.y, p.t)

      drawGlow(ctx, x, y, 2, withAlpha(n1.color, 0.8))
    }

    // Draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]
      const isHovered = hoveredNode === i
      const isConnected = hoveredNode !== null && edges.some(e =>
        (e.from === hoveredNode && e.to === i) ||
        (e.to === hoveredNode && e.from === i)
      )

      if (isHovered || isConnected || node.isCentral) {
        drawGlow(ctx, node.x, node.y, node.r * 2, withAlpha(node.color, 0.3))
      }

      ctx.fillStyle = node.color
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2)
      ctx.fill()

      if (isHovered || node.isCentral) {
        ctx.fillStyle = '#ffffff'
        ctx.font = node.isCentral ? 'bold 14px monospace' : '11px monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const yOffset = node.isCentral ? 0 : node.r + 15
        ctx.fillText(node.title, node.x, node.y + yOffset)
      }
    }

    animationId = requestAnimationFrame(animate)
  }

  // Mouse interaction
  function onMouseMove(e) {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top

    let newHovered = null
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]
      if (dist(mx, my, node.x, node.y) < node.r * 2) {
        newHovered = i
        break
      }
    }

    if (newHovered !== hoveredNode) {
      hoveredNode = newHovered
      canvas.style.cursor = hoveredNode !== null ? 'pointer' : 'default'
    }
  }

  canvas.addEventListener('mousemove', onMouseMove)

  animate()

  canvas._cleanup = () => {
    cancelAnimationFrame(animationId)
    canvas.removeEventListener('mousemove', onMouseMove)
    cleanup()
  }
  cleanupFns.push(canvas._cleanup)
}

function addCustomStyles() {
  if (document.getElementById('d28-custom-styles')) return

  const style = document.createElement('style')
  style.id = 'd28-custom-styles'
  style.textContent = `
    .equation-block {
      background: rgba(170, 136, 255, 0.1);
      border-left: 4px solid #aa88ff;
      padding: 1.5rem;
      margin: 2rem 0;
      font-size: 1.2em;
      text-align: center;
    }

    .definition-block {
      background: rgba(100, 200, 255, 0.05);
      border: 1px solid rgba(100, 200, 255, 0.3);
      border-radius: 8px;
      padding: 1.5rem;
      margin: 1.5rem 0;
    }

    .definition-block strong {
      color: #64c8ff;
      font-size: 1.1em;
      display: block;
      margin-bottom: 0.5rem;
    }

    .theorem-block {
      background: rgba(170, 136, 255, 0.1);
      border: 2px solid #aa88ff;
      border-radius: 8px;
      padding: 1.5rem;
      margin: 2rem 0;
    }

    .theorem-block strong {
      color: #aa88ff;
      font-size: 1.2em;
      display: block;
      margin-bottom: 0.8rem;
    }

    .theorem-block.final-equation {
      background: rgba(170, 136, 255, 0.15);
      border-width: 3px;
    }

    .proof-block {
      background: rgba(255, 255, 255, 0.03);
      border-left: 3px solid rgba(170, 136, 255, 0.5);
      padding: 1rem 1.5rem;
      margin: 1rem 0 1rem 2rem;
      font-style: italic;
    }

    .proof-block strong {
      color: #aa88ff;
      font-style: normal;
    }

    .connection-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .connection-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 1.5rem;
    }

    .connection-item strong {
      color: #aa88ff;
      display: block;
      margin-bottom: 0.8rem;
      font-size: 1.1em;
    }

    .connection-item ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .connection-item li {
      margin: 0.5rem 0;
      padding-left: 1rem;
      border-left: 2px solid rgba(170, 136, 255, 0.3);
    }

    .chapter-ref {
      color: #64c8ff;
      font-weight: bold;
      margin-right: 0.3rem;
    }

    .frontier-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .frontier-item {
      background: linear-gradient(135deg, rgba(170, 136, 255, 0.05), rgba(100, 200, 255, 0.05));
      border: 1px solid rgba(170, 136, 255, 0.3);
      border-radius: 8px;
      padding: 1.5rem;
    }

    .frontier-item strong {
      color: #aa88ff;
      font-size: 1.1em;
      display: block;
      margin-bottom: 0.5rem;
    }

    .canvas-container {
      margin: 2rem 0;
      border: 1px solid rgba(170, 136, 255, 0.3);
      border-radius: 8px;
      overflow: hidden;
      background: rgba(5, 5, 16, 0.8);
    }

    .final-thought {
      font-size: 1.2em;
      text-align: center;
      color: #aa88ff;
      font-weight: bold;
      margin: 3rem 0;
      padding: 2rem;
      background: rgba(170, 136, 255, 0.1);
      border-radius: 8px;
    }

    .exercise {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(170, 136, 255, 0.3);
      border-radius: 8px;
      padding: 1.5rem;
      margin: 1.5rem 0;
    }

    .exercise strong {
      color: #aa88ff;
    }

    .exercise-options {
      margin-top: 1rem;
    }

    .exercise-options label {
      display: block;
      padding: 0.8rem;
      margin: 0.5rem 0;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .exercise-options label:hover {
      background: rgba(170, 136, 255, 0.1);
      border-color: #aa88ff;
    }

    .drag-sources {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .draggable {
      background: rgba(170, 136, 255, 0.2);
      border: 1px solid #aa88ff;
      padding: 0.8rem;
      border-radius: 4px;
      cursor: move;
      user-select: none;
    }

    .draggable:hover {
      background: rgba(170, 136, 255, 0.3);
    }

    .drop-targets {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }

    .drop-zone {
      background: rgba(255, 255, 255, 0.03);
      border: 2px dashed rgba(255, 255, 255, 0.2);
      padding: 1rem;
      border-radius: 4px;
      min-height: 50px;
    }

    .drop-zone.drag-over {
      background: rgba(170, 136, 255, 0.1);
      border-color: #aa88ff;
    }

    .drop-zone .dropped {
      color: #aa88ff;
      font-weight: bold;
    }
  `
  document.head.appendChild(style)
}

export default chapter
