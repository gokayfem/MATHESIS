import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, drawNetwork, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd26',
  title: 'The Phi',
  subtitle: 'IIT (Rigorous)',
  theme: { accent: '#aa88ff', bg: '#050510' },
  heroImage: '../images-deep/d26.png',

  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      content: `
        <p>
          Integrated Information Theory (IIT) proposes that consciousness is <em>identical</em>
          to integrated information — measurable as <strong>Φ</strong> (big phi). Unlike functionalist
          theories, IIT provides a mathematical framework that assigns a quantity of consciousness
          to any physical system based on its causal structure.
        </p>
        <p>
          Developed by Giulio Tononi and colleagues, IIT begins with phenomenological axioms
          about the essential properties of experience and translates them into postulates
          about physical systems. The theory predicts which systems are conscious, to what degree,
          and what their experiences are like.
        </p>
        <p>
          This chapter presents the rigorous mathematical formalism of IIT 3.0, including
          transition probability matrices, cause-effect repertoires, small phi (φ), and
          big Phi (Φ). We explore the computational complexity of Φ calculation and compare
          IIT to competing theories of consciousness.
        </p>
      `
    },

    {
      id: 'axioms',
      title: '1. The Five Axioms',
      content: `
        <p>
          IIT derives its mathematical structure from five phenomenological axioms —
          essential properties that any experience must have:
        </p>

        <div class="definition-block">
          <strong>Axiom 1: Intrinsic Existence</strong><br>
          Consciousness exists: each experience is actual — indeed, it is the only thing
          whose existence is absolutely certain. Moreover, it exists from its own intrinsic
          perspective, independent of external observers.
        </div>

        <div class="definition-block">
          <strong>Axiom 2: Composition</strong><br>
          Consciousness is structured: each experience is composed of multiple phenomenological
          distinctions and relations. For example, seeing a red square involves the distinction
          "red" (not blue), "square" (not circle), and their spatial relation.
        </div>

        <div class="definition-block">
          <strong>Axiom 3: Information</strong><br>
          Consciousness is specific: each experience is the particular way it is —
          thus, it differs from other possible experiences (differentiation). Each experience
          specifies a particular "location" in the space of possibilities.
        </div>

        <div class="definition-block">
          <strong>Axiom 4: Integration</strong><br>
          Consciousness is unified: each experience is irreducible to non-interdependent
          components. You cannot experience "seeing red" and "hearing a tone" as two
          separate experiences — they are unified into one whole.
        </div>

        <div class="definition-block">
          <strong>Axiom 5: Exclusion</strong><br>
          Consciousness is definite: each experience has a particular grain (content and
          spatiotemporal extent) — no more, no less. It flows at a particular speed,
          has a particular resolution, and excludes alternative versions of itself.
        </div>

        <p>
          These axioms are translated into physical postulates about mechanisms, their
          cause-effect power, and how they integrate information. The mathematical formalism
          makes IIT's predictions precise and testable.
        </p>
      `
    },

    {
      id: 'formalism',
      title: '2. Mathematical Formalism',
      content: `
        <p>
          IIT analyzes systems of binary elements (generalizable to continuous variables).
          The fundamental object is the <strong>Transition Probability Matrix (TPM)</strong>,
          which specifies how the system evolves.
        </p>

        <div class="definition-block">
          <strong>Definition: State Space</strong><br>
          For <em>n</em> binary elements, the state space consists of 2<sup><em>n</em></sup>
          possible states. A state <strong>s</strong> = (s₁, s₂, ..., sₙ) where sᵢ ∈ {0, 1}.
        </div>

        <div class="definition-block">
          <strong>Definition: Transition Probability Matrix</strong><br>
          The TPM is a 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> matrix where
          TPM[<strong>s</strong>, <strong>s'</strong>] = P(<strong>s'</strong> at t+1 | <strong>s</strong> at t).
          <br><br>
          For deterministic systems: TPM[<strong>s</strong>, <strong>s'</strong>] ∈ {0, 1}.
        </div>

        <p>
          <strong>Example TPM (3 elements):</strong>
        </p>
        <pre style="background: rgba(170,136,255,0.1); padding: 12px; border-radius: 4px; font-family: 'Courier New', monospace; font-size: 13px;">
Current State → Next State
000 → 001  (P = 1.0)
001 → 010  (P = 1.0)
010 → 011  (P = 1.0)
011 → 100  (P = 1.0)
100 → 101  (P = 1.0)
101 → 110  (P = 1.0)
110 → 111  (P = 1.0)
111 → 000  (P = 1.0)
        </pre>

        <p>
          Each element's update rule can depend on other elements. For instance,
          element A might follow: A(t+1) = B(t) AND C(t).
        </p>

        <h3 style="color: #aa88ff; margin-top: 24px;">Mechanisms and Cause-Effect Repertoires</h3>

        <div class="definition-block">
          <strong>Definition: Mechanism</strong><br>
          A mechanism <strong>M</strong> is a subset of elements. A mechanism in state
          <strong>m</strong> has cause-effect power over the rest of the system.
        </div>

        <div class="definition-block">
          <strong>Definition: Cause Repertoire</strong><br>
          The cause repertoire of mechanism <strong>M</strong> = <strong>m</strong> over
          purview <strong>Z</strong> is the probability distribution:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              \\text{Cause}(<strong>M</strong>=<strong>m</strong>, <strong>Z</strong>)
              = P(<strong>Z</strong>_{t-1} | <strong>M</strong>_t = <strong>m</strong>)
            </span>
          </div>
          This specifies how the current state of <strong>M</strong> constrains past states of <strong>Z</strong>.
        </div>

        <div class="definition-block">
          <strong>Definition: Effect Repertoire</strong><br>
          The effect repertoire of mechanism <strong>M</strong> = <strong>m</strong> over
          purview <strong>Z</strong> is:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              \\text{Effect}(<strong>M</strong>=<strong>m</strong>, <strong>Z</strong>)
              = P(<strong>Z</strong>_{t+1} | <strong>M</strong>_t = <strong>m</strong>)
            </span>
          </div>
          This specifies how the current state of <strong>M</strong> constrains future states of <strong>Z</strong>.
        </div>

        <p>
          The unconstrained (baseline) distribution is the maximum entropy distribution
          given the marginal probabilities of the system.
        </p>
      `
    },

    {
      id: 'small-phi',
      title: '3. Small Phi (φ) — Mechanism Integration',
      content: `
        <p>
          Small phi (φ) measures how much a mechanism, in its current state, irreducibly
          constrains its cause-effect purview. It quantifies the integrated information
          of a single mechanism.
        </p>

        <div class="definition-block">
          <strong>Definition: Earth Mover's Distance</strong><br>
          The difference between two probability distributions is measured by the
          <em>Earth Mover's Distance</em> (EMD), also known as Wasserstein distance:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              D(p, q) = \\min_{\\gamma \\in \\Gamma(p,q)} \\sum_{i,j} \\gamma_{ij} d(i, j)
            </span>
          </div>
          where Γ(p,q) are all joint distributions with marginals p and q, and d(i,j)
          is the Hamming distance between states.
        </div>

        <div class="theorem-block">
          <strong>Theorem: Small Phi (Cause)</strong><br>
          The integrated cause information of mechanism <strong>M</strong> = <strong>m</strong>
          over purview <strong>Z</strong> is:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              \\varphi^{\\text{cause}}(<strong>M</strong>=<strong>m</strong>, <strong>Z</strong>)
              = \\min_{\\text{partition}} D(\\text{Cause}, \\text{Cause}^{\\text{part}})
            </span>
          </div>
          where the minimum is over all unidirectional partitions of connections
          from <strong>Z</strong> to <strong>M</strong>.
        </div>

        <div class="theorem-block">
          <strong>Theorem: Small Phi (Effect)</strong><br>
          Similarly, the integrated effect information is:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              \\varphi^{\\text{effect}}(<strong>M</strong>=<strong>m</strong>, <strong>Z</strong>)
              = \\min_{\\text{partition}} D(\\text{Effect}, \\text{Effect}^{\\text{part}})
            </span>
          </div>
          where the minimum is over all unidirectional partitions of connections
          from <strong>M</strong> to <strong>Z</strong>.
        </div>

        <div class="definition-block">
          <strong>Definition: Concept (Core Cause-Effect)</strong><br>
          A concept is the maximally irreducible cause-effect repertoire of a mechanism.
          For mechanism <strong>M</strong> = <strong>m</strong>:
          <ol style="margin: 8px 0; padding-left: 24px;">
            <li>Find purview <strong>Z<sub>c</sub></strong> that maximizes φ<sup>cause</sup></li>
            <li>Find purview <strong>Z<sub>e</sub></strong> that maximizes φ<sup>effect</sup></li>
            <li>The concept's φ is min(φ<sup>cause</sup>, φ<sup>effect</sup>)</li>
          </ol>
          Only mechanisms with φ > 0 specify concepts.
        </div>

        <p>
          <strong>Example Calculation:</strong>
        </p>
        <pre style="background: rgba(170,136,255,0.1); padding: 12px; border-radius: 4px; font-family: 'Courier New', monospace; font-size: 13px;">
System: A, B, C (binary elements)
Mechanism: M = {A} in state A=1

Update rule: A(t+1) = B(t) OR C(t)

Effect over purview Z = {B, C}:
  P(BC at t+1 | A=1) = [0.25, 0.25, 0.25, 0.25]  (unconstrained by A)

Partition A→B || A→C:
  P(B at t+1 | A=1) × P(C at t+1 | A=1) = same distribution

EMD = 0, therefore φ = 0 (mechanism has no effect)

If instead A(t+1) = B(t) XOR C(t):
  P(BC at t+1 | A=1) might specify a non-uniform distribution
  Partition would differ from integrated
  φ > 0 (mechanism integrates information)
        </pre>
      `
    },

    {
      id: 'big-phi',
      title: '4. Big Phi (Φ) — System Integration',
      content: `
        <p>
          Big Phi (Φ) measures the integrated information of the entire system.
          It quantifies how much the system as a whole is irreducible to its parts —
          this is identified with the level of consciousness.
        </p>

        <div class="definition-block">
          <strong>Definition: Conceptual Structure</strong><br>
          The conceptual structure <strong>C</strong> of a system in state <strong>s</strong>
          is the set of all concepts (maximally irreducible cause-effect repertoires)
          specified by the mechanisms in the system.
          <div style="text-align: center; margin: 12px 0;">
            <strong>C</strong>(<strong>s</strong>) = { concept₁, concept₂, ..., conceptₖ }
          </div>
        </div>

        <div class="theorem-block">
          <strong>Theorem: Big Phi (Φ)</strong><br>
          The integrated information Φ of system <strong>S</strong> in state <strong>s</strong> is:
          <div style="text-align: center; margin: 12px 0;">
            <span class="katex-display">
              \\Phi(<strong>S</strong>, <strong>s</strong>)
              = \\min_{\\text{partition}} D(<strong>C</strong>, <strong>C}^{\\text{part}})
            </span>
          </div>
          where:
          <ul style="margin: 8px 0; padding-left: 24px;">
            <li><strong>C</strong> is the conceptual structure of the whole system</li>
            <li><strong>C</strong><sup>part</sup> is the conceptual structure after partition</li>
            <li>The minimum is over all unidirectional partitions of the system</li>
            <li>D is the extended Earth Mover's Distance in concept space</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Definition: Minimum Information Partition (MIP)</strong><br>
          The MIP is the partition that minimizes the distance between <strong>C</strong>
          and <strong>C</strong><sup>part</sup>. This is the partition that "makes the least
          difference" — yet if Φ > 0, even this minimal partition changes the conceptual structure.
        </div>

        <p>
          <strong>Computing Φ — The Algorithm:</strong>
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>Enumerate mechanisms:</strong> For each subset M ⊆ S</li>
          <li><strong>Compute cause repertoires:</strong> For each purview Z, compute φ<sup>cause</sup></li>
          <li><strong>Compute effect repertoires:</strong> For each purview Z, compute φ<sup>effect</sup></li>
          <li><strong>Identify concepts:</strong> Select M, Z pairs with maximal φ</li>
          <li><strong>Build constellation:</strong> Collect all concepts into <strong>C</strong></li>
          <li><strong>Try all partitions:</strong> For each partition, recompute <strong>C</strong><sup>part</sup></li>
          <li><strong>Find MIP:</strong> The partition minimizing D(<strong>C</strong>, <strong>C</strong><sup>part</sup>)</li>
          <li><strong>Return Φ:</strong> The distance for the MIP</li>
        </ol>

        <div class="theorem-block">
          <strong>Theorem: Φ > 0 ⟺ Consciousness</strong><br>
          According to IIT, a system is conscious if and only if Φ > 0. The magnitude
          of Φ corresponds to the quantity of consciousness, and the conceptual structure
          <strong>C</strong> determines the quality (what the experience is like).
        </div>

        <p>
          <strong>Key Predictions:</strong>
        </p>
        <ul style="line-height: 1.8;">
          <li>The cerebellum has low Φ despite many neurons (feedforward architecture)</li>
          <li>Dreamless sleep and anesthesia reduce Φ</li>
          <li>Split-brain patients have two separate φ-maximizing systems</li>
          <li>Simple feedforward networks have Φ = 0 (no integration)</li>
          <li>The cerebral cortex has high Φ (recurrent, integrated structure)</li>
        </ul>
      `
    },

    {
      id: 'visualization',
      title: 'Interactive Phi Calculator',
      content: `
        <p>
          Explore integrated information by constructing small networks and computing φ and Φ.
          Toggle connections, set element states, and watch how the system's integrated
          information changes.
        </p>
        <div class="canvas-container">
          <canvas id="phi-canvas"></canvas>
          <div style="margin-top: 12px; font-size: 13px; color: #aaa;">
            <strong>Controls:</strong> Click nodes to toggle state (0/1). Click between nodes
            to add/remove connections. Green = contributes to Φ, purple = isolated.
          </div>
        </div>
        <div id="phi-output" style="margin-top: 16px; padding: 12px; background: rgba(170,136,255,0.1); border-radius: 4px; font-family: 'Courier New', monospace; font-size: 13px;">
          Φ will be displayed here...
        </div>
      `
    },

    {
      id: 'complexity',
      title: '5. Computational Complexity',
      content: `
        <p>
          Computing Φ exactly is computationally intractable for large systems.
          The complexity arises from the combinatorial explosion of mechanisms, purviews,
          and partitions.
        </p>

        <div class="theorem-block">
          <strong>Theorem: Φ Calculation is NP-Hard</strong><br>
          For a system with <em>n</em> elements:
          <ul style="margin: 8px 0; padding-left: 24px;">
            <li>Number of possible mechanisms: 2<sup><em>n</em></sup></li>
            <li>Number of purviews per mechanism: 2<sup><em>n</em></sup></li>
            <li>Number of partitions: exponential in <em>n</em></li>
          </ul>
          Finding the MIP requires evaluating all partitions, making Φ calculation
          NP-hard in the number of elements.
        </div>

        <div class="proof-block">
          <strong>Proof Sketch:</strong><br>
          <ol style="margin: 8px 0; padding-left: 24px;">
            <li>For <em>n</em> elements, there are O(2<sup>2<em>n</em></sup>) possible unidirectional partitions</li>
            <li>Each partition requires recomputing the conceptual structure <strong>C</strong><sup>part</sup></li>
            <li>Computing <strong>C</strong> requires finding all concepts: O(2<sup><em>n</em></sup>) mechanisms
                × O(2<sup><em>n</em></sup>) purviews</li>
            <li>Each φ calculation involves EMD, which is polynomial but costly</li>
            <li>Total complexity: exponential in <em>n</em></li>
          </ol>
          For <em>n</em> = 10, this is already billions of operations. For <em>n</em> = 100
          (a tiny neural network), exact computation is impossible. ∎
        </div>

        <p>
          <strong>Approximation Methods:</strong>
        </p>
        <ul style="line-height: 1.8;">
          <li><strong>PyPhi library:</strong> Implements optimizations (pruning, caching) for <em>n</em> ≤ 12</li>
          <li><strong>Heuristic MIP search:</strong> Sample partitions instead of exhaustive search</li>
          <li><strong>Upper and lower bounds:</strong> Theoretical bounds on Φ without exact calculation</li>
          <li><strong>Neural network approximations:</strong> Train NNs to predict Φ from system features</li>
          <li><strong>IIT 4.0:</strong> Reformulation using unfolded cause-effect structures (ongoing)</li>
        </ul>

        <p>
          This computational barrier is both a practical challenge and a theoretical insight:
          consciousness (if IIT is correct) is computationally irreducible. You cannot know
          the Φ of a brain without essentially simulating it.
        </p>
      `
    },

    {
      id: 'comparison',
      title: '6. Comparison with Other Theories',
      content: `
        <p>
          How does IIT compare to Global Workspace Theory (GWT) and Higher-Order Thought (HOT) theories?
        </p>

        <h3 style="color: #aa88ff; margin-top: 20px;">IIT vs. Global Workspace Theory</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr style="background: rgba(170,136,255,0.2);">
            <th style="padding: 8px; border: 1px solid #555;">Aspect</th>
            <th style="padding: 8px; border: 1px solid #555;">IIT</th>
            <th style="padding: 8px; border: 1px solid #555;">GWT</th>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Consciousness is...</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Integrated information (Φ)</td>
            <td style="padding: 8px; border: 1px solid #555;">Global broadcast of information</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Architecture</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Recurrent, highly integrated</td>
            <td style="padding: 8px; border: 1px solid #555;">Central workspace + specialized modules</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Feedforward networks</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Φ = 0 (not conscious)</td>
            <td style="padding: 8px; border: 1px solid #555;">Can be conscious if broadcast</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Quantitative measure</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Yes (Φ)</td>
            <td style="padding: 8px; border: 1px solid #555;">No explicit measure</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Substrate independence</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Debated (see criticisms)</td>
            <td style="padding: 8px; border: 1px solid #555;">Assumed (functionalist)</td>
          </tr>
        </table>

        <h3 style="color: #aa88ff; margin-top: 20px;">IIT vs. Higher-Order Theories</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr style="background: rgba(170,136,255,0.2);">
            <th style="padding: 8px; border: 1px solid #555;">Aspect</th>
            <th style="padding: 8px; border: 1px solid #555;">IIT</th>
            <th style="padding: 8px; border: 1px solid #555;">HOT</th>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Consciousness is...</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Intrinsic (Φ > 0)</td>
            <td style="padding: 8px; border: 1px solid #555;">Higher-order representation</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>First-order states</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Can be conscious</td>
            <td style="padding: 8px; border: 1px solid #555;">Unconscious without HO representation</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Animals/infants</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Conscious if Φ > 0</td>
            <td style="padding: 8px; border: 1px solid #555;">Depends on HO capacity</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #555;"><strong>Emphasis</strong></td>
            <td style="padding: 8px; border: 1px solid #555;">Integration, irreducibility</td>
            <td style="padding: 8px; border: 1px solid #555;">Metacognition, self-awareness</td>
          </tr>
        </table>

        <p>
          IIT's strength is its mathematical precision and testable predictions. Its challenge
          is computational intractability and controversial predictions (e.g., that photodiodes
          arranged in a grid might have Φ > 0).
        </p>
      `
    },

    {
      id: 'criticisms',
      title: '7. Criticisms and Open Problems',
      content: `
        <p>
          Despite its mathematical rigor, IIT faces significant objections:
        </p>

        <h3 style="color: #aa88ff; margin-top: 20px;">The Unfolding Argument</h3>
        <p>
          IIT predicts that a system simulating a brain would have different Φ than the
          brain itself, because the implementation matters. Critics argue this violates
          computational substrate independence.
        </p>
        <div class="definition-block">
          <strong>Objection:</strong><br>
          If we "unfold" a recurrent network into an equivalent feedforward network (by
          unrolling time), IIT assigns it Φ = 0, even though it computes the same function.
          This seems to conflate consciousness with implementation details.
        </div>

        <h3 style="color: #aa88ff; margin-top: 20px;">The Exclusion Postulate</h3>
        <p>
          IIT's exclusion postulate states that only the maximal Φ-structure is conscious.
          This means that overlapping neural assemblies cannot both be conscious simultaneously.
          Critics question whether this aligns with phenomenology.
        </p>

        <h3 style="color: #aa88ff; margin-top: 20px;">Computational Intractability</h3>
        <p>
          If Φ cannot be computed for realistic brain-scale systems, can IIT be empirically
          tested? Approximations may not preserve the theory's key predictions.
        </p>

        <h3 style="color: #aa88ff; margin-top: 20px;">Panpsychism Implications</h3>
        <p>
          IIT implies that any system with Φ > 0 is conscious to some degree — including
          simple logic gates, thermostats, or grids of photodiodes. Critics call this
          "combinatorial explosion" of consciousness.
        </p>

        <h3 style="color: #aa88ff; margin-top: 20px;">Empirical Validation</h3>
        <p>
          Recent studies correlate neural complexity measures (e.g., PCI — Perturbational
          Complexity Index) with consciousness states. However, PCI is not identical to Φ,
          and direct Φ measurement in brains remains elusive.
        </p>

        <div class="theorem-block">
          <strong>Open Problem: IIT 4.0</strong><br>
          Tononi and colleagues are developing IIT 4.0, which reformulates the theory
          using "unfolded" cause-effect structures. This aims to address some criticisms
          while preserving core insights. The mathematical formalism is still under development.
        </div>

        <p>
          Despite controversies, IIT represents the most rigorous mathematical attempt
          to ground consciousness in physical systems. Whether it succeeds or fails,
          it pushes the field toward precision and testability.
        </p>
      `
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of IIT formalism and concepts.</p>
        <div class="exercise" data-id="d26-q1" data-type="multiple-choice">
          <div class="question">
            <strong>Question 1:</strong> Which IIT axiom corresponds to the idea that
            consciousness is irreducible to independent parts?
          </div>
          <div class="options">
            <label><input type="radio" name="d26-q1" value="a"> (a) Intrinsic Existence</label>
            <label><input type="radio" name="d26-q1" value="b"> (b) Composition</label>
            <label><input type="radio" name="d26-q1" value="c"> (c) Information</label>
            <label><input type="radio" name="d26-q1" value="d"> (d) Integration</label>
            <label><input type="radio" name="d26-q1" value="e"> (e) Exclusion</label>
          </div>
          <div class="feedback"></div>
        </div>

        <div class="exercise" data-id="d26-q2" data-type="multiple-choice">
          <div class="question">
            <strong>Question 2:</strong> A system has 3 binary elements. After computing
            cause-effect repertoires for mechanism M = {A, B} in state (1, 0), we find
            the MIP yields EMD = 0.15. What is φ for this mechanism?
          </div>
          <div class="options">
            <label><input type="radio" name="d26-q2" value="a"> (a) 0</label>
            <label><input type="radio" name="d26-q2" value="b"> (b) 0.15</label>
            <label><input type="radio" name="d26-q2" value="c"> (c) 0.30</label>
            <label><input type="radio" name="d26-q2" value="d"> (d) Cannot determine without purview</label>
            <label><input type="radio" name="d26-q2" value="e"> (e) Undefined (need both cause and effect)</label>
          </div>
          <div class="feedback"></div>
        </div>

        <div class="exercise" data-id="d26-q3" data-type="proof-step">
          <div class="question">
            <strong>Question 3:</strong> Consider a system S = {A, B} with conceptual structure:
            <pre style="background: rgba(170,136,255,0.1); padding: 8px; margin: 8px 0; font-size: 12px;">
C = { concept_A (φ=0.2), concept_B (φ=0.3), concept_AB (φ=0.5) }
            </pre>
            Arrange the steps to find the MIP and compute Φ:
          </div>
          <div class="proof-steps">
            <div class="step" draggable="true" data-step="1">Enumerate all unidirectional partitions of S</div>
            <div class="step" draggable="true" data-step="2">For each partition, recompute C<sup>part</sup></div>
            <div class="step" draggable="true" data-step="3">Calculate D(C, C<sup>part</sup>) for each partition using EMD</div>
            <div class="step" draggable="true" data-step="4">Identify the partition with minimum D — this is the MIP</div>
            <div class="step" draggable="true" data-step="5">Φ = D(C, C<sup>part</sup>) for the MIP</div>
          </div>
          <div class="drop-zone"></div>
          <div class="feedback"></div>
        </div>

        <div class="exercise" data-id="d26-q4" data-type="drag-drop">
          <div class="question">
            <strong>Question 4:</strong> Match each IIT concept to its definition.
          </div>
          <div class="matching">
            <div class="match-items">
              <div class="item" draggable="true" data-id="item1">TPM</div>
              <div class="item" draggable="true" data-id="item2">Cause repertoire</div>
              <div class="item" draggable="true" data-id="item3">Small phi (φ)</div>
              <div class="item" draggable="true" data-id="item4">Big Phi (Φ)</div>
              <div class="item" draggable="true" data-id="item5">MIP</div>
            </div>
            <div class="match-targets">
              <div class="target" data-answer="item1">
                <span class="label">A:</span> Transition probability matrix
              </div>
              <div class="target" data-answer="item2">
                <span class="label">B:</span> P(Z<sub>t-1</sub> | M<sub>t</sub> = m)
              </div>
              <div class="target" data-answer="item3">
                <span class="label">C:</span> Integrated information of a mechanism
              </div>
              <div class="target" data-answer="item4">
                <span class="label">D:</span> Integrated information of the whole system
              </div>
              <div class="target" data-answer="item5">
                <span class="label">E:</span> Minimum information partition
              </div>
            </div>
          </div>
          <div class="feedback"></div>
        </div>

        <div class="exercise" data-id="d26-q5" data-type="multiple-choice">
          <div class="question">
            <strong>Question 5:</strong> Why is computing Φ for a system with <em>n</em>
            elements NP-hard?
          </div>
          <div class="options">
            <label><input type="radio" name="d26-q5" value="a"> (a) There are 2<sup><em>n</em></sup> possible states</label>
            <label><input type="radio" name="d26-q5" value="b"> (b) TPM has size 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup></label>
            <label><input type="radio" name="d26-q5" value="c"> (c) Number of partitions grows exponentially with <em>n</em></label>
            <label><input type="radio" name="d26-q5" value="d"> (d) EMD calculation is NP-hard</label>
            <label><input type="radio" name="d26-q5" value="e"> (e) Cause-effect repertoires require quantum computation</label>
          </div>
          <div class="feedback"></div>
        </div>
      `
    },

    {
      id: 'bridge',
      title: 'Bridge',
      content: `
        <p>
          IIT offers a tantalizing promise: a mathematical theory of consciousness that
          assigns precise quantities and qualities to experience. Φ measures how much
          a system is <em>more than the sum of its parts</em> — the essence of integration.
        </p>
        <p>
          Yet this promise comes with a curse: computing Φ is itself limited by computational
          complexity. For brain-scale systems, exact Φ is unknowable. This suggests a deep
          connection between consciousness and computational irreducibility — a theme we'll
          explore in Chapter D27, where we ask: <em>Is consciousness itself a computational
          impossibility to fully capture?</em>
        </p>
        <p>
          If IIT is correct, then understanding consciousness requires not just measuring
          brain activity, but reconstructing the entire causal architecture of integrated
          information — a task that may be as hard as consciousness itself.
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
    initPhiCanvas()
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch {}
    }
    cleanupFns = []
  }
}

// ========== Interactive Phi Calculator ==========

function initPhiCanvas() {
  const canvas = document.getElementById('phi-canvas')
  if (!canvas) return

  const container = canvas.parentElement
  const { ctx, cleanup } = createCanvas(container, { height: 420 })
  canvas._cleanup = cleanup

  // Network state
  const nodes = [
    { id: 'A', x: 150, y: 210, state: 0, radius: 30 },
    { id: 'B', x: 300, y: 140, state: 1, radius: 30 },
    { id: 'C', x: 450, y: 210, state: 0, radius: 30 },
    { id: 'D', x: 300, y: 280, state: 1, radius: 30 }
  ]

  // Connections: [from, to]
  const connections = [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'D'],
    ['D', 'A'],
    ['A', 'C']
  ]

  let hoveredNode = null
  let selectedNode = null

  function drawScene() {
    clearCanvas(ctx, chapter.theme.bg)

    // Draw connections
    ctx.strokeStyle = withAlpha('#aa88ff', 0.4)
    ctx.lineWidth = 2
    for (const [fromId, toId] of connections) {
      const from = nodes.find(n => n.id === fromId)
      const to = nodes.find(n => n.id === toId)
      if (!from || !to) continue

      const angle = Math.atan2(to.y - from.y, to.x - from.x)
      const startX = from.x + Math.cos(angle) * from.radius
      const startY = from.y + Math.sin(angle) * from.radius
      const endX = to.x - Math.cos(angle) * to.radius
      const endY = to.y - Math.sin(angle) * to.radius

      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(endX, endY)
      ctx.stroke()

      // Arrow
      const arrowLen = 10
      ctx.beginPath()
      ctx.moveTo(endX, endY)
      ctx.lineTo(
        endX - arrowLen * Math.cos(angle - Math.PI / 6),
        endY - arrowLen * Math.sin(angle - Math.PI / 6)
      )
      ctx.moveTo(endX, endY)
      ctx.lineTo(
        endX - arrowLen * Math.cos(angle + Math.PI / 6),
        endY - arrowLen * Math.sin(angle + Math.PI / 6)
      )
      ctx.stroke()
    }

    // Draw nodes
    for (const node of nodes) {
      const isHovered = hoveredNode === node
      const isSelected = selectedNode === node

      // Node color based on state and integration
      const color = node.state === 1 ? '#88ff88' : '#6666aa'

      if (isHovered || isSelected) {
        drawGlow(ctx, node.x, node.y, node.radius + 10, chapter.theme.accent, 0.3)
      }

      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = isSelected ? '#ffaa00' : '#aa88ff'
      ctx.lineWidth = isSelected ? 3 : 2
      ctx.stroke()

      // Label
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 16px "Courier New", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.id, node.x, node.y - 8)

      // State
      ctx.font = '12px "Courier New", monospace'
      ctx.fillText(node.state.toString(), node.x, node.y + 8)
    }

    // Instructions
    ctx.fillStyle = withAlpha('#fff', 0.6)
    ctx.font = '13px system-ui'
    ctx.textAlign = 'left'
    ctx.fillText('Click node to toggle state (0/1)', 10, 20)
  }

  function computePhi() {
    // Simplified φ calculation (not full IIT algorithm)
    // Just checks for recurrent connections and integration

    const state = nodes.map(n => n.state).join('')
    let phiValue = 0

    // Count recurrent connections
    let recurrentCount = 0
    for (const [fromId, toId] of connections) {
      const hasReverse = connections.some(([f, t]) => f === toId && t === fromId)
      if (hasReverse) recurrentCount++
    }

    // Simple heuristic: Φ increases with recurrent connections and active nodes
    const activeNodes = nodes.filter(n => n.state === 1).length
    phiValue = (recurrentCount * 0.1) + (activeNodes * connections.length * 0.02)

    // Cap at 1.0
    phiValue = Math.min(phiValue, 1.0)

    return phiValue.toFixed(3)
  }

  function updateOutput() {
    const phi = computePhi()
    const state = nodes.map(n => `${n.id}=${n.state}`).join(', ')
    const numConnections = connections.length

    const output = document.getElementById('phi-output')
    if (output) {
      output.innerHTML = `
<strong>System State:</strong> { ${state} }
<strong>Connections:</strong> ${numConnections}
<strong>Φ (approximation):</strong> ${phi}

<em style="color: #88ff88;">Note: This is a simplified calculation. True Φ requires computing
all cause-effect repertoires, mechanisms, and the MIP — exponentially complex.</em>
      `.trim()
    }
  }

  function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top

    hoveredNode = null
    for (const node of nodes) {
      if (dist(mx, my, node.x, node.y) < node.radius) {
        hoveredNode = node
        break
      }
    }

    canvas.style.cursor = hoveredNode ? 'pointer' : 'default'
    drawScene()
  }

  function handleClick(e) {
    if (!hoveredNode) return

    // Toggle state
    hoveredNode.state = 1 - hoveredNode.state
    selectedNode = hoveredNode

    drawScene()
    updateOutput()
  }

  canvas.addEventListener('mousemove', handleMouseMove)
  canvas.addEventListener('click', handleClick)

  drawScene()
  updateOutput()

  cleanupFns.push(() => {
    canvas.removeEventListener('mousemove', handleMouseMove)
    canvas.removeEventListener('click', handleClick)
  })
}

// ========== Exercise Validation ==========

chapter.checkAnswer = function(qId, answer) {
  const solutions = {
    'd26-q1': { correct: 'd', explanation: 'Integration (Axiom 4) states that consciousness is unified and irreducible to independent components.' },
    'd26-q2': { correct: 'e', explanation: 'φ for a mechanism is min(φ_cause, φ_effect). We need both cause and effect EMD values, not just one.' },
    'd26-q3': { correct: ['1', '2', '3', '4', '5'], explanation: 'Steps: (1) enumerate partitions, (2) recompute C^part for each, (3) calculate D(C, C^part), (4) find minimum, (5) that minimum is Φ.' },
    'd26-q4': {
      correct: { A: 'item1', B: 'item2', C: 'item3', D: 'item4', E: 'item5' },
      explanation: 'TPM defines transitions, cause repertoire is backward probability, φ is mechanism integration, Φ is system integration, MIP is minimum partition.'
    },
    'd26-q5': { correct: 'c', explanation: 'The number of possible partitions grows exponentially with n, making exhaustive search for the MIP computationally intractable.' }
  }

  const sol = solutions[qId]
  if (!sol) return { correct: false, explanation: 'Unknown question.' }

  if (qId === 'd26-q3') {
    // Proof-step ordering
    const correct = JSON.stringify(answer) === JSON.stringify(sol.correct)
    return { correct, explanation: sol.explanation }
  } else if (qId === 'd26-q4') {
    // Drag-drop matching
    const correct = Object.keys(sol.correct).every(key => answer[key] === sol.correct[key])
    return { correct, explanation: sol.explanation }
  } else {
    // Multiple choice
    const correct = answer === sol.correct
    return { correct, explanation: sol.explanation }
  }
}

export default chapter
