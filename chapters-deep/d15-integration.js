import { createCanvas, clearCanvas, drawGrid, drawFunctionGraph, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd15',
  title: 'The Integral',
  subtitle: 'Integration & Measure',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d15.png',
  sections: [
    {
      id: 'd15-intro',
      title: 'Introduction',
      content: `
        <p>Integration is the mathematics of <strong>accumulation</strong>—the process of summing infinitely many infinitesimal contributions to obtain a finite total. From computing areas under curves to defining probability distributions, integration provides the foundation for continuous mathematics.</p>

        <p>While the <strong>Riemann integral</strong> suffices for most continuous functions, the <strong>Lebesgue integral</strong> extends integration to a vastly larger class of functions, enabling modern analysis, probability theory, and functional analysis.</p>

        <div class="definition-block">
          <strong>Historical Context:</strong>
          <ul>
            <li><strong>Ancient Integration:</strong> Method of exhaustion (Archimedes, ~250 BCE)</li>
            <li><strong>Riemann (1854):</strong> Rigorous definition via partitions and limits</li>
            <li><strong>Lebesgue (1902):</strong> Measure-theoretic integration theory</li>
            <li><strong>Modern Era:</strong> Generalized integration (Radon, Daniell, Henstock-Kurzweil)</li>
          </ul>
        </div>

        <p>This chapter explores both classical Riemann integration and modern Lebesgue theory, revealing how measure theory revolutionizes our understanding of integration.</p>
      `
    },

    {
      id: 'd15-riemann',
      title: 'The Riemann Integral',
      content: `
        <h3>Partitions and Riemann Sums</h3>

        <div class="definition-block">
          <strong>Definition (Partition):</strong> A <em>partition</em> \\( P \\) of \\([a, b]\\) is a finite sequence
          \\[ P = \\{x_0, x_1, \\ldots, x_n\\} \\]
          where \\( a = x_0 < x_1 < \\cdots < x_n = b \\).

          <p style="margin-top: 1em;">The <em>mesh</em> (norm) of \\( P \\) is \\( \\|P\\| = \\max_{i} (x_i - x_{i-1}) \\).</p>
        </div>

        <p>For a bounded function \\( f: [a,b] \\to \\mathbb{R} \\), we define:</p>

        <div class="definition-block">
          <strong>Upper and Lower Sums:</strong>
          \\[
          \\begin{aligned}
          M_i &= \\sup_{x \\in [x_{i-1}, x_i]} f(x), \\quad m_i = \\inf_{x \\in [x_{i-1}, x_i]} f(x) \\\\
          U(f, P) &= \\sum_{i=1}^n M_i (x_i - x_{i-1}) \\quad \\text{(upper sum)} \\\\
          L(f, P) &= \\sum_{i=1}^n m_i (x_i - x_{i-1}) \\quad \\text{(lower sum)}
          \\end{aligned}
          \\]

          <p style="margin-top: 1em;">For any partition \\( P \\), we have \\( L(f, P) \\leq U(f, P) \\).</p>
        </div>

        <h3>Riemann Integrability</h3>

        <div class="definition-block">
          <strong>Definition (Riemann Integral):</strong> A bounded function \\( f: [a,b] \\to \\mathbb{R} \\) is <em>Riemann integrable</em> if
          \\[ \\sup_P L(f, P) = \\inf_P U(f, P) \\]
          where the supremum and infimum are taken over all partitions \\( P \\).

          <p style="margin-top: 1em;">This common value is the <em>Riemann integral</em> \\( \\int_a^b f(x) \\, dx \\).</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Riemann's Criterion):</strong> A bounded function \\( f \\) is Riemann integrable on \\([a,b]\\) if and only if for every \\( \\epsilon > 0 \\), there exists a partition \\( P \\) such that
          \\[ U(f, P) - L(f, P) < \\epsilon \\]
        </div>

        <div class="theorem-block">
          <strong>Theorem (Integrability of Continuous Functions):</strong> Every continuous function on \\([a,b]\\) is Riemann integrable.

          <div class="proof-block" style="margin-top: 1em;">
            <strong>Proof sketch:</strong> By uniform continuity, for any \\( \\epsilon > 0 \\), choose \\( \\delta \\) such that \\( |f(x) - f(y)| < \\epsilon/(b-a) \\) whenever \\( |x - y| < \\delta \\).

            <p style="margin-top: 0.5em;">Take a partition \\( P \\) with \\( \\|P\\| < \\delta \\). Then \\( M_i - m_i < \\epsilon/(b-a) \\) for each subinterval, giving
            \\[ U(f, P) - L(f, P) < \\frac{\\epsilon}{b-a} \\cdot (b-a) = \\epsilon \\]
            By Riemann's criterion, \\( f \\) is integrable. \\( \\square \\)</p>
          </div>
        </div>

        <h3>Interactive Visualization</h3>
        <p>Explore how Riemann sums approximate the integral of \\( f(x) = \\sin(x) + 0.5\\cos(3x) + 1 \\) on \\([0, 2\\pi]\\). As the number of rectangles increases, the approximation converges to the true integral value.</p>

        <div id="riemann-viz-container"></div>

        <p style="margin-top: 1em;"><strong>Key Observations:</strong></p>
        <ul>
          <li>Lower sums (green) underestimate; upper sums (red) overestimate</li>
          <li>Midpoint sums (blue) often converge faster</li>
          <li>As \\( n \\to \\infty \\), all methods converge to the true integral</li>
          <li>Convergence rate: typically \\( O(1/n) \\) for Riemann sums, \\( O(1/n^2) \\) for midpoint rule</li>
        </ul>
      `
    },

    {
      id: 'd15-ftc',
      title: 'Fundamental Theorem of Calculus',
      content: `
        <p>The Fundamental Theorem of Calculus (FTC) establishes the profound inverse relationship between differentiation and integration.</p>

        <div class="theorem-block">
          <strong>Theorem (FTC Part I):</strong> Let \\( f: [a,b] \\to \\mathbb{R} \\) be Riemann integrable. Define
          \\[ F(x) = \\int_a^x f(t) \\, dt \\]

          <p style="margin-top: 1em;">Then \\( F \\) is continuous on \\([a,b]\\). Moreover, if \\( f \\) is continuous at \\( c \\in (a,b) \\), then \\( F \\) is differentiable at \\( c \\) and
          \\[ F'(c) = f(c) \\]</p>
        </div>

        <div class="proof-block">
          <strong>Proof:</strong> For \\( x, x+h \\in [a,b] \\) with \\( h > 0 \\):
          \\[
          \\begin{aligned}
          F(x+h) - F(x) &= \\int_a^{x+h} f(t) \\, dt - \\int_a^x f(t) \\, dt \\\\
          &= \\int_x^{x+h} f(t) \\, dt
          \\end{aligned}
          \\]

          <p style="margin-top: 1em;">Since \\( f \\) is continuous at \\( c \\), for any \\( \\epsilon > 0 \\), there exists \\( \\delta > 0 \\) such that \\( |f(t) - f(c)| < \\epsilon \\) whenever \\( |t - c| < \\delta \\).</p>

          <p>For \\( 0 < h < \\delta \\):
          \\[
          \\left| \\frac{F(c+h) - F(c)}{h} - f(c) \\right| = \\left| \\frac{1}{h} \\int_c^{c+h} f(t) \\, dt - f(c) \\right| = \\left| \\frac{1}{h} \\int_c^{c+h} (f(t) - f(c)) \\, dt \\right|
          \\]</p>

          <p>By the integral inequality:
          \\[
          \\left| \\frac{1}{h} \\int_c^{c+h} (f(t) - f(c)) \\, dt \\right| \\leq \\frac{1}{h} \\int_c^{c+h} |f(t) - f(c)| \\, dt < \\frac{1}{h} \\cdot \\epsilon h = \\epsilon
          \\]
          Therefore \\( F'(c) = f(c) \\). \\( \\square \\)</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (FTC Part II):</strong> Let \\( f: [a,b] \\to \\mathbb{R} \\) be Riemann integrable, and suppose \\( F: [a,b] \\to \\mathbb{R} \\) is continuous on \\([a,b]\\) and differentiable on \\((a,b)\\) with \\( F'(x) = f(x) \\) for all \\( x \\in (a,b) \\).

          <p style="margin-top: 1em;">Then:
          \\[ \\int_a^b f(x) \\, dx = F(b) - F(a) \\]</p>
        </div>

        <div class="proof-block">
          <strong>Proof:</strong> Let \\( P = \\{x_0, x_1, \\ldots, x_n\\} \\) be a partition of \\([a,b]\\). By the Mean Value Theorem, for each \\( i \\), there exists \\( c_i \\in (x_{i-1}, x_i) \\) such that
          \\[ F(x_i) - F(x_{i-1}) = F'(c_i)(x_i - x_{i-1}) = f(c_i)(x_i - x_{i-1}) \\]

          <p style="margin-top: 1em;">Summing over all subintervals:
          \\[
          F(b) - F(a) = \\sum_{i=1}^n (F(x_i) - F(x_{i-1})) = \\sum_{i=1}^n f(c_i)(x_i - x_{i-1})
          \\]
          This is a Riemann sum for \\( f \\). As \\( \\|P\\| \\to 0 \\), this sum converges to \\( \\int_a^b f(x) \\, dx \\). \\( \\square \\)</p>
        </div>

        <h3>Computational Power</h3>

        <p>The FTC transforms integration from a limit of sums into an antiderivative evaluation:</p>

        <div class="definition-block">
          <strong>Example:</strong> Compute \\( \\int_0^\\pi \\sin(x) \\, dx \\).

          <p style="margin-top: 1em;"><em>Solution:</em> Since \\( \\frac{d}{dx}(-\\cos x) = \\sin x \\), we have:
          \\[
          \\int_0^\\pi \\sin(x) \\, dx = [-\\cos x]_0^\\pi = -\\cos(\\pi) - (-\\cos(0)) = -(-1) + 1 = 2
          \\]</p>
        </div>

        <p>This computational miracle—reducing infinite sums to symbolic algebra—is why calculus is so powerful in physics, engineering, and applied mathematics.</p>
      `
    },

    {
      id: 'd15-measure',
      title: 'Lebesgue Measure',
      content: `
        <p>The Riemann integral has limitations: it cannot integrate highly discontinuous functions like the Dirichlet function (1 on rationals, 0 on irrationals). <strong>Measure theory</strong> provides a more robust foundation.</p>

        <h3>σ-Algebras</h3>

        <div class="definition-block">
          <strong>Definition (σ-Algebra):</strong> A <em>σ-algebra</em> on a set \\( X \\) is a collection \\( \\mathcal{A} \\) of subsets of \\( X \\) satisfying:
          <ol>
            <li>\\( \\emptyset \\in \\mathcal{A} \\)</li>
            <li>If \\( A \\in \\mathcal{A} \\), then \\( A^c \\in \\mathcal{A} \\) (closed under complements)</li>
            <li>If \\( A_1, A_2, \\ldots \\in \\mathcal{A} \\), then \\( \\bigcup_{i=1}^\\infty A_i \\in \\mathcal{A} \\) (closed under countable unions)</li>
          </ol>

          <p style="margin-top: 1em;">The pair \\( (X, \\mathcal{A}) \\) is called a <em>measurable space</em>.</p>
        </div>

        <div class="definition-block">
          <strong>Definition (Borel σ-Algebra):</strong> The <em>Borel σ-algebra</em> \\( \\mathcal{B}(\\mathbb{R}) \\) on \\( \\mathbb{R} \\) is the smallest σ-algebra containing all open intervals \\( (a, b) \\).

          <p style="margin-top: 1em;">Elements of \\( \\mathcal{B}(\\mathbb{R}) \\) are called <em>Borel sets</em>. This includes all open sets, closed sets, countable unions and intersections thereof, etc.</p>
        </div>

        <h3>Lebesgue Measure</h3>

        <div class="definition-block">
          <strong>Definition (Measure):</strong> A <em>measure</em> on \\( (X, \\mathcal{A}) \\) is a function \\( \\mu: \\mathcal{A} \\to [0, \\infty] \\) satisfying:
          <ol>
            <li>\\( \\mu(\\emptyset) = 0 \\)</li>
            <li><strong>Countable additivity:</strong> If \\( A_1, A_2, \\ldots \\in \\mathcal{A} \\) are pairwise disjoint, then
            \\[ \\mu\\left(\\bigcup_{i=1}^\\infty A_i\\right) = \\sum_{i=1}^\\infty \\mu(A_i) \\]</li>
          </ol>

          <p style="margin-top: 1em;">The triple \\( (X, \\mathcal{A}, \\mu) \\) is a <em>measure space</em>.</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Lebesgue Measure):</strong> There exists a unique measure \\( m \\) on \\( (\\mathbb{R}, \\mathcal{B}(\\mathbb{R})) \\) such that for any interval \\( [a, b] \\):
          \\[ m([a, b]) = b - a \\]

          <p style="margin-top: 1em;">This is the <em>Lebesgue measure</em>, extending the intuitive notion of "length" to a vast class of sets.</p>
        </div>

        <h3>Measurable Functions</h3>

        <div class="definition-block">
          <strong>Definition (Measurable Function):</strong> A function \\( f: \\mathbb{R} \\to \\mathbb{R} \\) is <em>Borel measurable</em> (or simply <em>measurable</em>) if for every Borel set \\( B \\in \\mathcal{B}(\\mathbb{R}) \\), the preimage
          \\[ f^{-1}(B) = \\{x \\in \\mathbb{R} : f(x) \\in B\\} \\in \\mathcal{B}(\\mathbb{R}) \\]

          <p style="margin-top: 1em;"><strong>Equivalently:</strong> \\( f \\) is measurable if and only if \\( f^{-1}((a, \\infty)) \\) is measurable for every \\( a \\in \\mathbb{R} \\).</p>
        </div>

        <p><strong>Examples:</strong></p>
        <ul>
          <li>Every continuous function is measurable</li>
          <li>The Dirichlet function \\( \\mathbb{1}_\\mathbb{Q}(x) \\) (indicator of rationals) is measurable</li>
          <li>Limits, suprema, and infima of sequences of measurable functions are measurable</li>
        </ul>

        <h3>Properties of Lebesgue Measure</h3>

        <div class="theorem-block">
          <strong>Theorem:</strong>
          <ul style="margin-top: 0.5em;">
            <li><strong>Translation invariance:</strong> \\( m(A + x) = m(A) \\) for any measurable \\( A \\) and \\( x \\in \\mathbb{R} \\)</li>
            <li><strong>Countable sets have measure zero:</strong> \\( m(\\mathbb{Q}) = 0 \\)</li>
            <li><strong>Monotonicity:</strong> If \\( A \\subseteq B \\), then \\( m(A) \\leq m(B) \\)</li>
            <li><strong>Subadditivity:</strong> \\( m\\left(\\bigcup_{i=1}^\\infty A_i\\right) \\leq \\sum_{i=1}^\\infty m(A_i) \\)</li>
          </ul>
        </div>
      `
    },

    {
      id: 'd15-lebesgue',
      title: 'The Lebesgue Integral',
      content: `
        <p>The Lebesgue integral generalizes the Riemann integral by measuring the "size" of the set where the function takes each value, rather than partitioning the domain.</p>

        <h3>Construction via Simple Functions</h3>

        <div class="definition-block">
          <strong>Definition (Simple Function):</strong> A function \\( s: \\mathbb{R} \\to \\mathbb{R} \\) is <em>simple</em> if it takes finitely many values. We can write
          \\[ s = \\sum_{i=1}^n a_i \\mathbb{1}_{A_i} \\]
          where \\( a_i \\in \\mathbb{R} \\) and \\( A_i \\) are measurable sets (\\( \\mathbb{1}_{A_i} \\) is the indicator function).

          <p style="margin-top: 1em;">For a non-negative simple function, the Lebesgue integral is:
          \\[ \\int s \\, dm = \\sum_{i=1}^n a_i \\cdot m(A_i) \\]</p>
        </div>

        <h3>Integration of Non-negative Functions</h3>

        <div class="definition-block">
          <strong>Definition (Lebesgue Integral, Non-negative):</strong> For a non-negative measurable function \\( f: \\mathbb{R} \\to [0, \\infty] \\), define:
          \\[ \\int f \\, dm = \\sup \\left\\{ \\int s \\, dm : 0 \\leq s \\leq f, \\ s \\text{ simple} \\right\\} \\]

          <p style="margin-top: 1em;">This is the supremum over all simple functions bounded above by \\( f \\).</p>
        </div>

        <h3>General Integrable Functions</h3>

        <div class="definition-block">
          <strong>Definition (Lebesgue Integrable):</strong> A measurable function \\( f: \\mathbb{R} \\to \\mathbb{R} \\) is <em>Lebesgue integrable</em> if
          \\[ \\int |f| \\, dm < \\infty \\]

          <p style="margin-top: 1em;">The integral is defined by decomposing into positive and negative parts:
          \\[ f = f^+ - f^- \\quad \\text{where} \\quad f^+ = \\max(f, 0), \\ f^- = \\max(-f, 0) \\]
          \\[ \\int f \\, dm = \\int f^+ \\, dm - \\int f^- \\, dm \\]</p>
        </div>

        <h3>Riemann vs. Lebesgue: Philosophical Difference</h3>

        <div class="definition-block">
          <strong>Riemann Integration:</strong> Partition the <em>domain</em> \\([a, b]\\) into subintervals, sum \\( f(x_i^*) \\Delta x_i \\).
          <p style="margin-top: 0.5em;"><em>Analogy:</em> Counting coins by stacking them in vertical columns.</p>

          <p style="margin-top: 1em;"><strong>Lebesgue Integration:</strong> Partition the <em>range</em> of \\( f \\) into levels \\( y_i \\), measure \\( m(\\{x : f(x) \\approx y_i\\}) \\), sum \\( y_i \\cdot m(\\{x : f(x) \\approx y_i\\}) \\).</p>
          <p style="margin-top: 0.5em;"><em>Analogy:</em> Counting coins by grouping them by denomination (pennies, nickels, etc.).</p>
        </div>

        <h3>Visualization: Horizontal Slicing</h3>
        <p>Toggle between Riemann (vertical rectangles) and Lebesgue (horizontal slicing) perspectives below.</p>

        <div id="lebesgue-viz-container"></div>

        <div class="theorem-block" style="margin-top: 1.5em;">
          <strong>Theorem (Equivalence):</strong> If \\( f \\) is Riemann integrable on \\([a, b]\\), then \\( f \\) is Lebesgue integrable and the two integrals are equal:
          \\[ \\int_a^b f(x) \\, dx \\text{ (Riemann)} = \\int_{[a,b]} f \\, dm \\text{ (Lebesgue)} \\]
        </div>

        <p><strong>Advantages of Lebesgue Integration:</strong></p>
        <ul>
          <li>Integrates more functions (e.g., Dirichlet function: \\( \\int \\mathbb{1}_\\mathbb{Q} \\, dm = 0 \\) since \\( m(\\mathbb{Q}) = 0 \\))</li>
          <li>Superior convergence theorems (Monotone, Dominated Convergence)</li>
          <li>Natural framework for probability (expectation is Lebesgue integral)</li>
          <li>Completion of \\( L^p \\) spaces (Banach and Hilbert spaces)</li>
        </ul>
      `
    },

    {
      id: 'd15-convergence',
      title: 'Convergence Theorems',
      content: `
        <p>Lebesgue integration's true power lies in its <strong>convergence theorems</strong>, which allow interchanging limits and integrals under mild conditions.</p>

        <div class="theorem-block">
          <strong>Theorem (Monotone Convergence Theorem):</strong> Let \\( (f_n) \\) be a sequence of non-negative measurable functions with \\( f_n \\uparrow f \\) (increasing pointwise to \\( f \\)). Then:
          \\[ \\lim_{n \\to \\infty} \\int f_n \\, dm = \\int f \\, dm \\]

          <p style="margin-top: 1em;"><em>Intuition:</em> If functions increase pointwise, their integrals increase to the integral of the limit.</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Dominated Convergence Theorem):</strong> Let \\( (f_n) \\) be a sequence of measurable functions such that \\( f_n \\to f \\) pointwise almost everywhere. Suppose there exists an integrable function \\( g \\) such that
          \\[ |f_n(x)| \\leq g(x) \\text{ for all } n \\text{ and almost all } x \\]

          <p style="margin-top: 1em;">Then \\( f \\) is integrable and:
          \\[ \\lim_{n \\to \\infty} \\int f_n \\, dm = \\int f \\, dm \\]</p>
        </div>

        <div class="proof-block">
          <strong>Significance:</strong> The DCT is perhaps the most important theorem in integration theory. It guarantees that if a sequence of functions converges pointwise and is uniformly bounded by an integrable function, we can pass the limit inside the integral.

          <p style="margin-top: 1em;"><strong>Key Requirement:</strong> The dominating function \\( g \\) must be <em>integrable</em> (not just bounded). This prevents "mass escaping to infinity."</p>
        </div>

        <h3>Applications</h3>

        <div class="definition-block">
          <strong>Example (Differentiating Under the Integral):</strong> Suppose \\( f(x, t) \\) is such that \\( \\frac{\\partial f}{\\partial t} \\) is bounded by an integrable function. Then:
          \\[ \\frac{d}{dt} \\int f(x, t) \\, dm(x) = \\int \\frac{\\partial f}{\\partial t}(x, t) \\, dm(x) \\]

          <p style="margin-top: 1em;"><em>Proof:</em> Apply DCT to \\( \\frac{f(x, t+h) - f(x, t)}{h} \\) as \\( h \\to 0 \\).</p>
        </div>

        <div class="definition-block">
          <strong>Example (Fourier Transform):</strong> The dominated convergence theorem justifies computing the Fourier transform:
          \\[ \\hat{f}(\\xi) = \\int_{-\\infty}^\\infty f(x) e^{-2\\pi i x \\xi} \\, dx \\]
          and shows that if \\( f \\in L^1(\\mathbb{R}) \\), then \\( \\hat{f} \\) is continuous.
        </div>

        <h3>Counterexample: Failure without Domination</h3>

        <div class="definition-block">
          <strong>Example:</strong> Let \\( f_n(x) = n \\mathbb{1}_{[0, 1/n]}(x) \\) on \\([0, 1]\\).

          <p style="margin-top: 1em;">Then \\( f_n(x) \\to 0 \\) pointwise for all \\( x > 0 \\), but:
          \\[ \\int_0^1 f_n(x) \\, dx = n \\cdot \\frac{1}{n} = 1 \\not\\to 0 = \\int_0^1 0 \\, dx \\]

          <p style="margin-top: 0.5em;">The problem: no integrable dominating function exists (the functions "spike" to infinity).</p>
        </div>
      `
    },

    {
      id: 'd15-lp',
      title: 'L^p Spaces',
      content: `
        <p>Lebesgue integration enables the construction of <strong>\\( L^p \\) spaces</strong>, which are complete normed vector spaces of functions.</p>

        <div class="definition-block">
          <strong>Definition (\\( L^p \\) Space):</strong> For \\( 1 \\leq p < \\infty \\), define:
          \\[ L^p(\\mathbb{R}) = \\left\\{ f : \\mathbb{R} \\to \\mathbb{R} \\text{ measurable} : \\int |f|^p \\, dm < \\infty \\right\\} \\]

          <p style="margin-top: 1em;">The <em>\\( L^p \\) norm</em> is:
          \\[ \\|f\\|_p = \\left( \\int |f|^p \\, dm \\right)^{1/p} \\]</p>

          <p style="margin-top: 1em;">For \\( p = \\infty \\):
          \\[ L^\\infty(\\mathbb{R}) = \\{ f : \\mathbb{R} \\to \\mathbb{R} \\text{ measurable} : \\exists M, \\ |f(x)| \\leq M \\text{ a.e.} \\} \\]
          \\[ \\|f\\|_\\infty = \\inf \\{ M : |f(x)| \\leq M \\text{ a.e.} \\} \\]</p>
        </div>

        <p><strong>Note:</strong> Technically, \\( L^p \\) is the space of <em>equivalence classes</em> of functions that agree almost everywhere (functions differing on a set of measure zero are identified).</p>

        <div class="theorem-block">
          <strong>Theorem (Minkowski's Inequality):</strong> For \\( f, g \\in L^p \\):
          \\[ \\|f + g\\|_p \\leq \\|f\\|_p + \\|g\\|_p \\]

          <p style="margin-top: 1em;">This shows \\( \\|\\cdot\\|_p \\) is a norm (satisfies the triangle inequality).</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Hölder's Inequality):</strong> Let \\( 1 \\leq p, q \\leq \\infty \\) with \\( \\frac{1}{p} + \\frac{1}{q} = 1 \\) (\\( p \\) and \\( q \\) are <em>conjugate exponents</em>). If \\( f \\in L^p \\) and \\( g \\in L^q \\), then \\( fg \\in L^1 \\) and:
          \\[ \\int |fg| \\, dm \\leq \\|f\\|_p \\|g\\|_q \\]
        </div>

        <div class="theorem-block">
          <strong>Theorem (Riesz-Fischer):</strong> For \\( 1 \\leq p \\leq \\infty \\), the space \\( L^p(\\mathbb{R}) \\) is <em>complete</em>: every Cauchy sequence in \\( L^p \\) converges to an element of \\( L^p \\).

          <p style="margin-top: 1em;">Thus \\( L^p \\) is a <strong>Banach space</strong>.</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (\\( L^2 \\) is a Hilbert Space):</strong> With the inner product:
          \\[ \\langle f, g \\rangle = \\int f \\overline{g} \\, dm \\]
          \\( L^2(\\mathbb{R}) \\) is a complete inner product space—a <strong>Hilbert space</strong>. This underlies quantum mechanics and Fourier analysis.
        </div>

        <h3>Special Cases</h3>

        <ul>
          <li><strong>\\( L^1 \\):</strong> Integrable functions; used in probability (expectation), Fourier analysis</li>
          <li><strong>\\( L^2 \\):</strong> Square-integrable functions; quantum mechanics, signal processing, functional analysis</li>
          <li><strong>\\( L^\\infty \\):</strong> Essentially bounded functions; control theory, optimization</li>
        </ul>

        <p>The \\( L^p \\) spaces provide the proper framework for modern analysis, PDEs, harmonic analysis, and probability theory.</p>
      `
    },

    {
      id: 'd15-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of integration and measure theory.</p>

        <div class="exercise">
          <div class="exercise-header">Exercise D15.1: Riemann Sum Computation</div>
          <p>Approximate \\( \\int_0^2 x^2 \\, dx \\) using a left Riemann sum with \\( n = 4 \\) subintervals.</p>
          <div id="d15-q1"></div>
        </div>

        <div class="exercise">
          <div class="exercise-header">Exercise D15.2: Fundamental Theorem of Calculus (Part I)</div>
          <p>Order the steps in proving FTC Part I (derivative of integral equals integrand):</p>
          <div id="d15-q2"></div>
        </div>

        <div class="exercise">
          <div class="exercise-header">Exercise D15.3: Lebesgue vs. Riemann Integrability</div>
          <p>Which function is Lebesgue integrable on \\([0,1]\\) but <em>not</em> Riemann integrable?</p>
          <div id="d15-q3"></div>
        </div>

        <div class="exercise">
          <div class="exercise-header">Exercise D15.4: Integration Concepts Hierarchy</div>
          <p>Arrange these integration-related concepts from most basic to most advanced:</p>
          <div id="d15-q4"></div>
        </div>

        <div class="exercise">
          <div class="exercise-header">Exercise D15.5: Dominated Convergence Theorem</div>
          <p>For which sequence can we apply the Dominated Convergence Theorem to compute \\( \\lim_{n\\to\\infty} \\int f_n \\, dm = \\int \\lim f_n \\, dm \\)?</p>
          <div id="d15-q5"></div>
        </div>
      `
    },

    {
      id: 'd15-conclusion',
      title: 'Conclusion',
      content: `
        <p>Integration is the cornerstone of continuous mathematics, transforming infinitesimal contributions into finite totals. From the classical Riemann integral—with its geometric clarity and computational power via the Fundamental Theorem—to the Lebesgue integral's measure-theoretic elegance, integration provides the language for probability, physics, and modern analysis.</p>

        <h3>Key Takeaways</h3>

        <div class="definition-block">
          <ul>
            <li><strong>Riemann Integration:</strong> Limit of sums via domain partitioning; integrates continuous and piecewise continuous functions</li>
            <li><strong>Fundamental Theorem:</strong> The miracle connecting differentiation and integration; enables symbolic computation</li>
            <li><strong>Measure Theory:</strong> σ-algebras and measures provide a rigorous foundation for "size" and "probability"</li>
            <li><strong>Lebesgue Integration:</strong> Range partitioning; integrates vastly more functions; superior convergence properties</li>
            <li><strong>Convergence Theorems:</strong> Monotone and Dominated Convergence enable passing limits through integrals</li>
            <li><strong>\\( L^p \\) Spaces:</strong> Complete normed spaces of functions; foundation for functional analysis and PDEs</li>
          </ul>
        </div>

        <h3>Philosophical Bridge</h3>

        <p>Integration represents <strong>accumulation</strong>—the synthesis of infinite parts into a coherent whole. Measure theory refines this by asking: <em>How do we assign "size" to arbitrary sets?</em> The answer leads to probability theory (where measures become probabilities), information theory (entropy as expected information), and quantum mechanics (\\( L^2 \\) as the space of quantum states).</p>

        <p>The shift from Riemann to Lebesgue parallels a deeper mathematical maturity: from geometric intuition to abstract structure, from concrete computation to general theory. Yet both perspectives remain vital—Riemann for practical calculation, Lebesgue for theoretical power.</p>

        <h3>Looking Forward</h3>

        <p>Integration theory extends far beyond \\( \\mathbb{R} \\):</p>
        <ul>
          <li><strong>Multivariable Integration:</strong> Fubini's theorem, change of variables, differential forms</li>
          <li><strong>Probability Theory:</strong> Expectation, conditional expectation, martingales (Chapter D19)</li>
          <li><strong>Harmonic Analysis:</strong> Fourier series and transforms on \\( L^2 \\)</li>
          <li><strong>Functional Analysis:</strong> Operators on \\( L^p \\) spaces, spectral theory</li>
          <li><strong>Stochastic Calculus:</strong> Itô integral, stochastic differential equations</li>
        </ul>

        <p>Integration is not merely a technique but a <strong>worldview</strong>: the continuous as a limit of the discrete, the infinite as a sum of infinitesimals, and mathematics as the art of making such limiting processes rigorous.</p>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Initialize Riemann sum visualizer
    const riemannContainer = main.querySelector('#riemann-viz-container')
    if (riemannContainer && !riemannContainer.classList.contains('initialized')) {
      riemannContainer.classList.add('initialized')
      initRiemannVisualizer(riemannContainer)
    }

    // Initialize Lebesgue comparison visualizer
    const lebesgueContainer = main.querySelector('#lebesgue-viz-container')
    if (lebesgueContainer && !lebesgueContainer.classList.contains('initialized')) {
      lebesgueContainer.classList.add('initialized')
      initLebesgueVisualizer(lebesgueContainer)
    }

    // Initialize exercises
    initExercises(main)
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.warn('Cleanup error:', e) }
    }
    cleanupFns = []
  }
}

// ========================================
// Riemann Sum Visualizer
// ========================================

function initRiemannVisualizer(container) {
  const controls = document.createElement('div')
  controls.style.cssText = 'margin-bottom: 1em; display: flex; gap: 1em; align-items: center; flex-wrap: wrap;'

  const nLabel = document.createElement('label')
  nLabel.textContent = 'Rectangles: '
  nLabel.style.cssText = 'color: #ccc;'

  const nSlider = document.createElement('input')
  nSlider.type = 'range'
  nSlider.min = '2'
  nSlider.max = '6'
  nSlider.value = '3'
  nSlider.style.cssText = 'width: 200px;'

  const nValue = document.createElement('span')
  nValue.textContent = '8'
  nValue.style.cssText = 'color: #ffaa00; min-width: 30px;'

  const methodLabel = document.createElement('label')
  methodLabel.textContent = 'Method: '
  methodLabel.style.cssText = 'color: #ccc; margin-left: 1em;'

  const methodSelect = document.createElement('select')
  methodSelect.style.cssText = 'background: #222; color: #ffaa00; border: 1px solid #444; padding: 0.25em;'
  methodSelect.innerHTML = `
    <option value="left">Left</option>
    <option value="right">Right</option>
    <option value="mid" selected>Midpoint</option>
  `

  const info = document.createElement('div')
  info.style.cssText = 'color: #aaa; font-size: 0.9em; margin-left: auto;'

  controls.appendChild(nLabel)
  controls.appendChild(nSlider)
  controls.appendChild(nValue)
  controls.appendChild(methodLabel)
  controls.appendChild(methodSelect)
  controls.appendChild(info)
  container.appendChild(controls)

  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })
  cleanupFns.push(cleanup)

  const f = (x) => Math.sin(x) + 0.5 * Math.cos(3 * x) + 1
  const a = 0, b = 2 * Math.PI

  // True integral (computed numerically for reference)
  const trueIntegral = 2 * Math.PI // since average value is 1

  function draw() {
    const n = Math.pow(2, parseInt(nSlider.value))
    nValue.textContent = n

    const method = methodSelect.value

    clearCanvas(ctx, canvas)
    drawGrid(ctx, canvas, { color: '#222' })

    const w = canvas.width, h = canvas.height
    const pad = 60
    const gw = w - 2 * pad, gh = h - 2 * pad

    // Map function domain/range to canvas
    const xMin = a, xMax = b
    const yMin = -0.5, yMax = 3

    const toX = (x) => pad + ((x - xMin) / (xMax - xMin)) * gw
    const toY = (y) => pad + gh - ((y - yMin) / (yMax - yMin)) * gh

    // Draw axes
    ctx.strokeStyle = '#555'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(pad, toY(0))
    ctx.lineTo(w - pad, toY(0))
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(pad, pad)
    ctx.lineTo(pad, h - pad)
    ctx.stroke()

    // Draw function
    ctx.strokeStyle = '#ffaa00'
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let px = 0; px <= gw; px++) {
      const x = xMin + (px / gw) * (xMax - xMin)
      const y = f(x)
      const cx = toX(x)
      const cy = toY(y)
      if (px === 0) ctx.moveTo(cx, cy)
      else ctx.lineTo(cx, cy)
    }
    ctx.stroke()

    // Draw Riemann rectangles
    const dx = (b - a) / n
    let sum = 0

    for (let i = 0; i < n; i++) {
      const x0 = a + i * dx
      const x1 = x0 + dx

      let xi
      if (method === 'left') xi = x0
      else if (method === 'right') xi = x1
      else xi = (x0 + x1) / 2

      const yi = f(xi)
      sum += yi * dx

      const rectX = toX(x0)
      const rectW = toX(x1) - toX(x0)
      const rectH = toY(0) - toY(yi)
      const rectY = toY(yi)

      ctx.fillStyle = withAlpha('#4488ff', 0.3)
      ctx.fillRect(rectX, rectY, rectW, rectH)
      ctx.strokeStyle = '#4488ff'
      ctx.lineWidth = 1
      ctx.strokeRect(rectX, rectY, rectW, rectH)
    }

    // Labels
    ctx.fillStyle = '#aaa'
    ctx.font = '12px monospace'
    ctx.fillText('0', pad - 10, toY(0) + 15)
    ctx.fillText('2π', toX(b) - 10, toY(0) + 15)

    // Info
    const error = Math.abs(sum - trueIntegral)
    info.textContent = `Approx: ${sum.toFixed(4)} | True: ${trueIntegral.toFixed(4)} | Error: ${error.toFixed(4)}`
  }

  nSlider.addEventListener('input', draw)
  methodSelect.addEventListener('change', draw)

  draw()
}

// ========================================
// Lebesgue Comparison Visualizer
// ========================================

function initLebesgueVisualizer(container) {
  const controls = document.createElement('div')
  controls.style.cssText = 'margin-bottom: 1em; display: flex; gap: 1em; align-items: center;'

  const modeLabel = document.createElement('label')
  modeLabel.textContent = 'View: '
  modeLabel.style.cssText = 'color: #ccc;'

  const modeSelect = document.createElement('select')
  modeSelect.style.cssText = 'background: #222; color: #ffaa00; border: 1px solid #444; padding: 0.25em;'
  modeSelect.innerHTML = `
    <option value="riemann" selected>Riemann (Vertical Slicing)</option>
    <option value="lebesgue">Lebesgue (Horizontal Slicing)</option>
  `

  controls.appendChild(modeLabel)
  controls.appendChild(modeSelect)
  container.appendChild(controls)

  const { canvas, ctx, cleanup } = createCanvas(container, { height: 380 })
  cleanupFns.push(cleanup)

  const f = (x) => 0.5 + 0.8 * Math.sin(x * 2) + 0.3 * Math.cos(x * 5)
  const a = 0, b = Math.PI

  function draw() {
    const mode = modeSelect.value

    clearCanvas(ctx, canvas)
    drawGrid(ctx, canvas, { color: '#222' })

    const w = canvas.width, h = canvas.height
    const pad = 60
    const gw = w - 2 * pad, gh = h - 2 * pad

    const xMin = a, xMax = b
    const yMin = -0.5, yMax = 2

    const toX = (x) => pad + ((x - xMin) / (xMax - xMin)) * gw
    const toY = (y) => pad + gh - ((y - yMin) / (yMax - yMin)) * gh

    // Axes
    ctx.strokeStyle = '#555'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(pad, toY(0))
    ctx.lineTo(w - pad, toY(0))
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(pad, pad)
    ctx.lineTo(pad, h - pad)
    ctx.stroke()

    if (mode === 'riemann') {
      // Vertical rectangles (Riemann)
      const n = 12
      const dx = (b - a) / n

      for (let i = 0; i < n; i++) {
        const x0 = a + i * dx
        const x1 = x0 + dx
        const xi = (x0 + x1) / 2
        const yi = f(xi)

        const rectX = toX(x0)
        const rectW = toX(x1) - toX(x0)
        const rectH = toY(0) - toY(yi)
        const rectY = toY(yi)

        ctx.fillStyle = withAlpha('#4488ff', 0.3)
        ctx.fillRect(rectX, rectY, rectW, rectH)
        ctx.strokeStyle = '#4488ff'
        ctx.lineWidth = 1
        ctx.strokeRect(rectX, rectY, rectW, rectH)
      }

      // Draw function on top
      ctx.strokeStyle = '#ffaa00'
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let px = 0; px <= gw; px++) {
        const x = xMin + (px / gw) * (xMax - xMin)
        const y = f(x)
        const cx = toX(x)
        const cy = toY(y)
        if (px === 0) ctx.moveTo(cx, cy)
        else ctx.lineTo(cx, cy)
      }
      ctx.stroke()

      ctx.fillStyle = '#aaa'
      ctx.font = '14px sans-serif'
      ctx.fillText('Riemann: Partition domain [a,b], sum f(xᵢ*)Δx', pad, pad - 20)

    } else {
      // Horizontal slicing (Lebesgue-style illustration)
      const nLevels = 10
      const yMax_f = 2
      const dy = yMax_f / nLevels

      // For each level y, find the measure of {x : f(x) >= y}
      for (let i = 0; i < nLevels; i++) {
        const y0 = i * dy
        const y1 = (i + 1) * dy
        const yMid = (y0 + y1) / 2

        // Find x-intervals where f(x) >= yMid
        const intervals = []
        const samples = 200
        let inInterval = false
        let start = a

        for (let j = 0; j <= samples; j++) {
          const x = a + (j / samples) * (b - a)
          const fx = f(x)

          if (fx >= yMid && !inInterval) {
            start = x
            inInterval = true
          } else if (fx < yMid && inInterval) {
            intervals.push([start, x])
            inInterval = false
          }
        }
        if (inInterval) intervals.push([start, b])

        // Draw horizontal strips
        for (const [xs, xe] of intervals) {
          const rectX = toX(xs)
          const rectW = toX(xe) - toX(xs)
          const rectY = toY(y1)
          const rectH = toY(y0) - toY(y1)

          ctx.fillStyle = withAlpha('#44ff88', 0.3)
          ctx.fillRect(rectX, rectY, rectW, rectH)
          ctx.strokeStyle = '#44ff88'
          ctx.lineWidth = 1
          ctx.strokeRect(rectX, rectY, rectW, rectH)
        }
      }

      // Draw function on top
      ctx.strokeStyle = '#ffaa00'
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let px = 0; px <= gw; px++) {
        const x = xMin + (px / gw) * (xMax - xMin)
        const y = f(x)
        const cx = toX(x)
        const cy = toY(y)
        if (px === 0) ctx.moveTo(cx, cy)
        else ctx.lineTo(cx, cy)
      }
      ctx.stroke()

      ctx.fillStyle = '#aaa'
      ctx.font = '14px sans-serif'
      ctx.fillText('Lebesgue: Partition range, measure {x : f(x) ≈ y}, sum y·m({x : f(x) ≈ y})', pad, pad - 20)
    }
  }

  modeSelect.addEventListener('change', draw)
  draw()
}

// ========================================
// Exercises
// ========================================

function initExercises(main) {
  // Exercise 1: Multiple-choice
  const q1 = main.querySelector('#d15-q1')
  if (q1 && !q1.classList.contains('initialized')) {
    q1.classList.add('initialized')
    q1.innerHTML = `
      <div style="margin: 1em 0;">
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q1" value="a"> (a) 3.5
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q1" value="b"> (b) 3.75
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q1" value="c"> (c) 4.0
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q1" value="d"> (d) 4.25
        </label>
      </div>
      <button class="check-btn" style="margin-top: 0.5em;">Check Answer</button>
      <div class="feedback" style="margin-top: 0.5em; min-height: 1.5em;"></div>
    `

    const btn = q1.querySelector('.check-btn')
    const feedback = q1.querySelector('.feedback')

    btn.addEventListener('click', () => {
      const selected = q1.querySelector('input[name="d15q1"]:checked')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff4444;">Please select an answer.</span>'
        return
      }

      if (selected.value === 'b') {
        feedback.innerHTML = '<span style="color: #44ff44;">Correct! Left sum: (0² + 0.5² + 1² + 1.5²)·0.5 = (0 + 0.25 + 1 + 2.25)·0.5 = 3.75</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. For left Riemann sum with n=4: Δx = 0.5, evaluate at x = 0, 0.5, 1, 1.5.</span>'
      }
    })
  }

  // Exercise 2: Proof-step ordering (drag-drop simulation)
  const q2 = main.querySelector('#d15-q2')
  if (q2 && !q2.classList.contains('initialized')) {
    q2.classList.add('initialized')

    const steps = [
      { id: 1, text: 'Define F(x) = ∫ₐˣ f(t) dt' },
      { id: 2, text: 'Compute F(x+h) - F(x) = ∫ₓˣ⁺ʰ f(t) dt' },
      { id: 3, text: 'Use continuity of f to bound |f(t) - f(x)| < ε for |t - x| < δ' },
      { id: 4, text: 'Show |F(x+h) - F(x))/h - f(x)| < ε for small h' },
      { id: 5, text: 'Conclude F\'(x) = f(x)' }
    ]

    const shuffled = [...steps].sort(() => Math.random() - 0.5)

    q2.innerHTML = `
      <p style="color: #aaa; margin-bottom: 0.5em;">Arrange in correct order (click to select, then use buttons):</p>
      <div class="step-list" style="margin: 1em 0;"></div>
      <button class="check-btn" style="margin-top: 0.5em;">Check Order</button>
      <div class="feedback" style="margin-top: 0.5em; min-height: 1.5em;"></div>
    `

    const list = q2.querySelector('.step-list')
    shuffled.forEach((step, idx) => {
      const div = document.createElement('div')
      div.textContent = `${idx + 1}. ${step.text}`
      div.dataset.id = step.id
      div.style.cssText = 'padding: 0.5em; margin: 0.25em 0; background: #222; border: 1px solid #444; cursor: pointer; color: #ccc;'
      div.addEventListener('click', () => {
        if (div.classList.contains('selected')) {
          div.classList.remove('selected')
          div.style.background = '#222'
        } else {
          div.classList.add('selected')
          div.style.background = '#334455'
        }
      })
      list.appendChild(div)
    })

    const btn = q2.querySelector('.check-btn')
    const feedback = q2.querySelector('.feedback')

    btn.addEventListener('click', () => {
      const divs = Array.from(list.children)
      const order = divs.map(d => parseInt(d.dataset.id))
      const correct = order.every((id, idx) => id === idx + 1)

      if (correct) {
        feedback.innerHTML = '<span style="color: #44ff44;">Correct! This is the logical flow of the proof.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. Think about the logical progression: define F, compute difference quotient, use continuity, bound error, conclude.</span>'
      }
    })
  }

  // Exercise 3: Multiple-choice
  const q3 = main.querySelector('#d15-q3')
  if (q3 && !q3.classList.contains('initialized')) {
    q3.classList.add('initialized')
    q3.innerHTML = `
      <div style="margin: 1em 0;">
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q3" value="a"> (a) f(x) = x²
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q3" value="b"> (b) f(x) = 1/x on (0,1]
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q3" value="c"> (c) f(x) = 𝟙ℚ(x) (indicator of rationals)
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q3" value="d"> (d) f(x) = |x|
        </label>
      </div>
      <button class="check-btn" style="margin-top: 0.5em;">Check Answer</button>
      <div class="feedback" style="margin-top: 0.5em; min-height: 1.5em;"></div>
    `

    const btn = q3.querySelector('.check-btn')
    const feedback = q3.querySelector('.feedback')

    btn.addEventListener('click', () => {
      const selected = q3.querySelector('input[name="d15q3"]:checked')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff4444;">Please select an answer.</span>'
        return
      }

      if (selected.value === 'c') {
        feedback.innerHTML = '<span style="color: #44ff44;">Correct! 𝟙ℚ is not Riemann integrable (discontinuous everywhere) but is Lebesgue integrable with ∫ 𝟙ℚ dm = 0 since m(ℚ) = 0.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. Look for a function that is discontinuous everywhere but has measure-zero discontinuities.</span>'
      }
    })
  }

  // Exercise 4: Ordering concepts
  const q4 = main.querySelector('#d15-q4')
  if (q4 && !q4.classList.contains('initialized')) {
    q4.classList.add('initialized')

    const concepts = [
      { id: 1, text: 'Riemann sum', order: 1 },
      { id: 2, text: 'Riemann integral', order: 2 },
      { id: 3, text: 'Lebesgue measure', order: 3 },
      { id: 4, text: 'Lebesgue integral', order: 4 },
      { id: 5, text: 'Lᵖ spaces', order: 5 }
    ]

    const shuffled = [...concepts].sort(() => Math.random() - 0.5)

    q4.innerHTML = `
      <p style="color: #aaa; margin-bottom: 0.5em;">Order from basic to advanced:</p>
      <div class="concept-list" style="margin: 1em 0;"></div>
      <button class="check-btn" style="margin-top: 0.5em;">Check Order</button>
      <div class="feedback" style="margin-top: 0.5em; min-height: 1.5em;"></div>
    `

    const list = q4.querySelector('.concept-list')
    shuffled.forEach((concept, idx) => {
      const div = document.createElement('div')
      div.textContent = `${idx + 1}. ${concept.text}`
      div.dataset.order = concept.order
      div.style.cssText = 'padding: 0.5em; margin: 0.25em 0; background: #222; border: 1px solid #444; color: #ccc;'
      list.appendChild(div)
    })

    const btn = q4.querySelector('.check-btn')
    const feedback = q4.querySelector('.feedback')

    btn.addEventListener('click', () => {
      const divs = Array.from(list.children)
      const order = divs.map(d => parseInt(d.dataset.order))
      const correct = order.every((o, idx) => o === idx + 1)

      if (correct) {
        feedback.innerHTML = '<span style="color: #44ff44;">Correct! This reflects the historical and logical development of integration theory.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. Think: approximation → classical integral → measure theory → modern integral → function spaces.</span>'
      }
    })
  }

  // Exercise 5: Multiple-choice
  const q5 = main.querySelector('#d15-q5')
  if (q5 && !q5.classList.contains('initialized')) {
    q5.classList.add('initialized')
    q5.innerHTML = `
      <div style="margin: 1em 0;">
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q5" value="a"> (a) fₙ(x) = n·𝟙[0,1/n](x), converges to 0
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q5" value="b"> (b) fₙ(x) = (sin(nx))/n on [0,π], converges to 0, |fₙ| ≤ 1/n ≤ 1
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q5" value="c"> (c) fₙ(x) = n²x^n on [0,1], converges pointwise to 0 for x < 1
        </label>
        <label style="display: block; margin: 0.5em 0; color: #ccc;">
          <input type="radio" name="d15q5" value="d"> (d) fₙ(x) = 𝟙[n,n+1](x), converges to 0
        </label>
      </div>
      <button class="check-btn" style="margin-top: 0.5em;">Check Answer</button>
      <div class="feedback" style="margin-top: 0.5em; min-height: 1.5em;"></div>
    `

    const btn = q5.querySelector('.check-btn')
    const feedback = q5.querySelector('.feedback')

    btn.addEventListener('click', () => {
      const selected = q5.querySelector('input[name="d15q5"]:checked')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff4444;">Please select an answer.</span>'
        return
      }

      if (selected.value === 'b') {
        feedback.innerHTML = '<span style="color: #44ff44;">Correct! fₙ → 0 pointwise, and |fₙ(x)| ≤ 1/n ≤ 1 for all n. The constant function g(x) = 1 is integrable on [0,π] and dominates the sequence.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. DCT requires: pointwise convergence + integrable dominating function. Check if each sequence satisfies both conditions.</span>'
      }
    })
  }
}

export default chapter
