import { createCanvas, clearCanvas, drawGlow, drawArrow, drawCommutativeDiagram, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd12',
  title: 'The Monad',
  subtitle: 'Monads (Rigorous)',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d12.png',
  sections: [
    {
      id: 'd12-intro',
      title: 'Introduction to Monads',
      content: `
        <p>A <strong>monad</strong> is one of category theory's most profound structures, unifying concepts across mathematics and computation. In its essence, a monad captures the idea of <em>sequential composition with context</em>.</p>

        <div class="definition-block">
          <strong>Definition (Monad):</strong> A <strong>monad</strong> on a category \\(\\mathcal{C}\\) is a triple \\((T, \\eta, \\mu)\\) where:
          <ul>
            <li>\\(T: \\mathcal{C} \\to \\mathcal{C}\\) is an endofunctor</li>
            <li>\\(\\eta: \\text{Id}_{\\mathcal{C}} \\Rightarrow T\\) is a natural transformation (the <em>unit</em>)</li>
            <li>\\(\\mu: T^2 \\Rightarrow T\\) is a natural transformation (the <em>multiplication</em>)</li>
          </ul>
          satisfying the following axioms:
        </div>

        <p>The monad axioms express <strong>associativity</strong> and <strong>unit laws</strong>:</p>

        <div class="theorem-block">
          <strong>Monad Laws:</strong>
          <ol>
            <li><strong>Associativity:</strong> \\(\\mu_X \\circ T\\mu_X = \\mu_X \\circ \\mu_{TX}\\) for all objects \\(X\\)</li>
            <li><strong>Left unit:</strong> \\(\\mu_X \\circ T\\eta_X = \\text{id}_{TX}\\)</li>
            <li><strong>Right unit:</strong> \\(\\mu_X \\circ \\eta_{TX} = \\text{id}_{TX}\\)</li>
          </ol>
        </div>

        <p>These laws are best understood through commutative diagrams. The associativity law says that when we have three nested layers \\(TTT X\\), it doesn't matter whether we flatten the inner two first or the outer two first:</p>

        <p style="text-align: center;">\\[
          \\begin{array}{ccc}
          T^3 X & \\xrightarrow{T\\mu_X} & T^2 X \\\\
          \\downarrow{\\mu_{TX}} && \\downarrow{\\mu_X} \\\\
          T^2 X & \\xrightarrow{\\mu_X} & TX
          \\end{array}
        \\]</p>

        <p>The unit laws say that \\(\\eta\\) acts as an identity element for the multiplication \\(\\mu\\):</p>

        <p style="text-align: center;">\\[
          \\begin{array}{ccc}
          TX & \\xrightarrow{\\eta_{TX}} & T^2 X & \\xleftarrow{T\\eta_X} & TX \\\\
          & \\searrow{\\text{id}} & \\downarrow{\\mu_X} & \\swarrow{\\text{id}} & \\\\
          && TX &&
          \\end{array}
        \\]</p>

        <p class="bridge-text">Monads encode the algebra of sequential composition. Each layer represents a computational stage; multiplication \\(\\mu\\) flattens nested computations into a single flow.</p>
      `
    },

    {
      id: 'd12-examples',
      title: 'Fundamental Examples',
      content: `
        <p>Understanding monads requires examining concrete instances across mathematics and computation.</p>

        <div class="definition-block">
          <strong>Example 1 (List Monad in Set):</strong> Let \\(T(X)\\) be the set of finite lists of elements from \\(X\\).
          <ul>
            <li>\\(\\eta_X: X \\to T(X)\\) sends \\(x \\mapsto [x]\\) (singleton list)</li>
            <li>\\(\\mu_X: T(T(X)) \\to T(X)\\) flattens a list of lists: \\([[a,b],[c],[d,e]] \\mapsto [a,b,c,d,e]\\)</li>
          </ul>
          The monad laws correspond to the fact that flattening is associative and singleton lists act as units.
        </div>

        <div class="definition-block">
          <strong>Example 2 (Maybe Monad):</strong> Define \\(T(X) = X + 1\\) (disjoint union with a single point, representing "nothing").
          <ul>
            <li>\\(\\eta_X: X \\to X + 1\\) is the inclusion (\\(x \\mapsto \\text{Just}(x)\\))</li>
            <li>\\(\\mu_X: (X + 1) + 1 \\to X + 1\\) identifies the two "nothing" points</li>
          </ul>
          This models partial computations that may fail.
        </div>

        <div class="definition-block">
          <strong>Example 3 (State Monad):</strong> Fix a set \\(S\\) (the "state"). Define \\(T(X) = (S \\to X \\times S)\\) (functions taking state to value-state pairs).
          <ul>
            <li>\\(\\eta_X(x) = \\lambda s. (x, s)\\) returns the value without changing state</li>
            <li>\\(\\mu_X: T(T(X)) \\to T(X)\\) threads the state through nested computations</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Example 4 (Powerset Monad):</strong> \\(T(X) = \\mathcal{P}(X)\\), the powerset.
          <ul>
            <li>\\(\\eta_X(x) = \\{x\\}\\) (singleton set)</li>
            <li>\\(\\mu_X: \\mathcal{P}(\\mathcal{P}(X)) \\to \\mathcal{P}(X)\\) takes union: \\(\\mu_X(\\mathcal{A}) = \\bigcup \\mathcal{A}\\)</li>
          </ul>
        </div>

        <p>Each example reveals a different facet of the monad concept: lists model non-determinism, Maybe models partiality, State models stateful computation, and powerset models full non-determinism.</p>

        <p class="bridge-text">Monads are the algebraic shadows of adjunctions, the calculus of computational effects, and the structure of consciousness itself—each moment a unit, each sequence a multiplication.</p>
      `
    },

    {
      id: 'd12-adjunctions',
      title: 'Monads from Adjunctions',
      content: `
        <p>Every adjunction gives rise to a monad, revealing a deep connection between these structures.</p>

        <div class="theorem-block">
          <strong>Theorem (Monad from Adjunction):</strong> Let \\(F: \\mathcal{C} \\rightleftharpoons \\mathcal{D}: G\\) be an adjunction with unit \\(\\eta: \\text{Id}_\\mathcal{C} \\Rightarrow GF\\) and counit \\(\\varepsilon: FG \\Rightarrow \\text{Id}_\\mathcal{D}\\). Then \\((GF, \\eta, G\\varepsilon F)\\) is a monad on \\(\\mathcal{C}\\).
        </div>

        <div class="proof-block">
          <strong>Proof:</strong> We must verify the monad laws.
          <ul>
            <li>Define \\(T = GF\\), and \\(\\mu = G\\varepsilon F: GFGF \\Rightarrow GF\\).</li>
            <li><strong>Associativity:</strong> Consider the diagram
              \\[\\begin{array}{ccc}
              GFGFGF & \\xrightarrow{GF G\\varepsilon F} & GFGF \\\\
              \\downarrow{G\\varepsilon FGF} && \\downarrow{G\\varepsilon F} \\\\
              GFGF & \\xrightarrow{G\\varepsilon F} & GF
              \\end{array}\\]
              This commutes by the naturality of \\(\\varepsilon\\).
            </li>
            <li><strong>Unit laws:</strong> The triangle identities of the adjunction \\((\\varepsilon F \\circ F\\eta = \\text{id}_F\\) and \\(G\\varepsilon \\circ \\eta G = \\text{id}_G)\\) directly imply the monad unit laws. ∎
            </li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Example (Free-Forgetful Adjunction):</strong> The free group functor \\(F: \\mathbf{Set} \\to \\mathbf{Grp}\\) is left adjoint to the forgetful functor \\(G: \\mathbf{Grp} \\to \\mathbf{Set}\\). The resulting monad \\(GF\\) sends a set \\(X\\) to the underlying set of the free group on \\(X\\)—words in \\(X \\cup X^{-1}\\) modulo group laws.
        </div>

        <p>This construction is incredibly general. Many important monads arise from adjunctions:</p>
        <ul>
          <li>The <strong>list monad</strong> from the free monoid / forgetful adjunction</li>
          <li>The <strong>distribution monad</strong> from probability theory</li>
          <li>The <strong>continuation monad</strong> from the double-dual adjunction</li>
        </ul>

        <p>However, not every monad arises from a unique adjunction. A given monad may arise from multiple adjunctions, leading to the question: which adjunction is "canonical"? This motivates the Eilenberg-Moore and Kleisli categories.</p>

        <p class="bridge-text">Adjunctions generate monads as night generates dreams—structures emerging from the interplay of construction and forgetting.</p>
      `
    },

    {
      id: 'd12-eilenberg-moore',
      title: 'The Eilenberg-Moore Category',
      content: `
        <p>Given a monad, we can construct a category of "algebras" for that monad, called the Eilenberg-Moore category.</p>

        <div class="definition-block">
          <strong>Definition (T-Algebra):</strong> Let \\((T, \\eta, \\mu)\\) be a monad on \\(\\mathcal{C}\\). A <strong>\\(T\\)-algebra</strong> is a pair \\((X, h)\\) where \\(X\\) is an object of \\(\\mathcal{C}\\) and \\(h: TX \\to X\\) is a morphism satisfying:
          <ul>
            <li><strong>Associativity:</strong> \\(h \\circ \\mu_X = h \\circ Th\\)</li>
            <li><strong>Unit:</strong> \\(h \\circ \\eta_X = \\text{id}_X\\)</li>
          </ul>
          A morphism of \\(T\\)-algebras \\(f: (X, h) \\to (Y, k)\\) is a morphism \\(f: X \\to Y\\) in \\(\\mathcal{C}\\) such that \\(f \\circ h = k \\circ Tf\\).
        </div>

        <p>The \\(T\\)-algebras and their morphisms form a category, denoted \\(\\mathcal{C}^T\\) or \\(\\text{Alg}(T)\\), called the <strong>Eilenberg-Moore category</strong>.</p>

        <div class="theorem-block">
          <strong>Theorem:</strong> There exists a forgetful functor \\(U^T: \\mathcal{C}^T \\to \\mathcal{C}\\) sending \\((X, h) \\mapsto X\\), and a free functor \\(F^T: \\mathcal{C} \\to \\mathcal{C}^T\\) sending \\(X \\mapsto (TX, \\mu_X)\\). These form an adjunction \\(F^T \\dashv U^T\\), and the induced monad is exactly \\(T\\).
        </div>

        <div class="proof-block">
          <strong>Sketch:</strong>
          <ul>
            <li>\\(F^T(X) = (TX, \\mu_X)\\) is a \\(T\\)-algebra by the monad laws.</li>
            <li>The adjunction unit is \\(\\eta\\), and the counit \\(\\varepsilon_{(X,h)} = h\\).</li>
            <li>The induced monad \\(U^T F^T\\) sends \\(X \\mapsto TX\\), recovering \\(T\\). ∎</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Example (Monoid Algebras):</strong> For the list monad \\(T\\) on \\(\\mathbf{Set}\\), a \\(T\\)-algebra \\((X, h)\\) consists of a set \\(X\\) and a function \\(h: T(X) \\to X\\) that "evaluates" lists. The axioms say:
          <ul>
            <li>Flattening then evaluating = evaluating each list then evaluating: this makes \\(h\\) associative</li>
            <li>Evaluating a singleton \\([x]\\) gives \\(x\\): this is the unit law</li>
          </ul>
          A \\(T\\)-algebra is precisely a <strong>monoid</strong>! Thus \\(\\mathbf{Set}^T \\cong \\mathbf{Mon}\\).
        </div>

        <p>The Eilenberg-Moore category is the "universal" or "most general" way to resolve a monad back into an adjunction. It contains all the information about the monad's algebraic structure.</p>

        <p class="bridge-text">Algebras crystallize the monad's essence—the ways to collapse iterated structure into unity.</p>
      `
    },

    {
      id: 'd12-kleisli',
      title: 'The Kleisli Category',
      content: `
        <p>While the Eilenberg-Moore category gives the "largest" adjunction inducing a monad, the Kleisli category gives the "smallest."</p>

        <div class="definition-block">
          <strong>Definition (Kleisli Category):</strong> Let \\((T, \\eta, \\mu)\\) be a monad on \\(\\mathcal{C}\\). The <strong>Kleisli category</strong> \\(\\mathcal{C}_T\\) has:
          <ul>
            <li>Objects: same as \\(\\mathcal{C}\\)</li>
            <li>Morphisms: \\(\\mathcal{C}_T(X, Y) = \\mathcal{C}(X, TY)\\)</li>
            <li>Identity: \\(\\text{id}_X = \\eta_X: X \\to TX\\)</li>
            <li>Composition: given \\(f: X \\to TY\\) and \\(g: Y \\to TZ\\), define
              \\[g \\circ_T f = \\mu_Z \\circ Tg \\circ f: X \\to TZ\\]
            </li>
          </ul>
        </div>

        <p>This is often written \\(g \\star f\\) (Kleisli composition). The monad laws ensure this is a valid category.</p>

        <div class="theorem-block">
          <strong>Theorem:</strong> There is a free functor \\(F_T: \\mathcal{C} \\to \\mathcal{C}_T\\) (identity on objects, \\(f \\mapsto \\eta \\circ f\\)) and a forgetful functor \\(G_T: \\mathcal{C}_T \\to \\mathcal{C}\\) (identity on objects, \\((f: X \\to TY) \\mapsto (\\mu_Y \\circ Tf: TX \\to TY)\\)). These form an adjunction \\(F_T \\dashv G_T\\) inducing \\(T\\).
        </div>

        <div class="definition-block">
          <strong>Connection to Haskell:</strong> In Haskell, a monad is given by:
          <ul>
            <li><code>return :: a -> m a</code> (the unit \\(\\eta\\))</li>
            <li><code>(>>=) :: m a -> (a -> m b) -> m b</code> (Kleisli extension)</li>
          </ul>
          The bind operator <code>>>=</code> implements Kleisli composition: <code>mx >>= f</code> applies \\(f\\) to the "contents" of <code>mx</code>.
        </div>

        <p>The Kleisli category perspective reveals monads as a calculus for composing "effectful" functions—functions that return values wrapped in a context \\(T\\).</p>

        <div class="visualization-container">
          <h4>Interactive: Kleisli Composition</h4>
          <p>Build a chain of Kleisli arrows. Click to add morphisms and see how unit and multiplication work.</p>
          <div id="kleisli-viz"></div>
        </div>

        <p class="bridge-text">Kleisli arrows thread effects through time—each function a seed, each composition a harvest.</p>
      `
    },

    {
      id: 'd12-monadicity',
      title: 'Beck\'s Monadicity Theorem',
      content: `
        <p>A fundamental question: given a functor \\(U: \\mathcal{D} \\to \\mathcal{C}\\), when does \\(\\mathcal{D}\\) arise as the category of algebras for some monad on \\(\\mathcal{C}\\)? Beck's monadicity theorem provides a complete answer.</p>

        <div class="definition-block">
          <strong>Definition (Reflexive Coequalizer):</strong> A <strong>reflexive pair</strong> is a pair of parallel arrows \\(f, g: A \\rightrightarrows B\\) with a common right inverse \\(s: B \\to A\\) (i.e., \\(fs = gs = \\text{id}_B\\)). A functor \\(U\\) <strong>creates reflexive coequalizers</strong> if whenever \\(U(f), U(g)\\) has a coequalizer in \\(\\mathcal{C}\\), there exists a unique coequalizer in \\(\\mathcal{D}\\) that \\(U\\) maps to it.
        </div>

        <div class="theorem-block">
          <strong>Beck's Monadicity Theorem (Crude Version):</strong> Let \\(U: \\mathcal{D} \\to \\mathcal{C}\\) have a left adjoint \\(F\\). Then \\(U\\) is monadic (i.e., \\(\\mathcal{D} \\simeq \\mathcal{C}^T\\) for \\(T = UF\\)) if and only if:
          <ul>
            <li>\\(U\\) reflects isomorphisms, and</li>
            <li>\\(\\mathcal{D}\\) has coequalizers of \\(U\\)-split pairs, and \\(U\\) preserves them</li>
          </ul>
        </div>

        <p>A pair \\(f, g: A \\rightrightarrows B\\) is <strong>\\(U\\)-split</strong> if \\(U(f), U(g)\\) is a reflexive pair.</p>

        <div class="theorem-block">
          <strong>Beck's Monadicity Theorem (Precise Version):</strong> \\(U\\) is monadic if and only if:
          <ol>
            <li>\\(U\\) has a left adjoint</li>
            <li>\\(U\\) reflects isomorphisms</li>
            <li>\\(\\mathcal{D}\\) has coequalizers of \\(U\\)-split pairs, and \\(U\\) preserves them</li>
          </ol>
        </div>

        <p>This theorem is a cornerstone of categorical algebra. It tells us precisely when a category can be understood as a category of algebras.</p>

        <div class="definition-block">
          <strong>Example:</strong> The forgetful functor \\(U: \\mathbf{Grp} \\to \\mathbf{Set}\\) is monadic. This means every group arises as an algebra for the free group monad, and every group homomorphism is an algebra morphism. Beck's theorem verifies this by checking:
          <ul>
            <li>\\(U\\) has a left adjoint (free group functor)</li>
            <li>\\(U\\) reflects isos (if \\(U(f)\\) is bijective, \\(f\\) is an isomorphism)</li>
            <li>\\(\\mathbf{Grp}\\) has coequalizers of \\(U\\)-split pairs (these are quotient groups)</li>
          </ul>
        </div>

        <p>Beck's theorem unifies vast swaths of algebra: rings, modules, algebras over operads—all are monadic over sets (or over appropriate base categories).</p>

        <p class="bridge-text">Monadicity is the recognition that structure emerges from process—that categories of algebras are shadows cast by free constructions.</p>
      `
    },

    {
      id: 'd12-free-monads',
      title: 'Free Monads',
      content: `
        <p>Given an endofunctor \\(F\\) on \\(\\mathcal{C}\\), can we construct a monad "freely generated" by \\(F\\)? This is the idea of the free monad.</p>

        <div class="definition-block">
          <strong>Definition (Free Monad):</strong> Let \\(F: \\mathcal{C} \\to \\mathcal{C}\\) be an endofunctor. The <strong>free monad on \\(F\\)</strong>, if it exists, is a monad \\((T, \\eta, \\mu)\\) together with a natural transformation \\(\\alpha: F \\Rightarrow T\\) satisfying the following universal property:
          <p style="margin-top: 0.5em;">For any monad \\((S, \\eta_S, \\mu_S)\\) and natural transformation \\(\\beta: F \\Rightarrow S\\), there exists a unique monad morphism \\(\\theta: T \\Rightarrow S\\) such that \\(\\theta \\circ \\alpha = \\beta\\).</p>
        </div>

        <p>Informally, \\(T\\) is the "smallest" monad containing \\(F\\).</p>

        <div class="theorem-block">
          <strong>Construction:</strong> When \\(\\mathcal{C}\\) has sufficient colimits, the free monad on \\(F\\) can be constructed as:
          \\[T(X) = X + F(X) + F(F(X)) + F(F(F(X))) + \\cdots\\]
          The coproduct of all iterations of \\(F\\). The unit \\(\\eta_X: X \\to T(X)\\) is the inclusion into the first summand. The multiplication \\(\\mu_X: T(T(X)) \\to T(X)\\) "flattens" the nested structure.
        </div>

        <div class="definition-block">
          <strong>Example (Free Monad on Signature):</strong> Let \\(\\mathcal{C} = \\mathbf{Set}\\), and let \\(F(X)\\) be a set of "operations" applied to \\(X\\). For instance, for the signature of a binary operation, \\(F(X) = X \\times X\\). Then:
          \\[T(X) = X + (X \\times X) + ((X \\times X) \\times (X \\times X)) + \\cdots\\]
          This is the set of "abstract syntax trees" for expressions built from \\(X\\) using the binary operation.
        </div>

        <p>Free monads are ubiquitous in computer science. In Haskell, the free monad on a functor <code>f</code> is:</p>
        <pre><code>data Free f a = Pure a | Free (f (Free f a))</code></pre>

        <p>This represents computations as trees where leaves are pure values and branches are effects described by <code>f</code>.</p>

        <div class="theorem-block">
          <strong>Universal Property:</strong> The free monad construction is left adjoint to the forgetful functor from monads to endofunctors. This means:
          \\[\\text{Monad}(T, S) \\cong \\text{Nat}(F, U(S))\\]
          where \\(U\\) forgets the monad structure of \\(S\\).
        </div>

        <p>Free monads provide a systematic way to build monads from descriptions of effects. They are the "syntax" to which interpretations (monad morphisms) assign "semantics."</p>

        <p class="bridge-text">Free monads are the pure syntax of computation, uninterpreted trees awaiting meaning—the Platonic forms of effectful process.</p>
      `
    },

    {
      id: 'd12-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of monad theory.</p>

        <div class="exercise-block" data-id="d12-q1">
          <strong>Exercise 1:</strong> Which of the following equations expresses the associativity law for a monad \\((T, \\eta, \\mu)\\)?
          <div class="exercise-options">
            <label><input type="radio" name="d12-q1" value="a"> \\(\\mu \\circ T\\mu = \\mu \\circ \\mu T\\)</label>
            <label><input type="radio" name="d12-q1" value="b"> \\(\\mu \\circ \\eta T = \\text{id}_T\\)</label>
            <label><input type="radio" name="d12-q1" value="c"> \\(\\mu \\circ T\\eta = \\text{id}_T\\)</label>
            <label><input type="radio" name="d12-q1" value="d"> \\(T\\mu \\circ \\eta = \\mu \\circ \\eta T\\)</label>
          </div>
          <button onclick="window.checkExercise('d12-q1', 'a')">Check Answer</button>
          <div class="feedback" id="d12-q1-feedback"></div>
        </div>

        <div class="exercise-block" data-id="d12-q2">
          <strong>Exercise 2:</strong> Consider the adjunction \\(F: \\mathbf{Set} \\rightleftharpoons \\mathbf{Vect}_k: U\\) where \\(F\\) is the free vector space functor and \\(U\\) forgets vector space structure. The monad \\(T = UF\\) sends a set \\(X\\) to:
          <div class="exercise-options">
            <label><input type="radio" name="d12-q2" value="a"> The set \\(X\\) itself</label>
            <label><input type="radio" name="d12-q2" value="b"> The set of all finite formal linear combinations of elements of \\(X\\) with coefficients in \\(k\\)</label>
            <label><input type="radio" name="d12-q2" value="c"> The set of all functions \\(X \\to k\\)</label>
            <label><input type="radio" name="d12-q2" value="d"> The powerset \\(\\mathcal{P}(X)\\)</label>
          </div>
          <button onclick="window.checkExercise('d12-q2', 'b')">Check Answer</button>
          <div class="feedback" id="d12-q2-feedback"></div>
        </div>

        <div class="exercise-block" data-id="d12-q3">
          <strong>Exercise 3:</strong> Prove that Kleisli composition is associative. That is, show that for morphisms \\(f: X \\to TY\\), \\(g: Y \\to TZ\\), \\(h: Z \\to TW\\), we have \\((h \\star g) \\star f = h \\star (g \\star f)\\).
          <div class="proof-steps">
            <p><strong>Hint:</strong> Expand both sides using the definition \\(g \\star f = \\mu \\circ Tg \\circ f\\) and apply the associativity law of the monad.</p>
            <textarea id="d12-q3-proof" rows="6" placeholder="Enter your proof here..."></textarea>
          </div>
          <button onclick="window.checkProof('d12-q3')">Submit Proof</button>
          <div class="feedback" id="d12-q3-feedback"></div>
        </div>

        <div class="exercise-block" data-id="d12-q4">
          <strong>Exercise 4:</strong> Match each monad concept to its description.
          <div class="drag-drop-exercise" id="d12-q4-container">
            <div class="drag-source">
              <div class="draggable" data-id="unit">Unit \\(\\eta\\)</div>
              <div class="draggable" data-id="multiplication">Multiplication \\(\\mu\\)</div>
              <div class="draggable" data-id="kleisli">Kleisli morphism</div>
              <div class="draggable" data-id="algebra">\\(T\\)-algebra</div>
            </div>
            <div class="drop-targets">
              <div class="drop-target" data-answer="unit">Embeds values into the monad</div>
              <div class="drop-target" data-answer="multiplication">Flattens nested monad layers</div>
              <div class="drop-target" data-answer="kleisli">Morphism \\(X \\to TY\\) in the base category</div>
              <div class="drop-target" data-answer="algebra">Pair \\((X, h)\\) where \\(h: TX \\to X\\)</div>
            </div>
          </div>
          <button onclick="window.checkDragDrop('d12-q4')">Check Answer</button>
          <div class="feedback" id="d12-q4-feedback"></div>
        </div>

        <div class="exercise-block" data-id="d12-q5">
          <strong>Exercise 5:</strong> The universal property of the free monad on an endofunctor \\(F\\) states that:
          <div class="exercise-options">
            <label><input type="radio" name="d12-q5" value="a"> Every natural transformation \\(F \\Rightarrow S\\) extends uniquely to a monad morphism \\(T \\Rightarrow S\\)</label>
            <label><input type="radio" name="d12-q5" value="b"> \\(T\\) is the terminal object in the category of monads</label>
            <label><input type="radio" name="d12-q5" value="c"> \\(T\\) is the initial algebra for \\(F\\)</label>
            <label><input type="radio" name="d12-q5" value="d"> \\(T\\) has no proper quotient monads</label>
          </div>
          <button onclick="window.checkExercise('d12-q5', 'a')">Check Answer</button>
          <div class="feedback" id="d12-q5-feedback"></div>
        </div>
      `
    },

    {
      id: 'd12-conclusion',
      title: 'Conclusion',
      content: `
        <p>Monads unify seemingly disparate phenomena: algebraic structures, computational effects, adjunctions, and more. They are the categorical realization of the principle that <em>structure arises from interaction</em>.</p>

        <p>We have seen:</p>
        <ul>
          <li>The <strong>definition</strong> of a monad as \\((T, \\eta, \\mu)\\) satisfying associativity and unit laws</li>
          <li>How every <strong>adjunction</strong> induces a monad</li>
          <li>The <strong>Eilenberg-Moore category</strong> of algebras, providing the universal resolution of a monad</li>
          <li>The <strong>Kleisli category</strong>, giving the minimal resolution and connecting to effectful programming</li>
          <li><strong>Beck's monadicity theorem</strong>, characterizing when a functor is monadic</li>
          <li><strong>Free monads</strong>, the syntax of effectful computation</li>
        </ul>

        <p>Monads are bridges between algebra and computation, between syntax and semantics, between freedom and structure.</p>

        <p class="bridge-text">In the architecture of thought, monads are the beams: they bear the weight of composition, the flow of time, the nesting of context. Consciousness itself is monadic—each moment a unit, each memory a multiplication, each intention a Kleisli arrow pointing toward futures yet unformed. We live inside a monad, composing ourselves instant by instant, flattening nested dreams into waking life.</p>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Kleisli composition visualization
    const kleisliContainer = main.querySelector('#kleisli-viz')
    if (kleisliContainer && !kleisliContainer.querySelector('canvas')) {
      initKleisliViz(kleisliContainer)
    }

    // MathJax typeset
    if (window.MathJax) {
      window.MathJax.typesetPromise([main]).catch(err => console.error('MathJax error:', err))
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

// ========================================
// Kleisli Composition Visualization
// ========================================
function initKleisliViz(container) {
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })
  cleanupFns.push(cleanup)

  const w = canvas.width
  const h = canvas.height

  // State: chain of objects X, Y, Z, W, ...
  let objects = ['X', 'Y', 'Z']
  let arrows = [] // each arrow: { from, to, label }
  let hoverIndex = -1
  let selected = null

  const objRadius = 30
  const spacing = 160

  function getObjPos(i) {
    const total = objects.length
    const startX = (w - (total - 1) * spacing) / 2
    return { x: startX + i * spacing, y: h / 2 }
  }

  function draw() {
    clearCanvas(ctx, '#050510')

    // Draw arrows first
    for (let i = 0; i < arrows.length; i++) {
      const arr = arrows[i]
      const from = getObjPos(arr.from)
      const to = getObjPos(arr.to)
      const color = (i === hoverIndex) ? '#00ff88' : '#0088ff'
      drawArrow(ctx, from.x + objRadius, from.y, to.x - objRadius, to.y, {
        color: color,
        width: 2,
        label: arr.label,
        labelColor: color
      })
    }

    // Draw objects
    for (let i = 0; i < objects.length; i++) {
      const pos = getObjPos(i)
      const isSelected = selected === i
      const color = isSelected ? '#ffff00' : '#00ff88'

      drawGlow(ctx, pos.x, pos.y, objRadius + 5, isSelected ? '#ffff0080' : '#00ff8840')
      ctx.fillStyle = '#050510'
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, objRadius, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = color
      ctx.font = 'bold 20px Latin Modern Math, serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(objects[i], pos.x, pos.y)
    }

    // Instructions
    ctx.fillStyle = '#888'
    ctx.font = '14px Latin Modern Math, serif'
    ctx.textAlign = 'left'
    ctx.fillText('Click an object to select, then click another to add a Kleisli arrow', 10, 20)
    ctx.fillText('Click "Compose" to flatten two consecutive arrows', 10, 40)
    ctx.fillText('Click "Add Object" to extend the chain', 10, 60)

    // Buttons
    drawButton(ctx, w - 180, h - 50, 80, 35, 'Compose', arrows.length >= 2)
    drawButton(ctx, w - 90, h - 50, 80, 35, 'Add Object', true)
  }

  function drawButton(ctx, x, y, w, h, label, enabled) {
    ctx.fillStyle = enabled ? '#00ff8830' : '#33333330'
    ctx.fillRect(x, y, w, h)
    ctx.strokeStyle = enabled ? '#00ff88' : '#666'
    ctx.lineWidth = 1
    ctx.strokeRect(x, y, w, h)
    ctx.fillStyle = enabled ? '#00ff88' : '#666'
    ctx.font = '12px Latin Modern Math, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, x + w/2, y + h/2)
  }

  function hitTestButton(mx, my, x, y, w, h) {
    return mx >= x && mx <= x + w && my >= y && my <= y + h
  }

  function compose() {
    if (arrows.length < 2) return
    // Find two consecutive arrows: arrow[i].to === arrow[i+1].from
    for (let i = 0; i < arrows.length - 1; i++) {
      if (arrows[i].to === arrows[i+1].from) {
        // Compose: create new arrow from arrows[i].from to arrows[i+1].to
        const newArrow = {
          from: arrows[i].from,
          to: arrows[i+1].to,
          label: `${arrows[i+1].label} ∘ ${arrows[i].label}`
        }
        arrows.splice(i, 2, newArrow)
        draw()
        return
      }
    }
    // If no consecutive arrows found, just compose first two
    const newArrow = {
      from: arrows[0].from,
      to: arrows[1].to,
      label: `${arrows[1].label} ∘ ${arrows[0].label}`
    }
    arrows.splice(0, 2, newArrow)
    draw()
  }

  function addObject() {
    const nextLabel = String.fromCharCode(objects[objects.length - 1].charCodeAt(0) + 1)
    objects.push(nextLabel)
    draw()
  }

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top

    let newHover = -1
    for (let i = 0; i < arrows.length; i++) {
      const arr = arrows[i]
      const from = getObjPos(arr.from)
      const to = getObjPos(arr.to)
      const midX = (from.x + to.x) / 2
      const midY = (from.y + to.y) / 2
      if (dist(mx, my, midX, midY) < 30) {
        newHover = i
        break
      }
    }

    if (newHover !== hoverIndex) {
      hoverIndex = newHover
      draw()
    }
  })

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top

    // Check buttons
    if (hitTestButton(mx, my, w - 180, h - 50, 80, 35)) {
      compose()
      return
    }
    if (hitTestButton(mx, my, w - 90, h - 50, 80, 35)) {
      addObject()
      return
    }

    // Check object clicks
    for (let i = 0; i < objects.length; i++) {
      const pos = getObjPos(i)
      if (dist(mx, my, pos.x, pos.y) < objRadius) {
        if (selected === null) {
          selected = i
        } else if (selected !== i) {
          // Add arrow from selected to i
          const arrowLabel = `f${arrows.length + 1}`
          arrows.push({ from: selected, to: i, label: arrowLabel })
          selected = null
        } else {
          selected = null
        }
        draw()
        return
      }
    }

    // Deselect if clicking empty space
    selected = null
    draw()
  })

  draw()
  canvas._cleanup = cleanup
}

// ========================================
// Exercise checking
// ========================================
window.checkExercise = function(id, correct) {
  const selected = document.querySelector(`input[name="${id}"]:checked`)
  const feedback = document.getElementById(`${id}-feedback`)
  if (!feedback) return

  if (!selected) {
    feedback.innerHTML = '<span style="color: #ff6b6b;">Please select an answer.</span>'
    return
  }

  if (selected.value === correct) {
    feedback.innerHTML = '<span style="color: #00ff88;">Correct! Well done.</span>'
  } else {
    feedback.innerHTML = '<span style="color: #ff6b6b;">Incorrect. Try again.</span>'
  }
}

window.checkProof = function(id) {
  const textarea = document.getElementById(`${id}-proof`)
  const feedback = document.getElementById(`${id}-feedback`)
  if (!feedback || !textarea) return

  const proof = textarea.value.trim().toLowerCase()

  // Simple keyword check for d12-q3
  if (id === 'd12-q3') {
    const hasAssoc = proof.includes('associativity') || proof.includes('associative')
    const hasMu = proof.includes('μ') || proof.includes('mu')
    const hasExpanded = proof.includes('expand') || proof.includes('=')

    if (hasAssoc && hasMu && hasExpanded && proof.length > 50) {
      feedback.innerHTML = '<span style="color: #00ff88;">Good proof structure! The key is to expand both sides and use the associativity law: μ ∘ Tμ = μ ∘ μT.</span>'
    } else {
      feedback.innerHTML = '<span style="color: #ff6b6b;">Your proof needs more detail. Remember to expand the definitions and apply the monad associativity law.</span>'
    }
  }
}

window.checkDragDrop = function(id) {
  const feedback = document.getElementById(`${id}-feedback`)
  if (!feedback) return

  const targets = document.querySelectorAll(`#${id}-container .drop-target`)
  let correct = 0
  let total = targets.length

  targets.forEach(target => {
    const dropped = target.querySelector('.draggable')
    if (dropped && dropped.dataset.id === target.dataset.answer) {
      correct++
      target.style.backgroundColor = '#00ff8820'
    } else {
      target.style.backgroundColor = '#ff6b6b20'
    }
  })

  if (correct === total) {
    feedback.innerHTML = '<span style="color: #00ff88;">Perfect! All matched correctly.</span>'
  } else {
    feedback.innerHTML = `<span style="color: #ff6b6b;">You got ${correct} out of ${total} correct. Try again!</span>`
  }
}

// Simple drag-drop setup
document.addEventListener('DOMContentLoaded', () => {
  const draggables = document.querySelectorAll('.draggable')
  const dropTargets = document.querySelectorAll('.drop-target')

  draggables.forEach(draggable => {
    draggable.setAttribute('draggable', 'true')
    draggable.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', draggable.dataset.id)
      draggable.style.opacity = '0.5'
    })
    draggable.addEventListener('dragend', e => {
      draggable.style.opacity = '1'
    })
  })

  dropTargets.forEach(target => {
    target.addEventListener('dragover', e => {
      e.preventDefault()
      target.style.backgroundColor = '#00ff8830'
    })
    target.addEventListener('dragleave', e => {
      target.style.backgroundColor = ''
    })
    target.addEventListener('drop', e => {
      e.preventDefault()
      target.style.backgroundColor = ''
      const id = e.dataTransfer.getData('text/plain')
      const draggable = document.querySelector(`.draggable[data-id="${id}"]`)
      if (draggable) {
        target.appendChild(draggable)
      }
    })
  })
})

export default chapter
