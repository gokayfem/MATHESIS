import { createCanvas, clearCanvas, drawGrid, drawFunctionGraph, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd14',
  title: 'The Continuous',
  subtitle: 'Continuity & Differentiation',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d14.png',

  sections: [
    {
      type: 'content',
      title: 'The Epsilon-Delta Definition',
      content: `
        <p>Continuity formalizes the intuition that a function has "no sudden jumps" — small changes in input produce small changes in output. The precise definition uses the language of limits.</p>

        <div class="definition-block">
          <strong>Definition (Continuity at a Point):</strong>
          <p>A function \\( f: \\mathbb{R} \\to \\mathbb{R} \\) is <em>continuous at</em> \\( c \\) if for every \\( \\varepsilon > 0 \\), there exists \\( \\delta > 0 \\) such that:</p>
          <p class="center">\\( |x - c| < \\delta \\implies |f(x) - f(c)| < \\varepsilon \\)</p>
        </div>

        <p>This says: no matter how tight a band we draw around \\( f(c) \\) (the \\( \\varepsilon \\)-band), we can always find a sufficiently small neighborhood around \\( c \\) (the \\( \\delta \\)-band) so that the function stays within the \\( \\varepsilon \\)-band.</p>

        <h4>Example: \\( f(x) = x^2 \\) at \\( c = 2 \\)</h4>
        <p>We want \\( |f(x) - f(2)| = |x^2 - 4| < \\varepsilon \\) whenever \\( |x - 2| < \\delta \\).</p>
        <p>Factor: \\( |x^2 - 4| = |x - 2||x + 2| \\). If \\( |x - 2| < 1 \\), then \\( |x + 2| < 5 \\). So if \\( |x - 2| < \\delta = \\min(1, \\varepsilon/5) \\), we get:</p>
        <p class="center">\\( |x^2 - 4| = |x - 2||x + 2| < \\delta \\cdot 5 \\leq \\varepsilon \\)</p>

        <div class="definition-block">
          <strong>Definition (Uniform Continuity):</strong>
          <p>A function \\( f \\) is <em>uniformly continuous</em> on a set \\( A \\) if for every \\( \\varepsilon > 0 \\), there exists \\( \\delta > 0 \\) such that for <em>all</em> \\( x, y \\in A \\):</p>
          <p class="center">\\( |x - y| < \\delta \\implies |f(x) - f(y)| < \\varepsilon \\)</p>
          <p>The key difference: the same \\( \\delta \\) works everywhere, not just at a single point.</p>
        </div>

        <p><strong>Example:</strong> \\( f(x) = x^2 \\) is continuous everywhere but <em>not</em> uniformly continuous on \\( \\mathbb{R} \\) (the required \\( \\delta \\) must shrink as \\( x \\) grows). However, \\( f(x) = x^2 \\) <em>is</em> uniformly continuous on any bounded interval \\([a, b]\\).</p>
      `
    },

    {
      type: 'visual',
      title: 'Epsilon-Delta Explorer',
      content: `
        <p>Explore the \\( \\varepsilon \\)-\\( \\delta \\) definition interactively. Select a function, click a point \\( c \\), and adjust \\( \\varepsilon \\) to see the corresponding \\( \\delta \\).</p>
        <div id="epsilon-delta-vis"></div>
        <div style="margin-top: 1rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
          <label>Function:
            <select id="func-select" style="margin-left: 0.5rem; padding: 0.25rem;">
              <option value="quad">f(x) = x²</option>
              <option value="sin">f(x) = sin(x)</option>
              <option value="abs">f(x) = |x|</option>
              <option value="step">f(x) = step(x)</option>
            </select>
          </label>
          <label>ε:
            <input type="range" id="epsilon-slider" min="0.1" max="2" step="0.1" value="0.5" style="margin-left: 0.5rem; width: 120px;">
            <span id="epsilon-val" style="margin-left: 0.5rem;">0.5</span>
          </label>
        </div>
        <p style="margin-top: 0.5rem; font-size: 0.9rem; opacity: 0.8;"><strong>Instructions:</strong> Click on the graph to choose a point \\( c \\). The yellow band shows \\( \\varepsilon \\); the blue band shows the computed \\( \\delta \\).</p>
      `
    },

    {
      type: 'content',
      title: 'The Intermediate Value Theorem',
      content: `
        <p>One of the most powerful consequences of continuity is the Intermediate Value Theorem, which guarantees that continuous functions take on all intermediate values.</p>

        <div class="theorem-block">
          <strong>Theorem (Intermediate Value Theorem):</strong>
          <p>Let \\( f: [a, b] \\to \\mathbb{R} \\) be continuous. If \\( f(a) \\neq f(b) \\), then for every \\( y \\) strictly between \\( f(a) \\) and \\( f(b) \\), there exists \\( c \\in (a, b) \\) such that \\( f(c) = y \\).</p>
        </div>

        <div class="proof-block">
          <strong>Proof Sketch:</strong>
          <p>Without loss of generality, assume \\( f(a) < y < f(b) \\). Define:</p>
          <p class="center">\\( S = \\{ x \\in [a, b] : f(x) < y \\} \\)</p>
          <p>\\( S \\) is nonempty (contains \\( a \\)) and bounded above by \\( b \\). Let \\( c = \\sup S \\). By continuity, \\( f(c) = y \\). (If \\( f(c) < y \\), continuity gives \\( f(x) < y \\) for \\( x \\) slightly larger than \\( c \\), contradicting \\( c = \\sup S \\). If \\( f(c) > y \\), continuity gives \\( f(x) > y \\) for \\( x \\) slightly less than \\( c \\), also a contradiction.)</p>
        </div>

        <h4>Applications</h4>
        <p><strong>Root Finding:</strong> To show \\( x^3 - x - 1 = 0 \\) has a solution in \\([1, 2]\\), note \\( f(1) = -1 < 0 \\) and \\( f(2) = 5 > 0 \\). By IVT, \\( f(c) = 0 \\) for some \\( c \\in (1, 2) \\).</p>
        <p><strong>Fixed Points:</strong> If \\( g: [0, 1] \\to [0, 1] \\) is continuous, then \\( g \\) has a fixed point. (Consider \\( f(x) = g(x) - x \\); then \\( f(0) \\geq 0 \\) and \\( f(1) \\leq 0 \\), so \\( f(c) = 0 \\) for some \\( c \\).)</p>
      `
    },

    {
      type: 'content',
      title: 'The Extreme Value Theorem',
      content: `
        <p>Continuous functions on closed, bounded intervals attain their maximum and minimum values — they don't just approach them asymptotically.</p>

        <div class="theorem-block">
          <strong>Theorem (Extreme Value Theorem):</strong>
          <p>If \\( f: [a, b] \\to \\mathbb{R} \\) is continuous, then \\( f \\) attains a maximum and a minimum on \\([a, b]\\). That is, there exist \\( c, d \\in [a, b] \\) such that:</p>
          <p class="center">\\( f(c) \\leq f(x) \\leq f(d) \\quad \\text{for all } x \\in [a, b] \\)</p>
        </div>

        <div class="proof-block">
          <strong>Proof Sketch:</strong>
          <p>The image \\( f([a, b]) \\) is bounded (by continuity and compactness of \\([a, b]\\)). Let \\( M = \\sup f([a, b]) \\). We claim \\( M \\) is attained. If not, \\( g(x) = \\frac{1}{M - f(x)} \\) would be continuous on \\([a, b]\\) and unbounded, contradicting boundedness. Hence there exists \\( d \\in [a, b] \\) with \\( f(d) = M \\). The minimum is similar.</p>
        </div>

        <p><strong>Counterexample without Compactness:</strong> \\( f(x) = x \\) on \\((0, 1)\\) is continuous but has no maximum (it approaches 1 but never reaches it).</p>

        <h4>Consequences</h4>
        <p>The Extreme Value Theorem is essential in optimization: it guarantees that continuous objective functions on compact domains have optimal solutions. This underpins much of calculus and real-world problem solving.</p>
      `
    },

    {
      type: 'content',
      title: 'Differentiation',
      content: `
        <p>The derivative measures the instantaneous rate of change of a function — the slope of the tangent line at a point.</p>

        <div class="definition-block">
          <strong>Definition (Derivative):</strong>
          <p>The <em>derivative</em> of \\( f \\) at \\( x \\) is:</p>
          <p class="center">\\( f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} \\)</p>
          <p>provided this limit exists. If it exists, we say \\( f \\) is <em>differentiable</em> at \\( x \\).</p>
        </div>

        <h4>Examples</h4>
        <p><strong>Power Rule:</strong> For \\( f(x) = x^n \\), we have \\( f'(x) = n x^{n-1} \\).</p>
        <p class="center">\\( \\frac{(x+h)^n - x^n}{h} = \\frac{x^n + n x^{n-1} h + O(h^2) - x^n}{h} = n x^{n-1} + O(h) \\to n x^{n-1} \\)</p>

        <p><strong>Exponential:</strong> For \\( f(x) = e^x \\), we have \\( f'(x) = e^x \\).</p>
        <p class="center">\\( \\frac{e^{x+h} - e^x}{h} = e^x \\frac{e^h - 1}{h} \\to e^x \\cdot 1 = e^x \\)</p>

        <div class="theorem-block">
          <strong>Theorem:</strong>
          <p>If \\( f \\) is differentiable at \\( x \\), then \\( f \\) is continuous at \\( x \\).</p>
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          <p>Write \\( f(x + h) - f(x) = \\frac{f(x+h) - f(x)}{h} \\cdot h \\). As \\( h \\to 0 \\), the fraction approaches \\( f'(x) \\), so the product approaches \\( f'(x) \\cdot 0 = 0 \\). Hence \\( f(x + h) \\to f(x) \\).</p>
        </div>

        <p><strong>Note:</strong> The converse is false: \\( f(x) = |x| \\) is continuous at \\( 0 \\) but not differentiable (left and right derivatives differ).</p>
      `
    },

    {
      type: 'content',
      title: 'The Mean Value Theorem',
      content: `
        <p>The Mean Value Theorem is one of the most important results in calculus, linking the average rate of change to the instantaneous rate of change.</p>

        <div class="theorem-block">
          <strong>Theorem (Mean Value Theorem):</strong>
          <p>If \\( f: [a, b] \\to \\mathbb{R} \\) is continuous on \\([a, b]\\) and differentiable on \\((a, b)\\), then there exists \\( c \\in (a, b) \\) such that:</p>
          <p class="center">\\( f'(c) = \\frac{f(b) - f(a)}{b - a} \\)</p>
        </div>

        <div class="proof-block">
          <strong>Proof Sketch:</strong>
          <p>Consider the auxiliary function:</p>
          <p class="center">\\( g(x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a}(x - a) \\)</p>
          <p>This is the difference between \\( f \\) and the secant line. Note \\( g(a) = g(b) = 0 \\). By Rolle's Theorem (a special case where \\( f(a) = f(b) \\)), there exists \\( c \\in (a, b) \\) with \\( g'(c) = 0 \\). Computing \\( g'(c) \\) gives the result.</p>
        </div>

        <h4>Consequences</h4>
        <p><strong>Constant Functions:</strong> If \\( f'(x) = 0 \\) for all \\( x \\in (a, b) \\), then \\( f \\) is constant. (For any \\( x_1, x_2 \\), MVT gives \\( f(x_2) - f(x_1) = f'(c)(x_2 - x_1) = 0 \\).)</p>
        <p><strong>Monotonicity:</strong> If \\( f'(x) > 0 \\) on \\((a, b)\\), then \\( f \\) is strictly increasing. (MVT gives \\( f(x_2) - f(x_1) = f'(c)(x_2 - x_1) > 0 \\) for \\( x_2 > x_1 \\).)</p>
        <p><strong>L'Hôpital's Rule:</strong> For indeterminate forms \\( 0/0 \\) or \\( \\infty/\\infty \\), we have:</p>
        <p class="center">\\( \\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)} \\)</p>
      `
    },

    {
      type: 'content',
      title: 'Taylor\'s Theorem',
      content: `
        <p>Taylor's Theorem approximates smooth functions by polynomials, with a precise error bound. It is the foundation of numerical analysis and asymptotic methods.</p>

        <div class="theorem-block">
          <strong>Theorem (Taylor's Theorem with Lagrange Remainder):</strong>
          <p>If \\( f \\) is \\( (n+1) \\)-times differentiable on an interval containing \\( a \\) and \\( x \\), then:</p>
          <p class="center">\\( f(x) = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2 + \\cdots + \\frac{f^{(n)}(a)}{n!}(x - a)^n + R_n(x) \\)</p>
          <p>where the remainder is:</p>
          <p class="center">\\( R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1} \\)</p>
          <p>for some \\( c \\) between \\( a \\) and \\( x \\).</p>
        </div>

        <h4>Example: \\( e^x \\) at \\( a = 0 \\)</h4>
        <p>Since \\( f^{(k)}(x) = e^x \\) for all \\( k \\), we have \\( f^{(k)}(0) = 1 \\). The Taylor polynomial is:</p>
        <p class="center">\\( P_n(x) = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots + \\frac{x^n}{n!} \\)</p>
        <p>The remainder satisfies \\( |R_n(x)| = \\frac{e^c}{(n+1)!} |x|^{n+1} \\leq \\frac{e^{|x|}}{(n+1)!} |x|^{n+1} \\to 0 \\) as \\( n \\to \\infty \\). Thus:</p>
        <p class="center">\\( e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!} \\)</p>

        <h4>Example: \\( \\sin(x) \\) at \\( a = 0 \\)</h4>
        <p>The derivatives cycle: \\( \\sin(x), \\cos(x), -\\sin(x), -\\cos(x), \\ldots \\). At \\( x = 0 \\): \\( 0, 1, 0, -1, \\ldots \\). Hence:</p>
        <p class="center">\\( \\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\cdots = \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k+1}}{(2k+1)!} \\)</p>

        <div class="definition-block">
          <strong>Taylor Series:</strong>
          <p>If \\( R_n(x) \\to 0 \\) as \\( n \\to \\infty \\), the Taylor polynomial converges to \\( f(x) \\), and we write:</p>
          <p class="center">\\( f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(a)}{k!}(x - a)^k \\)</p>
          <p>This infinite series is called the <em>Taylor series</em> of \\( f \\) at \\( a \\) (or <em>Maclaurin series</em> if \\( a = 0 \\)).</p>
        </div>

        <p><strong>Applications:</strong> Taylor series enable us to compute transcendental functions (\\( e^x, \\sin(x), \\log(x) \\)), approximate solutions to differential equations, and analyze asymptotic behavior.</p>
      `
    },

    {
      type: 'exercise',
      title: 'Exercise 1: Epsilon-Delta Definition',
      id: 'd14-q1',
      question: 'Let \\( f(x) = 3x + 2 \\). To prove \\( f \\) is continuous at \\( c = 1 \\) using the \\( \\varepsilon \\)-\\( \\delta \\) definition, which \\( \\delta \\) should we choose for a given \\( \\varepsilon > 0 \\)?',
      choices: [
        '\\( \\delta = \\varepsilon \\)',
        '\\( \\delta = \\varepsilon / 3 \\)',
        '\\( \\delta = 3\\varepsilon \\)',
        '\\( \\delta = \\varepsilon / 2 \\)'
      ],
      correctIndex: 1,
      explanation: 'We have \\( |f(x) - f(1)| = |3x + 2 - 5| = 3|x - 1| \\). To ensure \\( 3|x - 1| < \\varepsilon \\), we need \\( |x - 1| < \\varepsilon / 3 \\), so \\( \\delta = \\varepsilon / 3 \\).'
    },

    {
      type: 'exercise',
      title: 'Exercise 2: Proving Continuity',
      id: 'd14-q2',
      question: 'Complete the proof that \\( f(x) = x^2 \\) is continuous at \\( x = 2 \\). Arrange the steps in order:',
      mode: 'proof-steps',
      steps: [
        'Given \\( \\varepsilon > 0 \\), choose \\( \\delta = \\min(1, \\varepsilon / 5) \\).',
        'Assume \\( |x - 2| < \\delta \\). Then \\( |x - 2| < 1 \\), so \\( 1 < x < 3 \\).',
        'Thus \\( |x + 2| < 5 \\).',
        'Compute \\( |f(x) - f(2)| = |x^2 - 4| = |x - 2||x + 2| < \\delta \\cdot 5 \\).',
        'Since \\( \\delta \\leq \\varepsilon / 5 \\), we have \\( \\delta \\cdot 5 \\leq \\varepsilon \\).',
        'Therefore \\( |f(x) - f(2)| < \\varepsilon \\), as required.'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      explanation: 'The proof follows the standard \\( \\varepsilon \\)-\\( \\delta \\) strategy: bound \\( |x + 2| \\) using a preliminary \\( \\delta = 1 \\), then refine \\( \\delta \\) to ensure the product is less than \\( \\varepsilon \\).'
    },

    {
      type: 'exercise',
      title: 'Exercise 3: Intermediate Value Theorem',
      id: 'd14-q3',
      question: 'Consider \\( f(x) = x^3 - 2x - 5 \\). Which interval guarantees a root by the Intermediate Value Theorem?',
      choices: [
        '\\([0, 1]\\)',
        '\\([1, 2]\\)',
        '\\([2, 3]\\)',
        '\\([3, 4]\\)'
      ],
      correctIndex: 2,
      explanation: 'Compute: \\( f(2) = 8 - 4 - 5 = -1 < 0 \\) and \\( f(3) = 27 - 6 - 5 = 16 > 0 \\). Since \\( f \\) is continuous and changes sign on \\([2, 3]\\), the IVT guarantees a root in this interval.'
    },

    {
      type: 'exercise',
      title: 'Exercise 4: Matching Theorems',
      id: 'd14-q4',
      question: 'Match each theorem to its key requirement:',
      mode: 'matching',
      pairs: [
        { left: 'Intermediate Value Theorem', right: 'Continuity on [a, b]' },
        { left: 'Extreme Value Theorem', right: 'Closed and bounded interval' },
        { left: 'Mean Value Theorem', right: 'Differentiability on (a, b)' },
        { left: 'Rolle\'s Theorem', right: 'f(a) = f(b)' }
      ],
      explanation: 'Each theorem has specific hypotheses: IVT needs continuity on a closed interval, EVT needs compactness, MVT needs differentiability on the open interval, and Rolle\'s Theorem additionally requires equal endpoint values.'
    },

    {
      type: 'exercise',
      title: 'Exercise 5: Taylor Polynomial',
      id: 'd14-q5',
      question: 'What is the degree-3 Taylor polynomial for \\( f(x) = \\cos(x) \\) centered at \\( a = 0 \\)?',
      choices: [
        '\\( 1 - \\frac{x^2}{2} \\)',
        '\\( 1 - \\frac{x^2}{2} + \\frac{x^3}{6} \\)',
        '\\( 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} \\)',
        '\\( x - \\frac{x^3}{3!} \\)'
      ],
      correctIndex: 0,
      explanation: 'The derivatives of \\( \\cos(x) \\) at \\( x = 0 \\) are: \\( f(0) = 1, f\'(0) = 0, f\'\'(0) = -1, f\'\'\'(0) = 0 \\). Thus \\( P_3(x) = 1 - \\frac{x^2}{2} \\) (the \\( x^3 \\) term has zero coefficient).'
    },

    {
      type: 'bridge',
      content: `
        <p>Continuity captures the essence of "no sudden jumps" — the mathematical guarantee that small changes in input produce small changes in output. This property underpins the predictability of physical laws, the convergence of numerical algorithms, and the existence of optimal solutions.</p>
        <p>Differentiation extends this by measuring how functions change, turning geometry into algebra. The derivative transforms questions about tangent lines into questions about limits, enabling us to solve optimization problems, model motion, and approximate complex functions with polynomials.</p>
        <p>Together, continuity and differentiation form the bedrock of calculus — the language in which the laws of nature are written.</p>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Epsilon-Delta Visualization
    const container = main.querySelector('#epsilon-delta-vis')
    if (container) {
      const funcSelect = main.querySelector('#func-select')
      const epsilonSlider = main.querySelector('#epsilon-slider')
      const epsilonVal = main.querySelector('#epsilon-val')

      const { canvas, ctx } = createCanvas(container, { height: 420 })
      const w = canvas.width
      const h = canvas.height

      let selectedFunc = 'quad'
      let epsilon = 0.5
      let clickedC = null
      let clickedY = null

      // Function definitions
      const functions = {
        quad: {
          fn: x => x * x,
          label: 'f(x) = x²',
          domain: [-3, 3],
          range: [0, 9]
        },
        sin: {
          fn: x => Math.sin(x),
          label: 'f(x) = sin(x)',
          domain: [-Math.PI, Math.PI],
          range: [-1.5, 1.5]
        },
        abs: {
          fn: x => Math.abs(x),
          label: 'f(x) = |x|',
          domain: [-3, 3],
          range: [0, 3]
        },
        step: {
          fn: x => (x >= 0 ? 1 : -1),
          label: 'f(x) = step(x)',
          domain: [-2, 2],
          range: [-1.5, 1.5]
        }
      }

      // Coordinate transformation
      function toScreen(x, y) {
        const spec = functions[selectedFunc]
        const [xMin, xMax] = spec.domain
        const [yMin, yMax] = spec.range
        const sx = ((x - xMin) / (xMax - xMin)) * w
        const sy = h - ((y - yMin) / (yMax - yMin)) * h
        return { x: sx, y: sy }
      }

      function fromScreen(sx, sy) {
        const spec = functions[selectedFunc]
        const [xMin, xMax] = spec.domain
        const [yMin, yMax] = spec.range
        const x = xMin + (sx / w) * (xMax - xMin)
        const y = yMax - (sy / h) * (yMax - yMin)
        return { x, y }
      }

      // Compute delta for given epsilon
      function computeDelta(c, eps) {
        const spec = functions[selectedFunc]
        const fn = spec.fn
        const fc = fn(c)

        // Sample points around c to find delta
        let delta = 0.001
        const step = 0.001
        const maxDelta = 0.5

        for (let d = step; d < maxDelta; d += step) {
          const yPlus = fn(c + d)
          const yMinus = fn(c - d)
          if (Math.abs(yPlus - fc) < eps && Math.abs(yMinus - fc) < eps) {
            delta = d
          } else {
            break
          }
        }

        return delta
      }

      // Draw function
      function draw() {
        clearCanvas(canvas, ctx)
        const spec = functions[selectedFunc]
        const fn = spec.fn
        const [xMin, xMax] = spec.domain

        // Draw grid
        drawGrid(canvas, ctx, { xMin, xMax, yMin: spec.range[0], yMax: spec.range[1] })

        // Draw function
        ctx.strokeStyle = '#8888ff'
        ctx.lineWidth = 2
        ctx.beginPath()
        let first = true
        for (let sx = 0; sx <= w; sx += 1) {
          const { x } = fromScreen(sx, 0)
          const y = fn(x)
          const { x: px, y: py } = toScreen(x, y)
          if (first) {
            ctx.moveTo(px, py)
            first = false
          } else {
            ctx.lineTo(px, py)
          }
        }
        ctx.stroke()

        // If a point is clicked, draw epsilon and delta bands
        if (clickedC !== null && clickedY !== null) {
          const fc = clickedY
          const delta = computeDelta(clickedC, epsilon)

          // Epsilon band (horizontal)
          const yTop = fc + epsilon
          const yBot = fc - epsilon
          const { y: yTopS } = toScreen(clickedC, yTop)
          const { y: yBotS } = toScreen(clickedC, yBot)
          ctx.fillStyle = withAlpha('#ffaa00', 0.15)
          ctx.fillRect(0, yTopS, w, yBotS - yTopS)
          ctx.strokeStyle = '#ffaa00'
          ctx.lineWidth = 1
          ctx.setLineDash([4, 4])
          ctx.beginPath()
          ctx.moveTo(0, yTopS)
          ctx.lineTo(w, yTopS)
          ctx.moveTo(0, yBotS)
          ctx.lineTo(w, yBotS)
          ctx.stroke()
          ctx.setLineDash([])

          // Delta band (vertical)
          const xLeft = clickedC - delta
          const xRight = clickedC + delta
          const { x: xLeftS } = toScreen(xLeft, 0)
          const { x: xRightS } = toScreen(xRight, 0)
          ctx.fillStyle = withAlpha('#00aaff', 0.15)
          ctx.fillRect(xLeftS, 0, xRightS - xLeftS, h)
          ctx.strokeStyle = '#00aaff'
          ctx.lineWidth = 1
          ctx.setLineDash([4, 4])
          ctx.beginPath()
          ctx.moveTo(xLeftS, 0)
          ctx.lineTo(xLeftS, h)
          ctx.moveTo(xRightS, 0)
          ctx.lineTo(xRightS, h)
          ctx.stroke()
          ctx.setLineDash([])

          // Draw the point
          const { x: cxS, y: cyS } = toScreen(clickedC, fc)
          drawGlow(ctx, cxS, cyS, 6, '#ffaa00')
          ctx.fillStyle = '#ffaa00'
          ctx.beginPath()
          ctx.arc(cxS, cyS, 4, 0, 2 * Math.PI)
          ctx.fill()

          // Label
          ctx.fillStyle = '#ffffff'
          ctx.font = '12px sans-serif'
          ctx.fillText(`c = ${clickedC.toFixed(2)}`, cxS + 10, cyS - 10)
          ctx.fillText(`f(c) = ${fc.toFixed(2)}`, cxS + 10, cyS + 5)
          ctx.fillText(`δ = ${delta.toFixed(3)}`, cxS + 10, cyS + 20)
        }
      }

      // Mouse handler
      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect()
        const sx = e.clientX - rect.left
        const sy = e.clientY - rect.top
        const { x } = fromScreen(sx, sy)
        const spec = functions[selectedFunc]
        const y = spec.fn(x)
        clickedC = x
        clickedY = y
        draw()
      })

      funcSelect.addEventListener('change', (e) => {
        selectedFunc = e.target.value
        clickedC = null
        clickedY = null
        draw()
      })

      epsilonSlider.addEventListener('input', (e) => {
        epsilon = parseFloat(e.target.value)
        epsilonVal.textContent = epsilon.toFixed(1)
        draw()
      })

      draw()

      canvas._cleanup = () => {
        // Cleanup if needed
      }
      cleanupFns.push(canvas._cleanup)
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
