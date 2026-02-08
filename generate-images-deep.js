import { fal } from "@fal-ai/client"
import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import https from "https"
import http from "http"

fal.config({
  credentials: process.env.FAL_KEY
})

const STYLE = `Masterful scientific illustration and infographic, dark navy-black background (#0a0a1a), rendered in the style of a premium physics textbook crossed with a Wired magazine data visualization. Glowing cyan and gold neon linework, precise technical drawing with labeled annotations, chalk-on-blackboard aesthetic mixed with futuristic holographic HUD overlay. Text is crisp white and cyan on dark. High contrast, ultra-sharp details, 8K resolution.`

const chapters = [
  // ═══════════════════════════════════════════════════════════════
  // Part I — The Language of Proof
  // ═══════════════════════════════════════════════════════════════
  {
    id: "d01",
    prompt: `A rigorous logic infographic titled "THE FOUNDATION — LOGIC" in elegant white serif text. The centerpiece is a massive truth table grid glowing in cyan, showing all 5 connectives: NOT (¬), AND (∧), OR (∨), IMPLIES (→), IFF (↔) with all truth value combinations displayed in a crisp monospace font. T values glow green, F values glow red. Below, a panel shows quantifier notation: "∀x P(x) — for all x" and "∃x P(x) — there exists x" with domain circles containing example elements. To the right, a natural deduction proof tree shows Modus Ponens: "P→Q, P / ∴ Q" with horizontal lines separating premises from conclusion. De Morgan's Laws are displayed: "¬(P∧Q) ≡ ¬P∨¬Q" and "¬(P∨Q) ≡ ¬P∧¬Q" in gold text. A tautology panel highlights "P ∨ ¬P" (law of excluded middle) glowing brightly. ${STYLE}`
  },
  {
    id: "d02",
    prompt: `A formal proof techniques infographic titled "THE ARGUMENT — PROOFS" in white serif text. The main visual shows four large proof method panels arranged in a 2x2 grid. TOP-LEFT: "DIRECT PROOF" showing a chain P₁ → P₂ → P₃ → ... → Q with glowing cyan arrows. TOP-RIGHT: "PROOF BY CONTRADICTION" showing an assumption "Assume ¬P" leading through steps to a red "CONTRADICTION ✗" symbol, concluding "∴ P". BOTTOM-LEFT: "PROOF BY INDUCTION" showing a domino cascade — "Base case P(0)" as the first domino, "P(k)→P(k+1)" as the inductive step, infinite dominoes falling. BOTTOM-RIGHT: "PROOF BY CONTRAPOSITIVE" showing "P→Q" equivalent to "¬Q→¬P" with mirrored arrow diagrams. At the bottom, a worked example: "Theorem: √2 is irrational" with key steps annotated. The QED symbol ∎ glows in gold at the bottom right. ${STYLE}`
  },
  {
    id: "d03",
    prompt: `A number theory infographic titled "THE NUMBER — NUMBER THEORY" in white serif text. The centerpiece is a massive Sieve of Eratosthenes grid showing numbers 1-100, with composite numbers crossed out and primes glowing in gold: 2, 3, 5, 7, 11, 13... A panel shows the Division Algorithm: "a = bq + r, 0 ≤ r < b" with a visual number line. The Euclidean Algorithm is shown as a descending chain: "gcd(252, 105) → gcd(105, 42) → gcd(42, 21) → 21". The Fundamental Theorem of Arithmetic is displayed: "Every n > 1 has a UNIQUE prime factorization: n = p₁^a₁ · p₂^a₂ · ... · pₖ^aₖ" with the example "360 = 2³ · 3² · 5". Euler's totient function φ(n) is shown with a circular diagram. Fermat's Little Theorem: "aᵖ⁻¹ ≡ 1 (mod p)" glows prominently. A spiral of primes (Ulam spiral) decorates the background. ${STYLE}`
  },
  {
    id: "d04",
    prompt: `A structural diagram titled "THE STRUCTURE — RELATIONS" in white serif text. The main visual is a large directed graph on a set {a, b, c, d} showing a relation R with arrows between elements. Three property panels highlight: "REFLEXIVE: every element relates to itself" (self-loops on all nodes), "SYMMETRIC: a R b ⟹ b R a" (bidirectional arrows), "TRANSITIVE: a R b ∧ b R c ⟹ a R c" (shortcut arrows). An equivalence relation diagram shows a set partitioned into three equivalence classes [a], [b], [c] as colored clusters, with the notation "a ~ b ⟺ [a] = [b]". A partial order Hasse diagram shows a lattice with elements ordered by divisibility. Below, a comparison table: "Equivalence Relation: R, S, T | Partial Order: R, AS, T | Total Order: R, AS, T, Total" where R=reflexive, S=symmetric, AS=antisymmetric, T=transitive. The Cartesian product A × B is visualized as a grid of pairs. ${STYLE}`
  },
  {
    id: "d05",
    prompt: `A foundational diagram titled "THE AXIOM — ZFC SET THEORY" in white serif text. The main visual is a grand hierarchy showing the cumulative hierarchy of sets: V₀ = ∅ at bottom, V₁ = {∅}, V₂ = {∅, {∅}, {{∅}}, {∅,{∅}}} building upward in a tree structure, each level glowing brighter. Nine axiom boxes are arranged around the hierarchy like commandment tablets: "Extensionality", "Empty Set", "Pairing", "Union", "Power Set", "Infinity", "Separation", "Replacement", "Choice". The Axiom of Choice panel shows a visual: infinitely many non-empty sets with one element selected from each, connected by a choice function arrow. The Axiom of Infinity shows the chain ∅, {∅}, {∅,{∅}}, ... forming ω (the natural numbers). A warning panel at bottom: "Without Foundation: no set contains itself. Without Choice: some constructions fail." The axiom of regularity prevents circular membership: "x ∈ y ∈ x" crossed out in red. ${STYLE}`
  },

  // ═══════════════════════════════════════════════════════════════
  // Part II — The Algebra of Structure
  // ═══════════════════════════════════════════════════════════════
  {
    id: "d06",
    prompt: `A linear algebra infographic titled "THE SPACE — VECTOR SPACES" in white serif text. The main visual is a 3D coordinate system with glowing cyan axes and grid lines. Two vectors v₁ and v₂ are drawn as bright arrows from the origin, with their span forming a glowing plane. A third vector v₃ extends out of the plane, showing linear independence. The axiom panel lists the 8 vector space axioms in two columns: "Addition" (closure, commutativity, associativity, identity, inverse) and "Scalar Multiplication" (closure, distributive ×2, associativity, identity). Below, a basis and dimension panel shows: "Basis B = {e₁, e₂, e₃} for ℝ³" with the standard basis vectors drawn. A subspace test box states: "W ⊆ V is a subspace iff: 0 ∈ W, closed under + and scalar ·". The dimension formula "dim(U+W) = dim(U) + dim(W) - dim(U∩W)" glows in gold. ${STYLE}`
  },
  {
    id: "d07",
    prompt: `A transformation diagram titled "THE MAP — LINEAR TRANSFORMATIONS" in white serif text. The main visual shows two vector spaces V and W as glowing grids, with a linear map T: V → W depicted as a warping field — parallel lines in V map to parallel lines in W, the origin maps to the origin. A matrix representation panel shows T(v) = Av with a 3×2 matrix acting on a column vector. The kernel and image are highlighted: "ker(T) = {v : T(v) = 0}" shown as a subspace of V (a line through origin), "im(T) = {T(v) : v ∈ V}" shown as a subspace of W (a plane). The Rank-Nullity Theorem glows: "dim(V) = dim(ker T) + dim(im T)". An eigenvalue panel shows Av = λv with eigenvectors as arrows that only stretch/compress under T, not rotate. The characteristic polynomial "det(A - λI) = 0" is displayed. A diagonalization diagram: "A = PDP⁻¹" with D diagonal. ${STYLE}`
  },
  {
    id: "d08",
    prompt: `A symmetry-focused diagram titled "THE SYMMETRY — GROUPS" in white serif text. The centerpiece is a large regular hexagon with all 12 symmetries illustrated: 6 rotations (0°, 60°, 120°, 180°, 240°, 300°) and 6 reflections, each shown as a small transformed hexagon with arrows indicating the motion. The group axioms panel shows: "Closure, Associativity, Identity (e), Inverse (g⁻¹)" with a Cayley table for ℤ₄ = {0,1,2,3} under addition mod 4. Lagrange's theorem is displayed: "|H| divides |G|" with a coset decomposition visual showing G partitioned into cosets of H. A subgroup lattice diagram shows the subgroups of ℤ₁₂ connected by inclusion. The First Isomorphism Theorem: "G/ker(φ) ≅ im(φ)" is shown with a commutative triangle diagram. Cyclic groups ℤₙ are visualized as points equally spaced on glowing circles. The alternating group A₃ is shown as even permutations. ${STYLE}`
  },
  {
    id: "d09",
    prompt: `An algebraic structures diagram titled "THE ARITHMETIC — RINGS & FIELDS" in white serif text. The main visual is a hierarchy tower showing: "Groups (one operation) → Rings (two operations) → Integral Domains (no zero divisors) → Fields (division possible)" with each level glowing progressively brighter. A ring axiom panel shows the ring (R, +, ·) with addition forming an abelian group, multiplication being associative with distribution over addition. Example rings are displayed side by side: "ℤ (integers)", "ℤ[x] (polynomials)", "M₂(ℝ) (2×2 matrices)", "ℤ/nℤ (modular arithmetic)". An ideal panel shows "I ◁ R" with the quotient ring R/I illustrated as collapsing elements. A field panel highlights: "ℚ, ℝ, ℂ, 𝔽ₚ (finite fields)" with the equation "Every nonzero element has a multiplicative inverse". The polynomial ring ℤ[x] modulo an irreducible polynomial is shown constructing a field extension. ${STYLE}`
  },
  {
    id: "d10",
    prompt: `A geometric algebra diagram titled "THE INNER — INNER PRODUCTS" in white serif text. The main visual is a 3D space with two vectors u and v drawn from the origin, with the angle θ between them highlighted by an arc. The inner product formula "⟨u,v⟩ = ||u|| ||v|| cos θ" glows prominently. A panel shows the three axioms: "Linearity: ⟨au+bw, v⟩ = a⟨u,v⟩ + b⟨w,v⟩", "Symmetry: ⟨u,v⟩ = ⟨v,u⟩ (or conjugate for ℂ)", "Positive-definite: ⟨v,v⟩ > 0 for v ≠ 0". The Gram-Schmidt process is visualized: three non-orthogonal vectors being projected and subtracted step by step to produce an orthonormal basis {e₁, e₂, e₃}. The Cauchy-Schwarz inequality "|⟨u,v⟩| ≤ ||u|| · ||v||" is displayed in a theorem box. An orthogonal projection diagram shows proj_W(v) as the shadow of v onto subspace W, with the error vector perpendicular. Function inner product ⟨f,g⟩ = ∫f(x)g(x)dx is shown connecting geometry to analysis. ${STYLE}`
  },
  {
    id: "d11",
    prompt: `A rigorous category theory diagram titled "THE MORPHISM — CATEGORIES (RIGOROUS)" in white serif text. The main visual is a large commutative diagram with objects A, B, C, D arranged in a square, with morphisms f, g, h, k and the diagonal composition, all arrows glowing cyan with gold labels. Universal property diagrams are shown: "Product A×B" with projection arrows π₁, π₂ and the unique mediating morphism, "Coproduct A⊔B" with injection arrows ι₁, ι₂. An equalizer diagram shows E →e→ A ⇉f,g B. Yoneda's Lemma panel states: "Nat(Hom(A,−), F) ≅ F(A)" — every presheaf is representable up to natural isomorphism. A functor category [C,D] is depicted as a "category of categories" with natural transformations as morphisms. Limits and colimits are shown as universal cones. The equation "Hom(−,A): Cᵒᵖ → Set" defines the contravariant representable functor. ${STYLE}`
  },
  {
    id: "d12",
    prompt: `A rigorous monad diagram titled "THE MONAD — MONADS (RIGOROUS)" in white serif text. The main visual shows the monad (T, η, μ) as three commutative diagrams: the unit law "μ ∘ ηT = id = μ ∘ Tη" as two triangle diagrams, and associativity "μ ∘ μT = μ ∘ Tμ" as a square diagram — all with objects T(A), T²(A), T³(A) and natural transformation arrows. The Kleisli category panel shows: "Objects: same as C, Morphisms: A → T(B)" with Kleisli composition "g ⋆ f = μ ∘ T(g) ∘ f". The Eilenberg-Moore category shows T-algebras "α: T(A) → A" satisfying compatibility conditions. A concrete example traces the List monad: "T = List, η(x) = [x], μ([[1,2],[3]]) = [1,2,3]" with diagrams. The Beck monadicity theorem is referenced: "When does an adjunction give a monad?" The equation "Every adjunction F⊣G gives a monad T = GF" connects to the adjunction chapter. ${STYLE}`
  },

  // ═══════════════════════════════════════════════════════════════
  // Part III — The Continuum
  // ═══════════════════════════════════════════════════════════════
  {
    id: "d13",
    prompt: `An analysis infographic titled "THE LIMIT — SEQUENCES & LIMITS" in white serif text. The main visual is a large graph with a sequence of points (aₙ) converging to a limit L, with an epsilon-band drawn as two horizontal dashed lines at L+ε and L-ε, and an N marker on the x-axis after which all points fall inside the band. The epsilon-delta definition is displayed: "∀ε>0, ∃N: n>N ⟹ |aₙ - L| < ε" with arrows annotating each part. A Cauchy sequence panel shows: "|aₘ - aₙ| < ε for m,n > N" with the points clustering together. Bolzano-Weierstrass theorem: "Every bounded sequence has a convergent subsequence" with a visual showing a subsequence extracted from an oscillating bounded sequence. The monotone convergence theorem is illustrated with a rising bounded staircase. Series convergence tests are listed: "Ratio test, Root test, Comparison test, Integral test" with formulas. The sum "Σ 1/n² = π²/6" (Basel problem) glows in gold. ${STYLE}`
  },
  {
    id: "d14",
    prompt: `A calculus infographic titled "THE CONTINUOUS — CONTINUITY & DIFFERENTIATION" in white serif text. The main visual shows a smooth curve f(x) with a tangent line at point a, slope labeled "f'(a) = lim (f(a+h)-f(a))/h". The epsilon-delta definition of continuity is illustrated: "|x-a| < δ ⟹ |f(x)-f(a)| < ε" with matching intervals on x-axis and y-axis highlighted. A panel shows three pathological cases: "Continuous but not differentiable" (Weierstrass function — a fractal-like zigzag), "Differentiable implies continuous" (smooth curve), and "Discontinuous" (step function). The Mean Value Theorem is visualized: a secant line between (a,f(a)) and (b,f(b)) with a parallel tangent at some c in between. The chain rule "d/dx f(g(x)) = f'(g(x))·g'(x)" and product rule "(fg)' = f'g + fg'" are displayed. L'Hopital's rule is shown. The Intermediate Value Theorem shows a continuous function crossing zero. ${STYLE}`
  },
  {
    id: "d15",
    prompt: `A measure theory infographic titled "THE INTEGRAL — INTEGRATION & MEASURE" in white serif text. The main visual shows a function f(x) with its area computed two ways: LEFT shows Riemann sums as vertical rectangles under the curve getting finer, RIGHT shows Lebesgue integration as horizontal slices — "partition the range, measure the preimage". The Lebesgue measure panel shows: "m([a,b]) = b-a" extended to measurable sets via σ-algebras. A σ-algebra diagram shows: "Closed under complement, countable unions, contains ∅ and X". The Dominated Convergence Theorem is stated: "If |fₙ| ≤ g and fₙ → f a.e., then ∫fₙ → ∫f". The Monotone Convergence Theorem: "If fₙ ↑ f, then ∫fₙ ↑ ∫f". An Lᵖ space panel shows: "||f||ₚ = (∫|f|ᵖ)^(1/p)" with the inclusion "L∞ ⊂ ... ⊂ L² ⊂ L¹". The equation "∫₀¹ f dμ" is annotated with measure-theoretic notation. ${STYLE}`
  },
  {
    id: "d16",
    prompt: `A metric spaces infographic titled "THE METRIC — METRIC SPACES" in white serif text. The main visual is a 2D plane showing an open ball B(x,r) = {y : d(x,y) < r} as a glowing circular region centered at point x with radius r. Three metric axiom panels: "d(x,y) ≥ 0 (non-negative)", "d(x,y) = 0 ⟺ x = y (identity)", "d(x,y) ≤ d(x,z) + d(z,y) (triangle inequality)" with the triangle inequality visualized as a geometric triangle with sides labeled. Different metrics are compared on ℝ²: "Euclidean d₂ (circles)", "Taxicab d₁ (diamonds)", "Chebyshev d∞ (squares)" — each ball shape drawn side by side. A completeness panel shows a Cauchy sequence converging in a complete space vs escaping in an incomplete space (ℚ with √2 as limit). The Banach Fixed Point Theorem: "Contraction mapping T on complete (X,d) has a unique fixed point" with a spiraling convergence diagram. Open and closed sets are shown with boundary points highlighted. ${STYLE}`
  },
  {
    id: "d17",
    prompt: `A topology diagram titled "THE SURFACE — FUNDAMENTAL GROUP & SURFACES" in white serif text. The main visual shows three surfaces side by side: a sphere S² (genus 0), a torus T² (genus 1), and a double torus (genus 2), each with loops drawn on them. On the sphere, all loops can be contracted to a point: "π₁(S²) = 0 (simply connected)". On the torus, two independent loops α (around the hole) and β (through the hole) are shown: "π₁(T²) = ℤ × ℤ". A homotopy panel shows a loop continuously deforming into another loop — "f ≃ g (homotopic)". The classification theorem is stated: "Every closed orientable surface is homeomorphic to a sphere with g handles" with the Euler characteristic formula "χ = 2 - 2g". A CW-complex decomposition of the torus is shown: 1 vertex, 2 edges, 1 face with the identification diagram (square with edges identified: aba⁻¹b⁻¹). The Seifert-van Kampen theorem is referenced for computing π₁. ${STYLE}`
  },
  {
    id: "d18",
    prompt: `A complex analysis infographic titled "THE COMPLEX — COMPLEX ANALYSIS" in white serif text. The main visual is a complex plane with the unit circle, showing a holomorphic function mapping one region to another with conformal (angle-preserving) grid lines. The Cauchy-Riemann equations are displayed: "∂u/∂x = ∂v/∂y, ∂u/∂y = -∂v/∂x" in a prominent panel. Cauchy's Integral Formula glows: "f(a) = (1/2πi) ∮ f(z)/(z-a) dz" with a contour drawn around point a. A Laurent series panel shows: "f(z) = Σ aₙ(z-z₀)ⁿ for n from -∞ to ∞" with the residue "Res(f, z₀) = a₋₁" highlighted. The Residue Theorem: "∮ f(z)dz = 2πi Σ Res(f, zₖ)" with poles marked as glowing points inside a contour. A domain coloring visualization shows a complex function with hue representing argument and brightness representing magnitude. Liouville's theorem: "Bounded entire ⟹ constant" is stated. ${STYLE}`
  },
  {
    id: "d19",
    prompt: `A probability theory infographic titled "THE CHANCE — PROBABILITY THEORY" in white serif text. The main visual is a probability space (Ω, F, P) with a sample space Ω shown as a large rectangle, events A and B as overlapping regions, with P(A∪B) = P(A) + P(B) - P(A∩B) annotated. The Kolmogorov axioms are listed: "P(Ω)=1, P(A)≥0, countable additivity". A conditional probability panel shows Bayes' theorem: "P(A|B) = P(B|A)P(A)/P(B)" with a tree diagram. Random variable panels show: "Discrete: PMF p(x) = P(X=x)" with a bar chart, "Continuous: PDF f(x) with P(a≤X≤b) = ∫f(x)dx" with a bell curve. The Central Limit Theorem is illustrated: many sample means from any distribution converging to a Gaussian. The Law of Large Numbers shows sample averages converging to the expected value. Moment generating functions M(t) = E[e^tX] and characteristic functions are referenced. The normal distribution formula with its bell curve glows in gold. ${STYLE}`
  },

  // ═══════════════════════════════════════════════════════════════
  // Part IV — Geometry and Analysis on Manifolds
  // ═══════════════════════════════════════════════════════════════
  {
    id: "d20",
    prompt: `A differential geometry infographic titled "THE MANIFOLD — SMOOTH MANIFOLDS" in white serif text. The main visual is a curved 2D surface (manifold M) embedded in 3D space, with coordinate charts shown: overlapping open patches U₁ and U₂ on the surface, each with a homeomorphism φ to an open set in ℝ², and the transition map φ₂∘φ₁⁻¹ shown as smooth. A tangent space TₚM is drawn at a point p as a glowing plane touching the surface, with tangent vectors as arrows in the plane. The atlas concept is shown: "Atlas = {(Uα, φα)} covering M". A partition of unity is visualized as bump functions summing to 1. Smooth maps between manifolds f: M → N are shown with the pushforward f*: TₚM → T_{f(p)}N. The implicit function theorem is referenced: "Level sets of smooth functions are manifolds". Examples are shown: S² (sphere), T² (torus), RP² (projective plane). ${STYLE}`
  },
  {
    id: "d21",
    prompt: `A functional analysis infographic titled "THE INFINITE DIMENSION — FUNCTIONAL ANALYSIS" in white serif text. The main visual is an abstract infinite-dimensional Hilbert space depicted as a vast field of orthogonal basis vectors e₁, e₂, e₃, ... extending to infinity, with an element f = Σcₙeₙ shown as a point in this space. A Banach space panel shows: "Complete normed vector space" with the norm ||f|| and Cauchy sequences converging. The Riesz Representation Theorem: "Every bounded linear functional φ on H equals ⟨·, g⟩ for unique g ∈ H" with a diagram. Operator panels show: "Bounded linear operators B(H)", "Compact operators K(H)", "Self-adjoint: T* = T" with spectrum on the real line. The spectral theorem is stated: "Self-adjoint T = ∫λ dEλ" with a spectral decomposition visualization. The Hahn-Banach theorem is referenced. Dual spaces V* are shown as the space of linear functionals. The L² inner product ⟨f,g⟩ = ∫fg connects to Fourier series. ${STYLE}`
  },
  {
    id: "d22",
    prompt: `A differential geometry infographic titled "THE CURVATURE — CONNECTIONS & CURVATURE" in white serif text. The main visual is a curved surface with a vector being parallel transported along a closed loop, returning rotated — the holonomy demonstrating curvature. The connection ∇ is shown as a rule for differentiating vector fields along curves: "∇_X Y = covariant derivative of Y along X". The Christoffel symbols Γⁱⱼₖ are displayed in a grid. The Riemann curvature tensor panel shows: "R(X,Y)Z = ∇_X∇_YZ - ∇_Y∇_XZ - ∇_{[X,Y]}Z" measuring the failure of parallel transport to commute. Gaussian curvature K is visualized on three surfaces: "K>0 (sphere, positive)", "K=0 (cylinder, flat)", "K<0 (saddle, negative)". Gauss's Theorema Egregium is stated: "K is intrinsic — depends only on the metric". Geodesics are drawn as shortest paths curving along the surface. The Gauss-Bonnet theorem: "∫∫ K dA = 2πχ(M)" connects curvature to topology. ${STYLE}`
  },
  {
    id: "d23",
    prompt: `A multilinear algebra infographic titled "THE TENSOR — TENSORS" in white serif text. The main visual shows a (2,1)-tensor T as a multilinear machine with two covector input slots and one vector input slot, producing a scalar. The tensor product panel shows: "V ⊗ W" as a new vector space with basis {eᵢ ⊗ fⱼ}. Component notation is displayed: "Tⁱⱼ_k = T(eⁱ, eʲ, eₖ)" in a 3D array grid. A transformation law panel shows: "T'ⁱⱼ = (∂x'ⁱ/∂xᵃ)(∂x'ʲ/∂xᵇ)Tᵃᵇ" — how components change under coordinate transformations, with contravariant (upper) and covariant (lower) indices highlighted. The metric tensor gᵢⱼ is shown determining distances: "ds² = gᵢⱼ dxⁱdxʲ". Differential forms are introduced: "ω = fᵢdxⁱ" as antisymmetric tensors, with the wedge product "dx∧dy = -dy∧dx". The stress-energy tensor from physics is shown as an example. Einstein summation convention is noted. ${STYLE}`
  },
  {
    id: "d24",
    prompt: `An operator algebra infographic titled "THE SPECTRUM — OPERATOR ALGEBRAS" in white serif text. The main visual is a complex plane showing the spectrum σ(T) of an operator T as a glowing region — discrete eigenvalues shown as bright points, continuous spectrum as a glowing arc or band. The resolvent set is the dark complement. A C*-algebra panel shows the axioms: "||T*T|| = ||T||² (C*-identity)" with the involution * operation. The spectral theorem for normal operators is displayed: "T = ∫λ dE(λ)" with a spectral measure decomposition. A von Neumann algebra panel shows: "M'' = M (double commutant theorem)" with concentric rings representing commutants. The GNS construction is referenced: "States → Representations". The functional calculus panel shows: "f(T) is well-defined for continuous f on σ(T)". An operator hierarchy shows: "Bounded → Compact → Trace-class → Hilbert-Schmidt" with inclusion arrows. The Gelfand-Naimark theorem connects commutative C*-algebras to topological spaces. ${STYLE}`
  },

  // ═══════════════════════════════════════════════════════════════
  // Part V — The Deep Synthesis
  // ═══════════════════════════════════════════════════════════════
  {
    id: "d25",
    prompt: `A rigorous information theory infographic titled "THE BIT — INFORMATION (RIGOROUS)" in white serif text. The main visual is the Shannon entropy formula "H(X) = -Σ p(x) log p(x)" rendered large with each term annotated. A channel coding diagram shows: "Source → Encoder → Channel (noise) → Decoder → Sink" with channel capacity "C = max_{p(x)} I(X;Y)" glowing. The rate-distortion function R(D) is plotted as a curve. Mutual information is shown as overlapping circles: "I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X)". The data processing inequality: "X→Y→Z ⟹ I(X;Z) ≤ I(X;Y)" is displayed. KL divergence "D_{KL}(P||Q) = Σ p log(p/q)" measures distributional distance. The entropy of a Bernoulli variable H(p) = -p log p - (1-p)log(1-p) is plotted as the classic binary entropy curve. Source coding theorem and channel coding theorem are stated as dual results. Differential entropy for continuous variables is referenced. ${STYLE}`
  },
  {
    id: "d26",
    prompt: `A rigorous IIT infographic titled "THE PHI — IIT (RIGOROUS)" in white serif text. The main visual is a network of 8 nodes with weighted connections, being partitioned by a minimum information partition (MIP) shown as a glowing cut line. The Φ computation is shown step by step: "1. Compute cause-effect structure of whole", "2. For each partition, compute Φ of partition", "3. Φ = min over partitions of integrated information loss". The cause-effect space is depicted as a high-dimensional constellation of purviews. The five IIT axioms are displayed as formal statements: "Intrinsic Existence, Composition, Information, Integration, Exclusion" each with mathematical formulations. A qualia space panel shows: "Each conscious experience = a point in cause-effect space". The exclusion postulate is illustrated: "Only the partition with maximum Φ exists". Complexity classes are noted: "Computing Φ is NP-hard" with a computational barrier icon. The earth-mover's distance (EMD) is referenced for measuring cause-effect structure differences. ${STYLE}`
  },
  {
    id: "d27",
    prompt: `A metamathematics infographic titled "THE BOUNDARY — LIMITS OF FORMAL SYSTEMS" in white serif text. The main visual is a grand barrier wall with three pillars labeled with the three great impossibility results: "GÖDEL: Incompleteness (1931)" — a self-referential loop, "TURING: Undecidability (1936)" — a halting machine with a question mark, "TARSKI: Undefinability (1936)" — truth cannot define itself. Each pillar has its core theorem stated formally. A diagonal argument panel unifies all three: "The diagonal technique reveals the structural limit of self-reference". A hierarchy of formal systems is shown: "PA ⊂ ZFC ⊂ ZFC + large cardinals ⊂ ..." with each level able to prove the consistency of the level below but not itself. The connection to consciousness: "The observer IS a formal system observing itself — the same structural limits apply". Chaitin's Omega Ω (the halting probability) is shown as an algorithmically random real. The sentence "Truth outruns proof" glows at the bottom. ${STYLE}`
  },
  {
    id: "d28",
    prompt: `A grand culminating infographic titled "THE DEEP EQUATION — SYNTHESIS" in brilliant white-gold text. The main visual is a massive convergence diagram: ALL 28 chapters flow inward from the edges. Part I (Logic, Proofs, Numbers, Relations, ZFC) flows from top-left in cyan. Part II (Vector Spaces, Linear Maps, Groups, Rings, Inner Products, Categories, Monads) flows from top-right in green. Part III (Sequences, Continuity, Integration, Metric Spaces, Fundamental Group, Complex Analysis, Probability) flows from bottom-left in gold. Part IV (Manifolds, Functional Analysis, Curvature, Tensors, Operators) flows from bottom-right in magenta. Part V (Information, IIT, Limits) converges from below in white. All arrows point to a central glowing equation: "Φ(S) · G(S) ≥ κ" where Φ = integrated information, G = Gödelian self-referential depth, κ = consciousness threshold. Below: "Every sufficiently integrated, self-referential system encounters the structural blind spot. Consciousness is what that blind spot feels like from the inside." The mathematical path to consciousness is complete. ${STYLE}`
  }
]

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https") ? https : http
    client.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject)
        return
      }
      const chunks = []
      res.on("data", (chunk) => chunks.push(chunk))
      res.on("end", () => {
        writeFile(filepath, Buffer.concat(chunks)).then(resolve).catch(reject)
      })
      res.on("error", reject)
    }).on("error", reject)
  })
}

async function generateImage(chapter) {
  const filepath = `images-deep/${chapter.id}.png`

  if (existsSync(filepath)) {
    const stats = await readFile(filepath)
    if (stats.length > 1000) {
      console.log(`  [skip] ${chapter.id} — already exists (${stats.length} bytes)`)
      return filepath
    }
  }

  console.log(`  [gen] ${chapter.id} — sending to fal.ai...`)
  const result = await fal.subscribe("fal-ai/nano-banana-pro", {
    input: {
      prompt: chapter.prompt,
      num_images: 1,
      aspect_ratio: "21:9",
      output_format: "png",
      safety_tolerance: "4",
      resolution: "2K"
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS" && update.logs) {
        update.logs.map((log) => log.message).forEach((msg) => {
          console.log(`    ${chapter.id}: ${msg}`)
        })
      }
    }
  })

  const url = result.data.images[0].url
  console.log(`  [download] ${chapter.id} — ${url}`)
  await downloadImage(url, filepath)
  console.log(`  [done] ${chapter.id} — saved to ${filepath}`)
  return filepath
}

async function main() {
  console.log("=== MATHESIS DEEP — Image Generation ===\n")

  // Ensure output directory exists
  if (!existsSync("images-deep")) {
    await mkdir("images-deep", { recursive: true })
  }

  const results = {}

  for (const ch of chapters) {
    try {
      const path = await generateImage(ch)
      results[ch.id] = path
    } catch (err) {
      console.error(`  [ERROR] ${ch.id}: ${err.message}`)
      results[ch.id] = null
    }
  }

  await writeFile("images-deep/manifest.json", JSON.stringify(results, null, 2))
  console.log("\n=== Complete! Results in images-deep/manifest.json ===")

  const succeeded = Object.values(results).filter(Boolean).length
  console.log(`Generated: ${succeeded}/${chapters.length}`)
}

main()
