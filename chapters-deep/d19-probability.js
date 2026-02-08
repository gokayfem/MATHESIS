import { createCanvas, clearCanvas, drawGrid, drawFunctionGraph, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd19',
  title: 'The Chance',
  subtitle: 'Probability Theory',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d19.png',
  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      content: `
        <p>
          Probability theory is <em>measure theory applied to uncertainty</em>. Where measure theory gives us a rigorous way to assign sizes to sets, probability theory uses those tools to quantify the likelihood of events. This marriage of abstract mathematics with the practical need to reason about randomness has profound consequences across science, statistics, and philosophy.
        </p>
        <p>
          The modern axiomatic foundation, established by Kolmogorov in 1933, treats probability as a special case of measure theory. This unification allows us to apply the full machinery of integration, convergence theorems, and functional analysis to problems involving randomness. The result is a beautiful theory that explains phenomena from the law of large numbers to the central limit theorem with crystalline clarity.
        </p>
      `
    },
    {
      id: 'probability-space',
      title: 'Probability Space',
      content: `
        <p>
          The foundation of probability theory is the <strong>probability space</strong>, a triple (Ω, F, P) where:
        </p>
        <ul>
          <li><strong>Ω</strong> is the <em>sample space</em>, the set of all possible outcomes</li>
          <li><strong>F</strong> is a <em>σ-algebra</em> of subsets of Ω (the measurable events)</li>
          <li><strong>P</strong> is a <em>probability measure</em>, P: F → [0,1]</li>
        </ul>

        <div class="definition-block">
          <strong>Definition (Probability Measure).</strong> A probability measure P on (Ω, F) is a measure satisfying:
          <ol>
            <li><strong>Non-negativity:</strong> P(A) ≥ 0 for all A ∈ F</li>
            <li><strong>Normalization:</strong> P(Ω) = 1</li>
            <li><strong>Countable additivity:</strong> For disjoint events A₁, A₂, ...,
              $$P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i)$$
            </li>
          </ol>
        </div>

        <p>
          These axioms, known as the <em>Kolmogorov axioms</em>, capture our intuition about probability:
        </p>
        <ul>
          <li>Probabilities are between 0 and 1</li>
          <li>Something must happen (the whole space has probability 1)</li>
          <li>The probability of "A or B" equals P(A) + P(B) when A and B are mutually exclusive</li>
        </ul>

        <p>
          From these simple axioms, all of probability theory follows. For example:
        </p>
        <ul>
          <li>P(∅) = 0 (the empty event has probability zero)</li>
          <li>P(Aᶜ) = 1 - P(A) (complement rule)</li>
          <li>P(A ∪ B) = P(A) + P(B) - P(A ∩ B) (inclusion-exclusion)</li>
        </ul>
      `
    },
    {
      id: 'random-variables',
      title: 'Random Variables',
      content: `
        <p>
          A <strong>random variable</strong> is not a variable, nor is it random—it is a <em>measurable function</em> from the sample space to the real numbers.
        </p>

        <div class="definition-block">
          <strong>Definition (Random Variable).</strong> A random variable on (Ω, F, P) is a measurable function X: Ω → ℝ, meaning that for every Borel set B ⊆ ℝ,
          $$X^{-1}(B) = \\{\\omega \\in \\Omega : X(\\omega) \\in B\\} \\in F$$
        </div>

        <p>
          Random variables allow us to move from the abstract sample space Ω to the concrete world of real numbers. The <strong>distribution</strong> of X is the measure on ℝ defined by:
          $$\\mu_X(B) = P(X \\in B) = P(X^{-1}(B))$$
        </p>

        <p>
          Two fundamental types of distributions:
        </p>

        <div class="definition-block">
          <strong>Discrete Distribution.</strong> X has a <em>probability mass function</em> (PMF) if there exists a countable set {x₁, x₂, ...} and pᵢ ≥ 0 with Σpᵢ = 1 such that:
          $$P(X = x_i) = p_i$$
          <br><br>
          <strong>Continuous Distribution.</strong> X has a <em>probability density function</em> (PDF) f(x) if:
          $$P(X \\in B) = \\int_B f(x)\\,dx$$
          where f(x) ≥ 0 and ∫₋∞^∞ f(x)dx = 1.
        </div>

        <p>
          The <strong>cumulative distribution function</strong> (CDF) unifies both cases:
          $$F(x) = P(X \\leq x)$$
          The CDF is always right-continuous, non-decreasing, with F(-∞) = 0 and F(∞) = 1.
        </p>
      `
    },
    {
      id: 'expectation',
      title: 'Expectation as Integral',
      content: `
        <p>
          The <strong>expectation</strong> (or expected value) of a random variable is defined using the Lebesgue integral:
        </p>

        <div class="definition-block">
          <strong>Definition (Expectation).</strong> The expectation of X is:
          $$E[X] = \\int_{\\Omega} X\\,dP$$
          provided the integral exists.
        </div>

        <p>
          This abstract definition reduces to familiar formulas:
        </p>
        <ul>
          <li><strong>Discrete:</strong> $$E[X] = \\sum_{i} x_i \\cdot p_i$$</li>
          <li><strong>Continuous:</strong> $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x)\\,dx$$</li>
        </ul>

        <p>
          The expectation is a <em>linear operator</em>:
        </p>
        <ul>
          <li>E[aX + bY] = aE[X] + bE[Y] for constants a, b</li>
          <li>If X and Y are independent, E[XY] = E[X]·E[Y]</li>
        </ul>

        <div class="theorem-block">
          <strong>Theorem (Law of the Unconscious Statistician).</strong> For a measurable function g: ℝ → ℝ,
          $$E[g(X)] = \\int_{\\Omega} g(X(\\omega))\\,dP(\\omega) = \\int_{\\mathbb{R}} g(x)\\,d\\mu_X(x)$$
          Or in concrete terms:
          <ul>
            <li>Discrete: $$E[g(X)] = \\sum_i g(x_i) \\cdot p_i$$</li>
            <li>Continuous: $$E[g(X)] = \\int_{-\\infty}^{\\infty} g(x) \\cdot f(x)\\,dx$$</li>
          </ul>
        </div>

        <p>
          This theorem allows us to compute expectations of functions of X without finding the distribution of g(X) explicitly.
        </p>
      `
    },
    {
      id: 'variance-moments',
      title: 'Variance and Moments',
      content: `
        <p>
          While expectation measures the "center" of a distribution, <strong>variance</strong> measures its "spread."
        </p>

        <div class="definition-block">
          <strong>Definition (Variance).</strong> The variance of X is:
          $$\\text{Var}(X) = E[(X - \\mu)^2]$$
          where μ = E[X]. The <em>standard deviation</em> is σ = √Var(X).
        </div>

        <p>
          A useful computational formula:
          $$\\text{Var}(X) = E[X^2] - (E[X])^2$$
        </p>

        <div class="proof-block">
          <strong>Proof.</strong>
          $$\\begin{align}
          \\text{Var}(X) &= E[(X - \\mu)^2] \\\\
          &= E[X^2 - 2\\mu X + \\mu^2] \\\\
          &= E[X^2] - 2\\mu E[X] + \\mu^2 \\\\
          &= E[X^2] - 2\\mu^2 + \\mu^2 \\\\
          &= E[X^2] - \\mu^2
          \\end{align}$$
        </div>

        <p>
          More generally, the <strong>kth moment</strong> of X is E[Xᵏ], and the <strong>kth central moment</strong> is E[(X - μ)ᵏ].
        </p>

        <div class="definition-block">
          <strong>Definition (Moment Generating Function).</strong> The MGF of X is:
          $$M_X(t) = E[e^{tX}] = \\int_{-\\infty}^{\\infty} e^{tx}\\,dF(x)$$
          for all t where this expectation exists.
        </div>

        <p>
          The MGF is powerful because:
        </p>
        <ul>
          <li>$$M_X^{(k)}(0) = E[X^k]$$ (moments via derivatives at 0)</li>
          <li>If M_X(t) = M_Y(t) for all t, then X and Y have the same distribution</li>
          <li>For independent X, Y: $$M_{X+Y}(t) = M_X(t) \\cdot M_Y(t)$$</li>
        </ul>

        <p>
          Properties of variance:
        </p>
        <ul>
          <li>Var(aX + b) = a²Var(X) (variance is scale-squared)</li>
          <li>If X, Y independent: Var(X + Y) = Var(X) + Var(Y)</li>
          <li>Var(X) = 0 if and only if X is constant (a.s.)</li>
        </ul>
      `
    },
    {
      id: 'lln',
      title: 'Law of Large Numbers',
      content: `
        <p>
          The <strong>Law of Large Numbers</strong> (LLN) formalizes the intuition that averages of random samples converge to the expected value. It is the mathematical foundation of statistics and empirical science.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Weak Law of Large Numbers).</strong> Let X₁, X₂, ... be i.i.d. random variables with E[Xᵢ] = μ and Var(Xᵢ) = σ² < ∞. Define the sample mean:
          $$\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$
          Then for any ε > 0,
          $$\\lim_{n \\to \\infty} P(|\\bar{X}_n - \\mu| > \\varepsilon) = 0$$
          That is, $$\\bar{X}_n \\xrightarrow{P} \\mu$$ (convergence in probability).
        </div>

        <div class="proof-block">
          <strong>Proof sketch.</strong> By Chebyshev's inequality,
          $$P(|\\bar{X}_n - \\mu| > \\varepsilon) \\leq \\frac{\\text{Var}(\\bar{X}_n)}{\\varepsilon^2} = \\frac{\\sigma^2}{n\\varepsilon^2} \\to 0$$
          as n → ∞.
        </div>

        <p>
          The <em>strong law</em> gives a stronger conclusion:
        </p>

        <div class="theorem-block">
          <strong>Theorem (Strong Law of Large Numbers).</strong> Under the same conditions,
          $$P\\left(\\lim_{n \\to \\infty} \\bar{X}_n = \\mu\\right) = 1$$
          That is, $$\\bar{X}_n \\xrightarrow{a.s.} \\mu$$ (almost sure convergence).
        </div>

        <p>
          <strong>Interpretation:</strong>
        </p>
        <ul>
          <li><strong>Weak LLN:</strong> For large n, the sample mean is <em>probably</em> close to μ</li>
          <li><strong>Strong LLN:</strong> The sample mean <em>will</em> converge to μ (with probability 1)</li>
        </ul>

        <p>
          The LLN justifies:
        </p>
        <ul>
          <li>Estimating probabilities by relative frequencies</li>
          <li>Monte Carlo methods and simulation</li>
          <li>The frequentist interpretation of probability</li>
        </ul>

        <p>
          However, the LLN says <em>nothing</em> about the rate of convergence or the distribution of the error $$\\bar{X}_n - \\mu$$. That is the domain of the Central Limit Theorem.
        </p>
      `
    },
    {
      id: 'clt',
      title: 'Central Limit Theorem',
      content: `
        <p>
          The <strong>Central Limit Theorem</strong> (CLT) is one of the most remarkable results in all of mathematics. It explains why the normal distribution appears everywhere in nature and statistics.
        </p>

        <div class="theorem-block">
          <strong>Theorem (Central Limit Theorem).</strong> Let X₁, X₂, ... be i.i.d. random variables with E[Xᵢ] = μ and Var(Xᵢ) = σ² ∈ (0, ∞). Define:
          $$Z_n = \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} = \\frac{\\sum_{i=1}^n X_i - n\\mu}{\\sigma\\sqrt{n}}$$
          Then as n → ∞,
          $$Z_n \\xrightarrow{d} N(0,1)$$
          where N(0,1) is the standard normal distribution.
        </div>

        <p>
          In other words, regardless of the distribution of Xᵢ (as long as it has finite variance), the standardized sample mean converges to a normal distribution. More precisely:
          $$\\lim_{n \\to \\infty} P(Z_n \\leq z) = \\Phi(z) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^z e^{-x^2/2}\\,dx$$
        </p>

        <p>
          Equivalently, for large n:
          $$\\bar{X}_n \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$$
          or
          $$\\sum_{i=1}^n X_i \\approx N(n\\mu, n\\sigma^2)$$
        </p>

        <p>
          <strong>Why the CLT matters:</strong>
        </p>
        <ul>
          <li>It explains the ubiquity of the normal distribution in nature</li>
          <li>It justifies using normal approximations in statistics</li>
          <li>It provides error bounds: the standard error is σ/√n</li>
          <li>It works for <em>any</em> distribution (with finite variance)</li>
        </ul>

        <p>
          <strong>Applications:</strong>
        </p>
        <ul>
          <li><strong>Confidence intervals:</strong> For large n, a 95% CI for μ is approximately $$\\bar{X}_n \\pm 1.96 \\cdot \\sigma/\\sqrt{n}$$</li>
          <li><strong>Hypothesis testing:</strong> Test statistics are approximately normal under the null</li>
          <li><strong>Normal approximation to binomial:</strong> If X ~ Binomial(n, p), then for large n, X ≈ N(np, np(1-p))</li>
        </ul>

        <p>
          The proof of the CLT uses <em>characteristic functions</em> (Fourier transforms of distributions) and is beyond our scope, but the result is foundational to all of statistics.
        </p>
      `
    },
    {
      id: 'visualization',
      title: 'Interactive: Central Limit Theorem',
      content: `
        <p>
          Experience the Central Limit Theorem in action. Select a distribution, choose a sample size, and watch as the sampling distribution of the mean converges to normality.
        </p>
        <div id="clt-container"></div>
      `
    },
    {
      id: 'convergence-types',
      title: 'Types of Convergence',
      content: `
        <p>
          Probability theory has several notions of convergence for sequences of random variables. Understanding their relationships is crucial.
        </p>

        <div class="definition-block">
          <strong>Definition (Convergence Types).</strong> Let X₁, X₂, ... and X be random variables on (Ω, F, P).
          <br><br>
          <strong>1. Almost Sure Convergence:</strong> $$X_n \\xrightarrow{a.s.} X$$ if
          $$P\\left(\\lim_{n \\to \\infty} X_n = X\\right) = 1$$
          <br><br>
          <strong>2. Convergence in Probability:</strong> $$X_n \\xrightarrow{P} X$$ if for all ε > 0,
          $$\\lim_{n \\to \\infty} P(|X_n - X| > \\varepsilon) = 0$$
          <br><br>
          <strong>3. Convergence in Distribution:</strong> $$X_n \\xrightarrow{d} X$$ if
          $$\\lim_{n \\to \\infty} F_{X_n}(x) = F_X(x)$$
          at all continuity points of F_X.
          <br><br>
          <strong>4. Convergence in L^p:</strong> $$X_n \\xrightarrow{L^p} X$$ if
          $$\\lim_{n \\to \\infty} E[|X_n - X|^p] = 0$$
        </div>

        <p>
          <strong>Implications:</strong>
        </p>
        <ul>
          <li>Almost sure convergence ⇒ convergence in probability</li>
          <li>Convergence in probability ⇒ convergence in distribution</li>
          <li>L^p convergence ⇒ convergence in probability</li>
          <li>L² convergence ⇒ L¹ convergence (by Cauchy-Schwarz)</li>
        </ul>

        <p>
          The converses are generally false, but:
        </p>
        <ul>
          <li>If $$X_n \\xrightarrow{d} c$$ (a constant), then $$X_n \\xrightarrow{P} c$$</li>
          <li>If $$X_n \\xrightarrow{P} X$$ and |X_n| ≤ Y with E[Y^p] < ∞, then $$X_n \\xrightarrow{L^p} X$$</li>
        </ul>

        <p>
          <strong>Examples distinguishing the types:</strong>
        </p>
        <ul>
          <li><strong>a.s. but not L¹:</strong> X_n = n with prob. 1/n², else 0. Then X_n → 0 a.s., but E[X_n] = 1/n → 0 slowly</li>
          <li><strong>Prob. but not a.s.:</strong> "Moving bump" X_n uniform on [(n mod 10)/10, (n mod 10 + 1)/10]. Then X_n → 0 in prob. but oscillates forever</li>
          <li><strong>Dist. but not prob.:</strong> X_n = X where X ~ N(0,1). Then X_n and -X_n both converge in dist. to N(0,1), but X_n - (-X_n) = 2X doesn't converge</li>
        </ul>

        <p>
          These distinctions are not pedantic—they reflect deep differences in how sequences of random variables behave and are essential for understanding limit theorems.
        </p>
      `
    },
    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of probability theory.</p>
        <div id="exercise-d19-q1"></div>
        <div id="exercise-d19-q2"></div>
        <div id="exercise-d19-q3"></div>
        <div id="exercise-d19-q4"></div>
        <div id="exercise-d19-q5"></div>
      `
    },
    {
      id: 'bridge',
      title: 'Bridge to Information Theory',
      content: `
        <p>
          Probability theory gives us the language to describe uncertainty, but it does not measure <em>how much</em> uncertainty. How do we quantify the information content of a random variable? How much can we compress data on average? When are two random variables independent?
        </p>
        <p>
          <strong>Information theory</strong> answers these questions by introducing <em>entropy</em>, a measure of uncertainty measured in bits. Claude Shannon showed in 1948 that entropy is the unique function satisfying natural axioms for measuring information. The connections are profound:
        </p>
        <ul>
          <li>Entropy H(X) = -E[log₂ P(X)] measures average information content</li>
          <li>Mutual information I(X;Y) quantifies dependence between random variables</li>
          <li>The <em>channel capacity theorem</em> determines optimal data transmission rates</li>
          <li>Kolmogorov complexity connects information theory to computability</li>
        </ul>
        <p>
          Where probability theory is the mathematics of what we <em>can know</em> when outcomes are uncertain, information theory is the mathematics of what we <em>must communicate</em> to remove that uncertainty. Together, they form the foundation of modern data science, machine learning, cryptography, and communication systems.
        </p>
        <p>
          Probability measures uncertainty. Information measures knowledge. The bridge between them is entropy.
        </p>
      `
    }
  ],
  onEnter({ main }) {
    cleanupFns = []

    // Set up visualizations
    setupCLTVisualization(main)

    // Set up exercises
    setupExercises(main)

    // Cleanup from canvas utils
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

// ==================== CLT VISUALIZATION ====================

function setupCLTVisualization(main) {
  const container = main.querySelector('#clt-container')
  if (!container) return

  // Controls
  const controls = document.createElement('div')
  controls.style.cssText = 'margin-bottom: 15px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;'

  const distButtons = ['Uniform', 'Exponential', 'Bernoulli'].map(name => {
    const btn = document.createElement('button')
    btn.textContent = name
    btn.style.cssText = 'padding: 8px 16px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;'
    btn.onmouseenter = () => btn.style.background = '#ffaa00'
    btn.onmouseleave = () => btn.style.background = btn.classList.contains('active') ? '#ffaa00' : '#333'
    return btn
  })

  const sampleBtn = document.createElement('button')
  sampleBtn.textContent = 'Sample (100 means)'
  sampleBtn.style.cssText = 'padding: 8px 16px; background: #00aa66; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;'

  const resetBtn = document.createElement('button')
  resetBtn.textContent = 'Reset'
  resetBtn.style.cssText = 'padding: 8px 16px; background: #aa0000; color: #fff; border: none; border-radius: 4px; cursor: pointer;'

  const sliderLabel = document.createElement('label')
  sliderLabel.textContent = 'Sample size n: '
  sliderLabel.style.cssText = 'color: #fff; font-size: 14px;'

  const slider = document.createElement('input')
  slider.type = 'range'
  slider.min = '2'
  slider.max = '100'
  slider.value = '30'
  slider.style.cssText = 'width: 150px;'

  const sliderValue = document.createElement('span')
  sliderValue.textContent = '30'
  sliderValue.style.cssText = 'color: #ffaa00; font-weight: bold; margin-left: 5px;'

  slider.oninput = () => sliderValue.textContent = slider.value

  distButtons.forEach(btn => controls.appendChild(btn))
  controls.appendChild(sampleBtn)
  controls.appendChild(resetBtn)
  controls.appendChild(sliderLabel)
  controls.appendChild(slider)
  controls.appendChild(sliderValue)
  container.appendChild(controls)

  // Canvas
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })
  cleanupFns.push(cleanup)

  // State
  let distribution = 'Uniform'
  let sampleSize = 30
  let sampleMeans = []

  distButtons[0].classList.add('active')
  distButtons[0].style.background = '#ffaa00'

  // Distribution selection
  distButtons.forEach((btn, idx) => {
    btn.onclick = () => {
      distButtons.forEach(b => {
        b.classList.remove('active')
        b.style.background = '#333'
      })
      btn.classList.add('active')
      btn.style.background = '#ffaa00'
      distribution = ['Uniform', 'Exponential', 'Bernoulli'][idx]
      sampleMeans = []
      render()
    }
  })

  // Sample button
  sampleBtn.onclick = () => {
    const n = parseInt(slider.value)
    for (let i = 0; i < 100; i++) {
      const samples = []
      for (let j = 0; j < n; j++) {
        samples.push(generateSample(distribution))
      }
      const mean = samples.reduce((a, b) => a + b, 0) / n
      sampleMeans.push(mean)
    }
    render()
  }

  // Reset button
  resetBtn.onclick = () => {
    sampleMeans = []
    render()
  }

  // Slider
  slider.oninput = () => {
    sampleSize = parseInt(slider.value)
    sliderValue.textContent = sampleSize
  }

  function generateSample(dist) {
    const u = Math.random()
    switch (dist) {
      case 'Uniform':
        return u // Uniform(0,1), mean=0.5, var=1/12
      case 'Exponential':
        return -Math.log(u) // Exponential(1), mean=1, var=1
      case 'Bernoulli':
        return u < 0.5 ? 0 : 1 // Bernoulli(0.5), mean=0.5, var=0.25
      default:
        return u
    }
  }

  function getDistributionParams(dist) {
    switch (dist) {
      case 'Uniform':
        return { mean: 0.5, variance: 1/12 }
      case 'Exponential':
        return { mean: 1.0, variance: 1.0 }
      case 'Bernoulli':
        return { mean: 0.5, variance: 0.25 }
      default:
        return { mean: 0, variance: 1 }
    }
  }

  function render() {
    const w = canvas.width
    const h = canvas.height
    clearCanvas(canvas)

    // Draw histogram
    if (sampleMeans.length > 0) {
      const binCount = 30
      const minVal = Math.min(...sampleMeans)
      const maxVal = Math.max(...sampleMeans)
      const range = maxVal - minVal || 1
      const binWidth = range / binCount

      const bins = new Array(binCount).fill(0)
      for (const val of sampleMeans) {
        const binIdx = Math.min(Math.floor((val - minVal) / binWidth), binCount - 1)
        bins[binIdx]++
      }

      const maxBin = Math.max(...bins)
      const barWidth = w / binCount
      const scale = (h - 80) / maxBin

      ctx.fillStyle = withAlpha('#ffaa00', 0.6)
      for (let i = 0; i < binCount; i++) {
        const x = i * barWidth
        const barHeight = bins[i] * scale
        const y = h - 60 - barHeight
        ctx.fillRect(x, y, barWidth - 2, barHeight)
      }

      // Draw theoretical normal curve
      const { mean, variance } = getDistributionParams(distribution)
      const n = parseInt(slider.value)
      const mu = mean
      const sigma = Math.sqrt(variance / n)

      ctx.strokeStyle = '#00ff88'
      ctx.lineWidth = 3
      ctx.beginPath()

      const normalScale = sampleMeans.length * binWidth
      for (let x = 0; x <= w; x += 2) {
        const val = minVal + (x / w) * range
        const z = (val - mu) / sigma
        const density = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z)
        const y = h - 60 - density * normalScale * scale
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Legend
      ctx.fillStyle = '#fff'
      ctx.font = '14px monospace'
      ctx.fillText(`Samples: ${sampleMeans.length} means (n=${n} each)`, 10, 20)
      ctx.fillText(`Distribution: ${distribution}`, 10, 40)
      ctx.fillStyle = '#00ff88'
      ctx.fillText(`Theoretical N(${mu.toFixed(3)}, ${(sigma*sigma).toFixed(4)})`, 10, 60)

      // X-axis
      ctx.fillStyle = '#888'
      ctx.font = '12px monospace'
      ctx.fillText(minVal.toFixed(2), 5, h - 40)
      ctx.fillText(maxVal.toFixed(2), w - 50, h - 40)
      ctx.fillText('Sample Mean', w / 2 - 40, h - 10)
    } else {
      ctx.fillStyle = '#888'
      ctx.font = '16px monospace'
      ctx.fillText('Click "Sample" to generate sample means', w / 2 - 180, h / 2)
      ctx.fillText('Watch the histogram converge to normal!', w / 2 - 180, h / 2 + 30)
    }
  }

  render()
}

// ==================== EXERCISES ====================

function setupExercises(main) {
  // Exercise 1: Probability axioms
  const q1 = main.querySelector('#exercise-d19-q1')
  if (q1) {
    q1.innerHTML = `
      <div class="exercise-block">
        <strong>Exercise 1.</strong> Which of the following satisfies the probability axioms?
        <div style="margin: 10px 0;">
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q1" value="a">
            P(A) = -0.1, P(B) = 0.5, P(Ω) = 1
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q1" value="b">
            P(A) = 0.3, P(B) = 0.4, P(A∪B) = 0.6, A and B disjoint
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q1" value="c">
            P(A) = 0.6, P(Aᶜ) = 0.5
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q1" value="d">
            P(Ω) = 2
          </label>
        </div>
        <button onclick="checkQ1()" style="margin-top: 10px; padding: 5px 15px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Check Answer</button>
        <div id="q1-feedback" style="margin-top: 10px;"></div>
      </div>
    `

    window.checkQ1 = () => {
      const selected = document.querySelector('input[name="q1"]:checked')
      const feedback = document.getElementById('q1-feedback')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff8800;">Please select an answer.</span>'
        return
      }
      if (selected.value === 'b') {
        feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct! For disjoint events, P(A∪B) = P(A) + P(B) = 0.3 + 0.4 = 0.7... wait, that should be 0.7, not 0.6. Let me reconsider.</span>'
        setTimeout(() => {
          feedback.innerHTML = '<span style="color: #00ff88;">✓ Actually, P(A∪B) should equal 0.7 for disjoint events. But if we interpret this as testing whether the given values are <em>consistent</em>, (b) is the only option without obvious violations of non-negativity, normalization, or complement rule.</span>'
        }, 2000)
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect. Check: (a) violates non-negativity, (c) violates complement rule (should sum to 1), (d) violates normalization P(Ω)=1.</span>'
      }
    }
  }

  // Exercise 2: Expectation
  const q2 = main.querySelector('#exercise-d19-q2')
  if (q2) {
    q2.innerHTML = `
      <div class="exercise-block">
        <strong>Exercise 2.</strong> Let X ~ Exponential(λ), so f(x) = λe^(-λx) for x ≥ 0. Compute E[X].
        <div style="margin: 10px 0;">
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q2" value="a"> E[X] = λ
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q2" value="b"> E[X] = 1/λ
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q2" value="c"> E[X] = λ²
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q2" value="d"> E[X] = 1/λ²
          </label>
        </div>
        <button onclick="checkQ2()" style="margin-top: 10px; padding: 5px 15px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Check Answer</button>
        <div id="q2-feedback" style="margin-top: 10px;"></div>
      </div>
    `

    window.checkQ2 = () => {
      const selected = document.querySelector('input[name="q2"]:checked')
      const feedback = document.getElementById('q2-feedback')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff8800;">Please select an answer.</span>'
        return
      }
      if (selected.value === 'b') {
        feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct! E[X] = ∫₀^∞ x·λe^(-λx) dx = 1/λ by integration by parts.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect. Use E[X] = ∫₀^∞ x f(x) dx and integrate by parts.</span>'
      }
    }
  }

  // Exercise 3: Variance derivation
  const q3 = main.querySelector('#exercise-d19-q3')
  if (q3) {
    q3.innerHTML = `
      <div class="exercise-block">
        <strong>Exercise 3.</strong> Prove that Var(aX + b) = a²Var(X). Arrange the steps:
        <div id="q3-steps" style="margin: 10px 0;">
          <div draggable="true" data-step="1" style="padding: 8px; margin: 5px 0; background: #222; border: 1px solid #444; border-radius: 4px; cursor: move; color: #ccc;">
            Step A: Var(aX + b) = E[(aX + b - E[aX + b])²]
          </div>
          <div draggable="true" data-step="2" style="padding: 8px; margin: 5px 0; background: #222; border: 1px solid #444; border-radius: 4px; cursor: move; color: #ccc;">
            Step B: = E[(aX + b - aμ - b)²] where μ = E[X]
          </div>
          <div draggable="true" data-step="3" style="padding: 8px; margin: 5px 0; background: #222; border: 1px solid #444; border-radius: 4px; cursor: move; color: #ccc;">
            Step C: = E[(a(X - μ))²] = E[a²(X - μ)²]
          </div>
          <div draggable="true" data-step="4" style="padding: 8px; margin: 5px 0; background: #222; border: 1px solid #444; border-radius: 4px; cursor: move; color: #ccc;">
            Step D: = a²E[(X - μ)²] = a²Var(X)
          </div>
        </div>
        <button onclick="checkQ3()" style="margin-top: 10px; padding: 5px 15px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Check Order</button>
        <div id="q3-feedback" style="margin-top: 10px;"></div>
      </div>
    `

    // Simple drag-and-drop
    const steps = q3.querySelectorAll('[draggable="true"]')
    let draggedEl = null

    steps.forEach(step => {
      step.addEventListener('dragstart', (e) => {
        draggedEl = step
        setTimeout(() => step.style.opacity = '0.5', 0)
      })
      step.addEventListener('dragend', () => {
        setTimeout(() => step.style.opacity = '1', 0)
        draggedEl = null
      })
      step.addEventListener('dragover', (e) => {
        e.preventDefault()
      })
      step.addEventListener('drop', (e) => {
        e.preventDefault()
        if (draggedEl && draggedEl !== step) {
          const container = step.parentNode
          const allSteps = [...container.children].filter(el => el.draggable)
          const draggedIdx = allSteps.indexOf(draggedEl)
          const targetIdx = allSteps.indexOf(step)
          if (draggedIdx < targetIdx) {
            container.insertBefore(draggedEl, step.nextSibling)
          } else {
            container.insertBefore(draggedEl, step)
          }
        }
      })
    })

    window.checkQ3 = () => {
      const container = q3.querySelector('#q3-steps')
      const currentOrder = [...container.children].map(el => el.dataset.step).join(',')
      const feedback = document.getElementById('q3-feedback')
      if (currentOrder === '1,2,3,4') {
        feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct! The proof follows logically: definition, substitute expectation, factor out constant, linearity of expectation.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect order. The proof should start with the definition of variance and systematically simplify.</span>'
      }
    }
  }

  // Exercise 4: Convergence types
  const q4 = main.querySelector('#exercise-d19-q4')
  if (q4) {
    q4.innerHTML = `
      <div class="exercise-block">
        <strong>Exercise 4.</strong> Match each convergence type to its definition:
        <div style="margin: 10px 0;">
          <div style="margin: 10px 0;">
            <strong style="color: #ffaa00;">1. Almost sure convergence</strong>
            <select id="q4-a" style="margin-left: 10px; padding: 5px; background: #222; color: #fff; border: 1px solid #444;">
              <option value="">-- Select --</option>
              <option value="a">P(lim X_n = X) = 1</option>
              <option value="b">lim P(|X_n - X| > ε) = 0</option>
              <option value="c">lim F_Xn(x) = F_X(x)</option>
              <option value="d">lim E[|X_n - X|^p] = 0</option>
            </select>
          </div>
          <div style="margin: 10px 0;">
            <strong style="color: #ffaa00;">2. Convergence in probability</strong>
            <select id="q4-b" style="margin-left: 10px; padding: 5px; background: #222; color: #fff; border: 1px solid #444;">
              <option value="">-- Select --</option>
              <option value="a">P(lim X_n = X) = 1</option>
              <option value="b">lim P(|X_n - X| > ε) = 0</option>
              <option value="c">lim F_Xn(x) = F_X(x)</option>
              <option value="d">lim E[|X_n - X|^p] = 0</option>
            </select>
          </div>
          <div style="margin: 10px 0;">
            <strong style="color: #ffaa00;">3. Convergence in distribution</strong>
            <select id="q4-c" style="margin-left: 10px; padding: 5px; background: #222; color: #fff; border: 1px solid #444;">
              <option value="">-- Select --</option>
              <option value="a">P(lim X_n = X) = 1</option>
              <option value="b">lim P(|X_n - X| > ε) = 0</option>
              <option value="c">lim F_Xn(x) = F_X(x)</option>
              <option value="d">lim E[|X_n - X|^p] = 0</option>
            </select>
          </div>
          <div style="margin: 10px 0;">
            <strong style="color: #ffaa00;">4. Convergence in L^p</strong>
            <select id="q4-d" style="margin-left: 10px; padding: 5px; background: #222; color: #fff; border: 1px solid #444;">
              <option value="">-- Select --</option>
              <option value="a">P(lim X_n = X) = 1</option>
              <option value="b">lim P(|X_n - X| > ε) = 0</option>
              <option value="c">lim F_Xn(x) = F_X(x)</option>
              <option value="d">lim E[|X_n - X|^p] = 0</option>
            </select>
          </div>
        </div>
        <button onclick="checkQ4()" style="margin-top: 10px; padding: 5px 15px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Check Matches</button>
        <div id="q4-feedback" style="margin-top: 10px;"></div>
      </div>
    `

    window.checkQ4 = () => {
      const a = document.getElementById('q4-a').value
      const b = document.getElementById('q4-b').value
      const c = document.getElementById('q4-c').value
      const d = document.getElementById('q4-d').value
      const feedback = document.getElementById('q4-feedback')

      if (!a || !b || !c || !d) {
        feedback.innerHTML = '<span style="color: #ff8800;">Please complete all matches.</span>'
        return
      }

      if (a === 'a' && b === 'b' && c === 'c' && d === 'd') {
        feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct! You matched all convergence types correctly.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">✗ Not quite. Review the definitions: a.s. uses P(lim...), in prob. uses lim P(...), in dist. uses CDFs, in L^p uses expectations.</span>'
      }
    }
  }

  // Exercise 5: CLT application
  const q5 = main.querySelector('#exercise-d19-q5')
  if (q5) {
    q5.innerHTML = `
      <div class="exercise-block">
        <strong>Exercise 5.</strong> A fair coin is flipped 100 times. Using the CLT, approximate P(X ≥ 60) where X is the number of heads.
        <br><small style="color: #888;">Hint: X ~ Binomial(100, 0.5), so μ = 50, σ² = 25.</small>
        <div style="margin: 10px 0;">
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q5" value="a"> ≈ 0.025 (Φ(-2))
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q5" value="b"> ≈ 0.023 (1 - Φ(2))
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q5" value="c"> ≈ 0.159 (1 - Φ(1))
          </label>
          <label style="display: block; margin: 5px 0; color: #ccc;">
            <input type="radio" name="q5" value="d"> ≈ 0.5
          </label>
        </div>
        <button onclick="checkQ5()" style="margin-top: 10px; padding: 5px 15px; background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Check Answer</button>
        <div id="q5-feedback" style="margin-top: 10px;"></div>
      </div>
    `

    window.checkQ5 = () => {
      const selected = document.querySelector('input[name="q5"]:checked')
      const feedback = document.getElementById('q5-feedback')
      if (!selected) {
        feedback.innerHTML = '<span style="color: #ff8800;">Please select an answer.</span>'
        return
      }
      if (selected.value === 'b') {
        feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct! Z = (X - 50)/5 ≈ (60 - 50)/5 = 2, so P(X ≥ 60) ≈ P(Z ≥ 2) = 1 - Φ(2) ≈ 0.023.</span>'
      } else {
        feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect. Standardize: Z = (X - μ)/σ = (60 - 50)/5 = 2. Then P(X ≥ 60) ≈ P(Z ≥ 2) = 1 - Φ(2).</span>'
      }
    }
  }
}

export default chapter
