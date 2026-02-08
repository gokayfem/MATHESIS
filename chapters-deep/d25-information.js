import { createCanvas, clearCanvas, drawGrid, drawFunctionGraph, drawGlow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd25',
  title: 'The Bit',
  subtitle: 'Information (Rigorous)',
  theme: { accent: '#aa88ff', bg: '#050510' },
  heroImage: '../images-deep/d25.png',
  sections: [
    {
      id: 'd25-intro',
      title: 'Introduction',
      content: `
        <p>
          Information theory, founded by Claude Shannon in 1948, provides a mathematical framework
          for quantifying information, uncertainty, and communication. At its core is a profound question:
          <em>How do we measure the reduction of uncertainty?</em>
        </p>
        <p>
          The fundamental unit is the <strong>bit</strong> — not merely a binary digit, but the amount
          of information gained when learning the outcome of an event with two equally likely possibilities.
          From this simple foundation emerges a rich mathematical theory connecting probability,
          statistical mechanics, and the limits of computation.
        </p>
        <div class="bridge-statement">
          Information is the resolution of uncertainty. Every measurement, every observation, every
          communication channel can be understood through the lens of entropy and information flow.
        </div>
      `
    },
    {
      id: 'd25-shannon',
      title: 'Shannon Entropy',
      content: `
        <p>
          Shannon entropy quantifies the average uncertainty or information content of a random variable.
          For a discrete random variable \\(X\\) with probability mass function \\(p(x)\\), the entropy is:
        </p>
        <div class="definition-block">
          <strong>Definition (Shannon Entropy):</strong>
          $$H(X) = -\\sum_{x \\in \\mathcal{X}} p(x) \\log_2 p(x)$$
          where by convention \\(0 \\log 0 = 0\\). The entropy is measured in bits when using \\(\\log_2\\).
        </div>
        <p>
          <strong>Key Properties:</strong>
        </p>
        <ul>
          <li><strong>Non-negativity:</strong> \\(H(X) \\geq 0\\) with equality iff \\(X\\) is deterministic</li>
          <li><strong>Maximum entropy:</strong> For \\(|\\mathcal{X}| = n\\), \\(H(X) \\leq \\log_2 n\\) with equality iff uniform distribution</li>
          <li><strong>Additivity:</strong> For independent \\(X, Y\\): \\(H(X,Y) = H(X) + H(Y)\\)</li>
          <li><strong>Concavity:</strong> \\(H\\) is a concave function of the distribution \\(p\\)</li>
        </ul>
        <div class="theorem-block">
          <strong>Theorem (Gibbs' Inequality):</strong>
          For probability distributions \\(p\\) and \\(q\\) on the same space,
          $$-\\sum_x p(x) \\log p(x) \\leq -\\sum_x p(x) \\log q(x)$$
          with equality iff \\(p = q\\). This shows that the entropy \\(H(p)\\) is minimal when we use
          the true distribution.
        </div>
        <h3>Measure-Theoretic Formulation</h3>
        <p>
          For a continuous random variable with density \\(f(x)\\), the differential entropy is:
          $$h(X) = -\\int_{-\\infty}^{\\infty} f(x) \\log f(x) \\, dx$$
          Note that differential entropy can be negative (unlike discrete entropy) and is not invariant
          under change of variables. It measures information relative to Lebesgue measure.
        </p>
        <div class="example-box">
          <strong>Example:</strong> For a Gaussian \\(X \\sim \\mathcal{N}(\\mu, \\sigma^2)\\):
          $$h(X) = \\frac{1}{2} \\log(2\\pi e \\sigma^2) = \\frac{1}{2} \\log(2\\pi\\sigma^2) + \\frac{1}{2}$$
          The Gaussian maximizes differential entropy among all distributions with fixed variance.
        </div>
      `
    },
    {
      id: 'd25-kl',
      title: 'KL Divergence',
      content: `
        <p>
          The Kullback-Leibler (KL) divergence measures the information lost when approximating
          distribution \\(P\\) with distribution \\(Q\\). It quantifies the "distance" between distributions,
          though it is not a true metric.
        </p>
        <div class="definition-block">
          <strong>Definition (KL Divergence):</strong>
          For discrete distributions \\(P\\) and \\(Q\\) on \\(\\mathcal{X}\\):
          $$D_{\\text{KL}}(P \\parallel Q) = \\sum_{x \\in \\mathcal{X}} p(x) \\log \\frac{p(x)}{q(x)}$$
          For continuous distributions:
          $$D_{\\text{KL}}(P \\parallel Q) = \\int_{-\\infty}^{\\infty} f_P(x) \\log \\frac{f_P(x)}{f_Q(x)} \\, dx$$
        </div>
        <p>
          <strong>Critical Properties:</strong>
        </p>
        <ul>
          <li><strong>Non-negativity:</strong> \\(D_{\\text{KL}}(P \\parallel Q) \\geq 0\\) with equality iff \\(P = Q\\) (by Gibbs' inequality)</li>
          <li><strong>Non-symmetry:</strong> Generally \\(D_{\\text{KL}}(P \\parallel Q) \\neq D_{\\text{KL}}(Q \\parallel P)\\)</li>
          <li><strong>Violates triangle inequality:</strong> Not a true metric distance</li>
          <li><strong>Convexity:</strong> \\(D_{\\text{KL}}(P \\parallel Q)\\) is convex in the pair \\((P, Q)\\)</li>
        </ul>
        <div class="theorem-block">
          <strong>Theorem (Pinsker's Inequality):</strong>
          $$D_{\\text{KL}}(P \\parallel Q) \\geq \\frac{1}{2 \\ln 2} \\|P - Q\\|_1^2$$
          where \\(\\|P - Q\\|_1 = \\sum_x |p(x) - q(x)|\\) is the total variation distance. This provides
          a lower bound relating KL divergence to a true metric.
        </div>
        <h3>Interpretation and Applications</h3>
        <p>
          KL divergence has multiple interpretations:
        </p>
        <ul>
          <li><strong>Coding theory:</strong> Extra bits needed when coding \\(P\\) using a code optimized for \\(Q\\)</li>
          <li><strong>Statistical inference:</strong> Information gain when moving from prior \\(Q\\) to posterior \\(P\\)</li>
          <li><strong>Machine learning:</strong> Loss function for variational inference and generative models</li>
        </ul>
        <div class="example-box">
          <strong>Example:</strong> For two Gaussians \\(P = \\mathcal{N}(\\mu_1, \\sigma_1^2)\\) and \\(Q = \\mathcal{N}(\\mu_2, \\sigma_2^2)\\):
          $$D_{\\text{KL}}(P \\parallel Q) = \\log\\frac{\\sigma_2}{\\sigma_1} + \\frac{\\sigma_1^2 + (\\mu_1 - \\mu_2)^2}{2\\sigma_2^2} - \\frac{1}{2}$$
        </div>
      `
    },
    {
      id: 'd25-mutual',
      title: 'Mutual Information',
      content: `
        <p>
          Mutual information quantifies the amount of information shared between two random variables.
          It measures how much knowing one variable reduces uncertainty about the other.
        </p>
        <div class="definition-block">
          <strong>Definition (Mutual Information):</strong>
          For random variables \\(X\\) and \\(Y\\) with joint distribution \\(p(x,y)\\):
          $$I(X;Y) = \\sum_{x,y} p(x,y) \\log \\frac{p(x,y)}{p(x)p(y)}$$
          Equivalently:
          $$I(X;Y) = H(X) + H(Y) - H(X,Y)$$
          $$I(X;Y) = H(X) - H(X|Y)$$
          $$I(X;Y) = D_{\\text{KL}}(P_{XY} \\parallel P_X \\otimes P_Y)$$
        </div>
        <p>
          The last formulation shows that mutual information is the KL divergence between the joint
          distribution and the product of marginals — measuring departure from independence.
        </p>
        <div class="theorem-block">
          <strong>Theorem (Properties of Mutual Information):</strong>
          <ol>
            <li><strong>Symmetry:</strong> \\(I(X;Y) = I(Y;X)\\)</li>
            <li><strong>Non-negativity:</strong> \\(I(X;Y) \\geq 0\\) with equality iff \\(X\\) and \\(Y\\) are independent</li>
            <li><strong>Bounded:</strong> \\(I(X;Y) \\leq \\min(H(X), H(Y))\\)</li>
            <li><strong>Chain rule:</strong> \\(I(X;Y,Z) = I(X;Y) + I(X;Z|Y)\\)</li>
          </ol>
        </div>
        <h3>Conditional Mutual Information</h3>
        <p>
          The conditional mutual information of \\(X\\) and \\(Y\\) given \\(Z\\) is:
          $$I(X;Y|Z) = H(X|Z) - H(X|Y,Z) = \\mathbb{E}_Z[I(X;Y)|Z]$$
          This measures the information shared between \\(X\\) and \\(Y\\) that is not already
          contained in \\(Z\\).
        </p>
        <div class="proof-block">
          <strong>Proof (Mutual Information from Joint Entropy):</strong>
          Starting from the chain rule for entropy:
          $$H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$$
          Rearranging:
          $$H(X) - H(X|Y) = H(Y) - H(Y|X)$$
          This common value is \\(I(X;Y)\\). Moreover:
          $$I(X;Y) = H(X) - H(X|Y) = H(X) + H(Y) - H(X,Y)$$
          since \\(H(X|Y) = H(X,Y) - H(Y)\\). ∎
        </div>
      `
    },
    {
      id: 'd25-channel',
      title: 'Channel Coding Theorem',
      content: `
        <p>
          Shannon's channel coding theorem is the fundamental result in information theory,
          establishing the theoretical limit of reliable communication over noisy channels.
        </p>
        <div class="definition-block">
          <strong>Definition (Channel Capacity):</strong>
          The capacity of a channel with input \\(X\\) and output \\(Y\\) is:
          $$C = \\max_{p(x)} I(X;Y)$$
          where the maximum is taken over all possible input distributions \\(p(x)\\).
        </div>
        <div class="theorem-block">
          <strong>Theorem (Shannon's Noisy Channel Coding Theorem):</strong>
          For a discrete memoryless channel with capacity \\(C\\):
          <ol>
            <li>For any rate \\(R < C\\), there exist codes with arbitrarily small error probability</li>
            <li>For any rate \\(R > C\\), the error probability is bounded away from zero</li>
          </ol>
          In other words, \\(C\\) is the supremum of achievable communication rates with vanishing error.
        </div>
        <h3>Binary Symmetric Channel</h3>
        <p>
          Consider the binary symmetric channel (BSC) where each bit is flipped with probability \\(p\\):
          $$C_{\\text{BSC}}(p) = 1 - H(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$$
          When \\(p = 0\\) (perfect channel), \\(C = 1\\) bit. When \\(p = 1/2\\) (complete noise), \\(C = 0\\).
        </p>
        <div class="example-box">
          <strong>Example (Binary Erasure Channel):</strong>
          A BEC with erasure probability \\(\\epsilon\\) has capacity:
          $$C_{\\text{BEC}}(\\epsilon) = 1 - \\epsilon$$
          This is intuitive: a fraction \\(1-\\epsilon\\) of bits get through perfectly, so capacity
          is \\(1-\\epsilon\\) bits per channel use.
        </div>
        <h3>Gaussian Channel</h3>
        <p>
          For a continuous Gaussian channel \\(Y = X + N\\) where \\(N \\sim \\mathcal{N}(0, \\sigma^2)\\)
          and \\(X\\) has power constraint \\(\\mathbb{E}[X^2] \\leq P\\):
          $$C = \\frac{1}{2}\\log_2\\left(1 + \\frac{P}{\\sigma^2}\\right)$$
          where \\(P/\\sigma^2\\) is the signal-to-noise ratio (SNR). This is the Shannon-Hartley theorem.
        </p>
      `
    },
    {
      id: 'd25-fisher',
      title: 'Fisher Information',
      content: `
        <p>
          Fisher information quantifies the amount of information a random variable \\(X\\) carries
          about an unknown parameter \\(\\theta\\). It appears in statistical estimation theory and
          connects information theory to differential geometry.
        </p>
        <div class="definition-block">
          <strong>Definition (Fisher Information):</strong>
          For a parametric family \\(f(x; \\theta)\\), the Fisher information is:
          $$I(\\theta) = \\mathbb{E}\\left[\\left(\\frac{\\partial \\log f(X; \\theta)}{\\partial \\theta}\\right)^2\\right]$$
          Equivalently (under regularity conditions):
          $$I(\\theta) = -\\mathbb{E}\\left[\\frac{\\partial^2 \\log f(X; \\theta)}{\\partial \\theta^2}\\right]$$
        </div>
        <p>
          The score function \\(s(X; \\theta) = \\frac{\\partial \\log f(X; \\theta)}{\\partial \\theta}\\)
          has zero mean and variance \\(I(\\theta)\\). Large Fisher information means the likelihood
          function is sharply peaked, allowing precise parameter estimation.
        </p>
        <div class="theorem-block">
          <strong>Theorem (Cramér-Rao Bound):</strong>
          For any unbiased estimator \\(\\hat{\\theta}(X)\\) of \\(\\theta\\):
          $$\\text{Var}(\\hat{\\theta}) \\geq \\frac{1}{I(\\theta)}$$
          The bound is achieved by the maximum likelihood estimator (asymptotically).
        </div>
        <h3>Multivariate Case</h3>
        <p>
          For a vector parameter \\(\\boldsymbol{\\theta} \\in \\mathbb{R}^n\\), the Fisher information matrix is:
          $$I_{ij}(\\boldsymbol{\\theta}) = \\mathbb{E}\\left[\\frac{\\partial \\log f}{\\partial \\theta_i} \\frac{\\partial \\log f}{\\partial \\theta_j}\\right]$$
          The Cramér-Rao bound becomes:
          $$\\text{Cov}(\\hat{\\boldsymbol{\\theta}}) \\geq I(\\boldsymbol{\\theta})^{-1}$$
          in the sense of positive semidefinite matrices.
        </p>
        <div class="example-box">
          <strong>Example (Gaussian):</strong>
          For \\(X \\sim \\mathcal{N}(\\theta, \\sigma^2)\\) with known \\(\\sigma^2\\):
          $$I(\\theta) = \\frac{1}{\\sigma^2}$$
          For \\(n\\) iid observations, \\(I_n(\\theta) = n/\\sigma^2\\), so the variance of the MLE
          is \\(\\sigma^2/n\\), achieving the Cramér-Rao bound.
        </div>
        <h3>Connection to Entropy</h3>
        <p>
          The second-order approximation to KL divergence gives:
          $$D_{\\text{KL}}(P_\\theta \\parallel P_{\\theta + \\delta}) \\approx \\frac{1}{2} I(\\theta) \\delta^2$$
          This shows Fisher information as the local curvature of the KL divergence, forming the
          basis of information geometry.
        </p>
      `
    },
    {
      id: 'd25-processing',
      title: 'Data Processing Inequality',
      content: `
        <p>
          The data processing inequality is a fundamental principle: processing data cannot increase
          the information it contains. This formalizes the intuition that information can only be
          lost, never gained, through deterministic transformations.
        </p>
        <div class="theorem-block">
          <strong>Theorem (Data Processing Inequality):</strong>
          If \\(X \\to Y \\to Z\\) forms a Markov chain (i.e., \\(X\\) and \\(Z\\) are conditionally
          independent given \\(Y\\)), then:
          $$I(X;Y) \\geq I(X;Z)$$
          Moreover, equality holds iff \\(I(X;Y|Z) = 0\\), i.e., \\(X \\to Z \\to Y\\) also forms a Markov chain.
        </div>
        <div class="proof-block">
          <strong>Proof:</strong>
          By the chain rule for mutual information:
          $$I(X;Y,Z) = I(X;Z) + I(X;Y|Z)$$
          $$I(X;Y,Z) = I(X;Y) + I(X;Z|Y)$$
          Since \\(X \\to Y \\to Z\\) is a Markov chain, \\(I(X;Z|Y) = 0\\). Therefore:
          $$I(X;Z) + I(X;Y|Z) = I(X;Y)$$
          Since \\(I(X;Y|Z) \\geq 0\\), we have \\(I(X;Y) \\geq I(X;Z)\\). ∎
        </div>
        <h3>Consequences and Applications</h3>
        <p>
          The data processing inequality has profound implications:
        </p>
        <ul>
          <li><strong>Lossy compression:</strong> Compressed data \\(Z\\) cannot have more information about source \\(X\\) than the original \\(Y\\)</li>
          <li><strong>Sufficient statistics:</strong> \\(T(X)\\) is sufficient for \\(\\theta\\) iff \\(I(\\theta; X) = I(\\theta; T(X))\\)</li>
          <li><strong>Neural networks:</strong> Each layer can only reduce mutual information with the input (unless stochastic)</li>
          <li><strong>Physical measurements:</strong> No measurement apparatus can extract more information than is present</li>
        </ul>
        <div class="theorem-block">
          <strong>Corollary (Sufficient Statistics):</strong>
          A statistic \\(T(X)\\) is sufficient for parameter \\(\\theta\\) if and only if:
          $$I(\\theta; X) = I(\\theta; T(X))$$
          This means \\(T(X)\\) contains all information about \\(\\theta\\) present in \\(X\\).
        </div>
        <h3>Strong Data Processing Inequality</h3>
        <p>
          For certain channels, we can quantify the information loss. If \\(X \\to Y\\) is a channel
          with contraction coefficient \\(\\eta < 1\\):
          $$I(X;Y) \\leq \\eta \\cdot I(X;Z)$$
          for any \\(X \\to Y \\to Z\\). This provides exponential decay rates for iterated applications.
        </p>
      `
    },
    {
      id: 'd25-visualization',
      title: 'Interactive Exploration',
      content: `
        <p>
          Explore information measures and channel capacity through interactive visualizations.
        </p>
        <div id="d25-info-viz"></div>
      `
    },
    {
      id: 'd25-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of rigorous information theory.</p>

        <div class="exercise" id="d25-q1">
          <p><strong>Exercise 1:</strong> A random variable \\(X\\) takes values \\(\\{1, 2, 3, 4\\}\\)
          with probabilities \\(\\{1/2, 1/4, 1/8, 1/8\\}\\). What is \\(H(X)\\)?</p>
          <div class="options">
            <label><input type="radio" name="d25-q1" value="a"> 1.5 bits</label>
            <label><input type="radio" name="d25-q1" value="b"> 1.75 bits</label>
            <label><input type="radio" name="d25-q1" value="c"> 2.0 bits</label>
            <label><input type="radio" name="d25-q1" value="d"> 1.875 bits</label>
          </div>
          <button onclick="window.checkExercise('d25-q1', 'b')">Check Answer</button>
          <div class="feedback" id="d25-q1-feedback"></div>
          <div class="explanation" style="display:none;">
            \\(H(X) = -\\left(\\frac{1}{2}\\log_2\\frac{1}{2} + \\frac{1}{4}\\log_2\\frac{1}{4} + 2 \\cdot \\frac{1}{8}\\log_2\\frac{1}{8}\\right)\\)
            \\(= \\frac{1}{2} + \\frac{1}{2} + \\frac{3}{4} = 1.75\\) bits.
          </div>
        </div>

        <div class="exercise" id="d25-q2">
          <p><strong>Exercise 2:</strong> Which statement about KL divergence is FALSE?</p>
          <div class="options">
            <label><input type="radio" name="d25-q2" value="a"> \\(D_{\\text{KL}}(P \\parallel Q) \\geq 0\\)</label>
            <label><input type="radio" name="d25-q2" value="b"> \\(D_{\\text{KL}}(P \\parallel Q) = D_{\\text{KL}}(Q \\parallel P)\\)</label>
            <label><input type="radio" name="d25-q2" value="c"> \\(D_{\\text{KL}}(P \\parallel Q) = 0\\) iff \\(P = Q\\)</label>
            <label><input type="radio" name="d25-q2" value="d"> \\(D_{\\text{KL}}\\) is convex in the pair \\((P, Q)\\)</label>
          </div>
          <button onclick="window.checkExercise('d25-q2', 'b')">Check Answer</button>
          <div class="feedback" id="d25-q2-feedback"></div>
          <div class="explanation" style="display:none;">
            KL divergence is NOT symmetric: \\(D_{\\text{KL}}(P \\parallel Q) \\neq D_{\\text{KL}}(Q \\parallel P)\\) in general.
            This is why it's called a "divergence" rather than a distance.
          </div>
        </div>

        <div class="exercise" id="d25-q3">
          <p><strong>Exercise 3:</strong> Prove that \\(I(X;Y) = H(X) + H(Y) - H(X,Y)\\) starting from
          the definition \\(I(X;Y) = H(X) - H(X|Y)\\).</p>
          <p>Drag the steps into the correct order:</p>
          <div class="drag-drop-container">
            <div class="drop-zone" data-index="0">Drop step 1 here</div>
            <div class="drop-zone" data-index="1">Drop step 2 here</div>
            <div class="drop-zone" data-index="2">Drop step 3 here</div>
            <div class="drop-zone" data-index="3">Drop step 4 here</div>
          </div>
          <div class="draggable-items">
            <div class="draggable" draggable="true" data-id="a">Start with \\(I(X;Y) = H(X) - H(X|Y)\\)</div>
            <div class="draggable" draggable="true" data-id="b">Use \\(H(X|Y) = H(X,Y) - H(Y)\\)</div>
            <div class="draggable" draggable="true" data-id="c">Substitute to get \\(I(X;Y) = H(X) - [H(X,Y) - H(Y)]\\)</div>
            <div class="draggable" draggable="true" data-id="d">Simplify to \\(I(X;Y) = H(X) + H(Y) - H(X,Y)\\)</div>
          </div>
          <button onclick="window.checkDragDrop('d25-q3', ['a','b','c','d'])">Check Answer</button>
          <div class="feedback" id="d25-q3-feedback"></div>
        </div>

        <div class="exercise" id="d25-q4">
          <p><strong>Exercise 4:</strong> Match each information measure to its formula:</p>
          <div class="matching-container">
            <div class="matching-left">
              <div class="match-item" data-id="1">Shannon Entropy</div>
              <div class="match-item" data-id="2">KL Divergence</div>
              <div class="match-item" data-id="3">Mutual Information</div>
              <div class="match-item" data-id="4">Fisher Information</div>
            </div>
            <div class="matching-right">
              <div class="match-target" data-id="a">\\(\\sum p(x,y) \\log \\frac{p(x,y)}{p(x)p(y)}\\)</div>
              <div class="match-target" data-id="b">\\(-\\sum p(x) \\log p(x)\\)</div>
              <div class="match-target" data-id="c">\\(\\mathbb{E}[(\\partial \\log f/\\partial \\theta)^2]\\)</div>
              <div class="match-target" data-id="d">\\(\\sum p(x) \\log \\frac{p(x)}{q(x)}\\)</div>
            </div>
          </div>
          <button onclick="window.checkMatching('d25-q4', {'1':'b','2':'d','3':'a','4':'c'})">Check Answer</button>
          <div class="feedback" id="d25-q4-feedback"></div>
        </div>

        <div class="exercise" id="d25-q5">
          <p><strong>Exercise 5:</strong> Given Markov chain \\(A \\to B \\to C\\), which inequality follows
          from the data processing inequality?</p>
          <div class="options">
            <label><input type="radio" name="d25-q5" value="a"> \\(I(A;B) \\geq I(B;C)\\)</label>
            <label><input type="radio" name="d25-q5" value="b"> \\(I(A;B) \\geq I(A;C)\\)</label>
            <label><input type="radio" name="d25-q5" value="c"> \\(I(A;C) \\geq I(B;C)\\)</label>
            <label><input type="radio" name="d25-q5" value="d"> \\(H(A) \\geq H(B) \\geq H(C)\\)</label>
          </div>
          <button onclick="window.checkExercise('d25-q5', 'b')">Check Answer</button>
          <div class="feedback" id="d25-q5-feedback"></div>
          <div class="explanation" style="display:none;">
            The data processing inequality states that for Markov chain \\(A \\to B \\to C\\),
            we have \\(I(A;B) \\geq I(A;C)\\). Processing \\(B\\) to get \\(C\\) can only lose
            information about \\(A\\).
          </div>
        </div>
      `
    },
    {
      id: 'd25-bridge',
      title: 'Bridge to Consciousness',
      content: `
        <div class="bridge-statement">
          Information theory quantifies the reduction of uncertainty — bits as the atoms of knowledge.
          Every observation, every measurement, every conscious experience can be understood as a flow
          of information, transforming prior uncertainty into posterior knowledge.
        </div>
        <p>
          The mathematical framework we have developed — entropy, mutual information, channel capacity —
          provides precise language for understanding how systems extract information from their environment.
          Shannon entropy measures the irreducible uncertainty in a probability distribution. KL divergence
          quantifies the cost of using the wrong model. Mutual information captures statistical dependence.
        </p>
        <p>
          But information theory is not merely about communication systems. It is about the fundamental
          limits of knowledge itself. The data processing inequality tells us that no computation can
          create information — it can only transform and potentially lose it. Fisher information bounds
          the precision of statistical inference. Channel capacity defines the ultimate limit of
          reliable communication through noise.
        </p>
        <p>
          These principles extend far beyond classical information theory. They appear in statistical
          mechanics (entropy as disorder), quantum mechanics (von Neumann entropy), computational complexity
          (Kolmogorov complexity), and machine learning (variational inference). Information is the common
          thread connecting probability, computation, and physical law.
        </p>
        <p>
          As we move toward understanding consciousness, information theory provides essential tools.
          Consciousness involves the integration and processing of information. Integrated Information
          Theory (IIT) attempts to quantify consciousness through the irreducibility of information.
          Predictive processing models the brain as performing Bayesian inference, minimizing prediction
          error (KL divergence).
        </p>
        <p>
          <strong>The bit is the atom of knowledge.</strong> From this foundation, we can build toward
          understanding not just communication and computation, but the very nature of awareness,
          experience, and understanding. Information theory is the bridge between probability and
          consciousness, between uncertainty and knowledge, between the physical and the mental.
        </p>
        <div class="next-chapter-preview">
          Next: We formalize computation itself, exploring Turing machines, decidability, and the
          limits of algorithmic knowledge.
        </div>
      `
    }
  ],
  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Initialize information visualization
    const vizContainer = main.querySelector('#d25-info-viz')
    if (vizContainer) {
      initInfoVisualization(vizContainer)
    }

    // Initialize drag-and-drop for exercise 3
    initDragDrop()

    // Initialize matching for exercise 4
    initMatching()
  },
  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

function initInfoVisualization(container) {
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
      <div>
        <h3>KL Divergence Explorer</h3>
        <div id="d25-kl-canvas-container"></div>
        <div id="d25-kl-controls" style="margin-top: 1rem;">
          <p style="font-size: 0.9rem; margin-bottom: 0.5rem;">
            Click and drag bars to adjust probability distributions (they auto-normalize).
          </p>
          <div id="d25-kl-stats" style="font-family: 'Courier New', monospace; font-size: 0.85rem; line-height: 1.6;">
          </div>
        </div>
      </div>
      <div>
        <h3>Channel Capacity</h3>
        <div id="d25-channel-canvas-container"></div>
        <div id="d25-channel-controls" style="margin-top: 1rem;">
          <label style="display: block; margin-bottom: 0.5rem;">
            Noise parameter p: <span id="d25-noise-val">0.10</span>
            <input type="range" id="d25-noise-slider" min="0" max="0.5" step="0.01" value="0.1"
                   style="width: 100%; margin-top: 0.3rem;">
          </label>
          <div id="d25-channel-stats" style="font-family: 'Courier New', monospace; font-size: 0.85rem; line-height: 1.6; margin-top: 1rem;">
          </div>
        </div>
      </div>
    </div>
  `

  const klContainer = container.querySelector('#d25-kl-canvas-container')
  const channelContainer = container.querySelector('#d25-channel-canvas-container')

  const klCanvas = createCanvas(klContainer, { height: 300 })
  const channelCanvas = createCanvas(channelContainer, { height: 300 })

  // KL Divergence state
  const klState = {
    n: 5,
    P: [0.3, 0.25, 0.2, 0.15, 0.1],
    Q: [0.2, 0.2, 0.2, 0.2, 0.2],
    dragging: null,
    dragDist: null
  }

  // Channel state
  const channelState = {
    p: 0.1
  }

  // KL visualization
  function drawKLViz() {
    const { ctx, width, height } = klCanvas
    clearCanvas(klCanvas)

    const barWidth = width / (klState.n * 2 + 1)
    const maxHeight = height - 80

    // Draw P distribution (blue)
    ctx.fillStyle = '#4488ff'
    for (let i = 0; i < klState.n; i++) {
      const x = (i * 2 + 0.5) * barWidth
      const h = klState.P[i] * maxHeight / Math.max(...klState.P, ...klState.Q)
      ctx.fillRect(x, height - 60 - h, barWidth * 0.8, h)
    }

    // Draw Q distribution (orange)
    ctx.fillStyle = '#ff8844'
    for (let i = 0; i < klState.n; i++) {
      const x = (i * 2 + 1.5) * barWidth
      const h = klState.Q[i] * maxHeight / Math.max(...klState.P, ...klState.Q)
      ctx.fillRect(x, height - 60 - h, barWidth * 0.8, h)
    }

    // Labels
    ctx.fillStyle = '#ffffff'
    ctx.font = '12px sans-serif'
    ctx.textAlign = 'center'
    for (let i = 0; i < klState.n; i++) {
      ctx.fillText(`${i + 1}`, (i * 2 + 1) * barWidth, height - 40)
    }

    // Legend
    ctx.fillStyle = '#4488ff'
    ctx.fillRect(20, height - 25, 15, 15)
    ctx.fillStyle = '#ffffff'
    ctx.fillText('P', 50, height - 13)

    ctx.fillStyle = '#ff8844'
    ctx.fillRect(80, height - 25, 15, 15)
    ctx.fillStyle = '#ffffff'
    ctx.fillText('Q', 110, height - 13)

    // Compute information measures
    const HP = -klState.P.reduce((sum, p) => sum + (p > 0 ? p * Math.log2(p) : 0), 0)
    const HQ = -klState.Q.reduce((sum, q) => sum + (q > 0 ? q * Math.log2(q) : 0), 0)
    const DKL_PQ = klState.P.reduce((sum, p, i) =>
      sum + (p > 0 && klState.Q[i] > 0 ? p * Math.log2(p / klState.Q[i]) : 0), 0)
    const DKL_QP = klState.Q.reduce((sum, q, i) =>
      sum + (q > 0 && klState.P[i] > 0 ? q * Math.log2(q / klState.P[i]) : 0), 0)

    const statsDiv = container.querySelector('#d25-kl-stats')
    statsDiv.innerHTML = `
      H(P) = ${HP.toFixed(3)} bits<br>
      H(Q) = ${HQ.toFixed(3)} bits<br>
      D<sub>KL</sub>(P || Q) = ${DKL_PQ.toFixed(3)} bits<br>
      D<sub>KL</sub>(Q || P) = ${DKL_QP.toFixed(3)} bits<br>
      <span style="color: #ffaa44; font-size: 0.8rem;">Note: KL divergence is not symmetric!</span>
    `
  }

  // KL interaction
  klCanvas.canvas.addEventListener('mousedown', (e) => {
    const rect = klCanvas.canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const barWidth = klCanvas.width / (klState.n * 2 + 1)

    // Check if clicking on P or Q bar
    for (let i = 0; i < klState.n; i++) {
      const xP = (i * 2 + 0.5) * barWidth
      const xQ = (i * 2 + 1.5) * barWidth

      if (Math.abs(x - xP - barWidth * 0.4) < barWidth * 0.4) {
        klState.dragging = i
        klState.dragDist = 'P'
        return
      }
      if (Math.abs(x - xQ - barWidth * 0.4) < barWidth * 0.4) {
        klState.dragging = i
        klState.dragDist = 'Q'
        return
      }
    }
  })

  klCanvas.canvas.addEventListener('mousemove', (e) => {
    if (klState.dragging === null) return

    const rect = klCanvas.canvas.getBoundingClientRect()
    const y = e.clientY - rect.top
    const maxHeight = klCanvas.height - 80
    const newVal = Math.max(0.01, Math.min(1, (klCanvas.height - 60 - y) / maxHeight * 0.5))

    if (klState.dragDist === 'P') {
      klState.P[klState.dragging] = newVal
      // Normalize
      const sum = klState.P.reduce((a, b) => a + b, 0)
      klState.P = klState.P.map(p => p / sum)
    } else {
      klState.Q[klState.dragging] = newVal
      const sum = klState.Q.reduce((a, b) => a + b, 0)
      klState.Q = klState.Q.map(q => q / sum)
    }

    drawKLViz()
  })

  klCanvas.canvas.addEventListener('mouseup', () => {
    klState.dragging = null
    klState.dragDist = null
  })

  // Channel visualization
  function drawChannelViz() {
    const { ctx, width, height } = channelCanvas
    clearCanvas(channelCanvas)

    const p = channelState.p

    // Draw binary symmetric channel diagram
    const leftX = width * 0.2
    const rightX = width * 0.8
    const topY = height * 0.3
    const botY = height * 0.7

    // Input nodes
    ctx.beginPath()
    ctx.arc(leftX, topY, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#4488ff'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(leftX, botY, 8, 0, Math.PI * 2)
    ctx.fill()

    // Output nodes
    ctx.beginPath()
    ctx.arc(rightX, topY, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#44ff88'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(rightX, botY, 8, 0, Math.PI * 2)
    ctx.fill()

    // Arrows
    ctx.strokeStyle = withAlpha('#ffffff', 0.6)
    ctx.lineWidth = 2

    // 0 -> 0 (probability 1-p)
    ctx.beginPath()
    ctx.moveTo(leftX + 8, topY)
    ctx.lineTo(rightX - 8, topY)
    ctx.stroke()

    // 0 -> 1 (probability p)
    ctx.beginPath()
    ctx.moveTo(leftX + 8, topY)
    ctx.lineTo(rightX - 8, botY)
    ctx.stroke()

    // 1 -> 0 (probability p)
    ctx.beginPath()
    ctx.moveTo(leftX + 8, botY)
    ctx.lineTo(rightX - 8, topY)
    ctx.stroke()

    // 1 -> 1 (probability 1-p)
    ctx.beginPath()
    ctx.moveTo(leftX + 8, botY)
    ctx.lineTo(rightX - 8, botY)
    ctx.stroke()

    // Labels
    ctx.fillStyle = '#ffffff'
    ctx.font = '14px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('0', leftX - 20, topY + 5)
    ctx.fillText('1', leftX - 20, botY + 5)
    ctx.fillText('0', rightX + 20, topY + 5)
    ctx.fillText('1', rightX + 20, botY + 5)

    ctx.font = '12px sans-serif'
    ctx.fillText(`1-p`, width * 0.5, topY - 10)
    ctx.fillText(`p`, width * 0.5, botY + 20)

    ctx.fillText('Input', leftX, height - 20)
    ctx.fillText('Output', rightX, height - 20)

    // Compute capacity
    const H_p = p === 0 || p === 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p))
    const C = 1 - H_p

    const statsDiv = container.querySelector('#d25-channel-stats')
    statsDiv.innerHTML = `
      BSC with crossover probability p = ${p.toFixed(3)}<br>
      H(p) = ${H_p.toFixed(3)} bits<br>
      <strong>Capacity C = ${C.toFixed(3)} bits</strong><br>
      <span style="color: #44ff88; font-size: 0.8rem;">
        Maximum achievable rate for reliable communication
      </span>
    `
  }

  // Channel interaction
  const noiseSlider = container.querySelector('#d25-noise-slider')
  const noiseVal = container.querySelector('#d25-noise-val')

  noiseSlider.addEventListener('input', (e) => {
    channelState.p = parseFloat(e.target.value)
    noiseVal.textContent = channelState.p.toFixed(2)
    drawChannelViz()
  })

  // Animation loop
  function animate() {
    const animId = requestAnimationFrame(animate)
    klCanvas._cleanup = () => cancelAnimationFrame(animId)
  }
  animate()

  // Initial draw
  drawKLViz()
  drawChannelViz()

  if (klCanvas._cleanup) cleanupFns.push(klCanvas._cleanup)
  if (channelCanvas._cleanup) cleanupFns.push(channelCanvas._cleanup)
}

function initDragDrop() {
  let draggedElement = null

  document.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('draggable')) {
      draggedElement = e.target
      e.target.style.opacity = '0.5'
    }
  })

  document.addEventListener('dragend', (e) => {
    if (e.target.classList.contains('draggable')) {
      e.target.style.opacity = '1'
    }
  })

  document.addEventListener('dragover', (e) => {
    if (e.target.classList.contains('drop-zone')) {
      e.preventDefault()
    }
  })

  document.addEventListener('drop', (e) => {
    if (e.target.classList.contains('drop-zone') && draggedElement) {
      e.preventDefault()
      e.target.textContent = draggedElement.textContent
      e.target.dataset.value = draggedElement.dataset.id
      e.target.style.backgroundColor = 'rgba(170, 136, 255, 0.2)'
    }
  })
}

function initMatching() {
  let selectedLeft = null
  let matches = {}

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('match-item')) {
      // Deselect previous
      document.querySelectorAll('.match-item').forEach(el => el.classList.remove('selected'))
      selectedLeft = e.target.dataset.id
      e.target.classList.add('selected')
    } else if (e.target.classList.contains('match-target') && selectedLeft) {
      matches[selectedLeft] = e.target.dataset.id
      e.target.style.backgroundColor = 'rgba(170, 136, 255, 0.2)'
      e.target.textContent = '✓ ' + e.target.textContent.replace('✓ ', '')
      selectedLeft = null
      document.querySelectorAll('.match-item').forEach(el => el.classList.remove('selected'))
    }
  })

  window.currentMatches = matches
}

// Exercise checking functions (would be implemented in main app)
if (typeof window !== 'undefined') {
  window.checkExercise = function(id, correctAnswer) {
    const selected = document.querySelector(`input[name="${id}"]:checked`)
    const feedback = document.getElementById(`${id}-feedback`)
    const explanation = document.querySelector(`#${id} .explanation`)

    if (!selected) {
      feedback.innerHTML = '<span style="color: #ff8844;">Please select an answer.</span>'
      return
    }

    if (selected.value === correctAnswer) {
      feedback.innerHTML = '<span style="color: #44ff88;">Correct!</span>'
      if (explanation) explanation.style.display = 'block'
    } else {
      feedback.innerHTML = '<span style="color: #ff4444;">Incorrect. Try again.</span>'
    }
  }

  window.checkDragDrop = function(id, correctOrder) {
    const dropZones = document.querySelectorAll(`#${id} .drop-zone`)
    const feedback = document.getElementById(`${id}-feedback`)
    let correct = true

    dropZones.forEach((zone, i) => {
      if (zone.dataset.value !== correctOrder[i]) {
        correct = false
      }
    })

    if (correct) {
      feedback.innerHTML = '<span style="color: #44ff88;">Correct! You have properly ordered the proof steps.</span>'
    } else {
      feedback.innerHTML = '<span style="color: #ff4444;">Not quite. Check the logical flow of the proof.</span>'
    }
  }

  window.checkMatching = function(id, correctMatches) {
    const feedback = document.getElementById(`${id}-feedback`)
    const matches = window.currentMatches || {}

    let correct = true
    for (const [key, value] of Object.entries(correctMatches)) {
      if (matches[key] !== value) {
        correct = false
        break
      }
    }

    if (correct && Object.keys(matches).length === Object.keys(correctMatches).length) {
      feedback.innerHTML = '<span style="color: #44ff88;">Perfect! All measures matched correctly.</span>'
    } else {
      feedback.innerHTML = '<span style="color: #ff4444;">Some matches are incorrect. Review the definitions.</span>'
    }
  }
}

export default chapter
