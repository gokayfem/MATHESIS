import { createCanvas, clearCanvas, drawGlow, drawParticle, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd02',
  title: 'The Argument',
  subtitle: 'Proofs',
  theme: { accent: '#00f0ff', bg: '#050510' },
  heroImage: '../images-deep/d02.png',
  sections: [
    {
      id: 'intro',
      title: 'The Foundation of Certainty',
      content: `
        <p>Mathematics is unique among the sciences: its truths are not discovered through experiment, but established through <strong>proof</strong>. A mathematical proof is a logical argument that demonstrates, beyond any doubt, that a statement must be true.</p>

        <p>Unlike empirical evidence that can suggest or support a claim, a proof provides absolute certainty. It is the mechanism by which mathematical knowledge is built, layer by layer, from fundamental axioms to complex theorems.</p>

        <div class="definition-block">
          <strong>Definition: Mathematical Proof</strong>
          <p>A <em>proof</em> is a finite sequence of logical deductions, starting from axioms and previously established theorems, that demonstrates the truth of a mathematical statement.</p>
        </div>

        <p>In this chapter, we explore the fundamental techniques of mathematical proof: the tools that allow us to transform intuition into certainty, and conjecture into knowledge.</p>
      `
    },

    {
      id: 'direct-proof',
      title: 'Direct Proof',
      content: `
        <p>The most straightforward method of proof is the <strong>direct proof</strong>. To prove a statement of the form "if $P$ then $Q$" (written $P \\Rightarrow Q$), we assume $P$ is true and use logical steps to show that $Q$ must follow.</p>

        <div class="definition-block">
          <strong>Direct Proof Structure</strong>
          <p>To prove $P \\Rightarrow Q$ directly:</p>
          <ol>
            <li>Assume $P$ is true</li>
            <li>Through a sequence of logical steps, each justified by definitions, axioms, or previously proven theorems</li>
            <li>Arrive at the conclusion that $Q$ is true</li>
          </ol>
        </div>

        <div class="theorem-block">
          <strong>Theorem 1: Sum of Even Integers</strong>
          <p>If $m$ and $n$ are even integers, then $m + n$ is even.</p>
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          <p><em>Assume</em> $m$ and $n$ are even integers.</p>
          <p>By the definition of even numbers, there exist integers $a$ and $b$ such that:
          $$m = 2a \\quad \\text{and} \\quad n = 2b$$</p>
          <p>Consider their sum:
          $$m + n = 2a + 2b = 2(a + b)$$</p>
          <p>Since $a$ and $b$ are integers, their sum $(a + b)$ is also an integer. Let $c = a + b$.</p>
          <p>Then $m + n = 2c$ where $c$ is an integer, which means $m + n$ is even by definition.</p>
          <p style="text-align: right;">∎</p>
        </div>

        <p>Notice the structure: we began with our assumption, unpacked definitions, performed algebraic manipulation, and arrived at our conclusion. Each step follows necessarily from the previous one.</p>
      `
    },

    {
      id: 'contradiction',
      title: 'Proof by Contradiction',
      content: `
        <p>Sometimes the most elegant way to prove a statement is to assume it's false and show that this assumption leads to an impossibility. This technique is called <strong>proof by contradiction</strong> (or <em>reductio ad absurdum</em>).</p>

        <div class="definition-block">
          <strong>Proof by Contradiction Structure</strong>
          <p>To prove a statement $P$ by contradiction:</p>
          <ol>
            <li>Assume $\\neg P$ (the negation of $P$) is true</li>
            <li>Through logical deduction, derive a contradiction (a statement that is both true and false, or that contradicts a known fact)</li>
            <li>Conclude that the assumption $\\neg P$ must be false, therefore $P$ must be true</li>
          </ol>
        </div>

        <p>This method is particularly powerful for proving statements about irrationality, infinitude, and non-existence.</p>

        <div class="theorem-block">
          <strong>Theorem 2: Irrationality of √2</strong>
          <p>The number $\\sqrt{2}$ is irrational.</p>
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          <p><em>Assume for contradiction</em> that $\\sqrt{2}$ is rational.</p>
          <p>Then there exist integers $a$ and $b$ with $b \\neq 0$ such that:
          $$\\sqrt{2} = \\frac{a}{b}$$
          where $a$ and $b$ have no common factors (the fraction is in lowest terms).</p>
          <p>Squaring both sides:
          $$2 = \\frac{a^2}{b^2}$$
          $$2b^2 = a^2$$</p>
          <p>This means $a^2$ is even. Since the square of an odd number is odd, $a$ itself must be even. So we can write $a = 2k$ for some integer $k$.</p>
          <p>Substituting:
          $$2b^2 = (2k)^2 = 4k^2$$
          $$b^2 = 2k^2$$</p>
          <p>This means $b^2$ is even, so $b$ is even.</p>
          <p>But now both $a$ and $b$ are even, meaning they share a common factor of 2. This <strong>contradicts</strong> our assumption that $a$ and $b$ have no common factors.</p>
          <p>Since our assumption leads to a contradiction, $\\sqrt{2}$ cannot be rational. Therefore, $\\sqrt{2}$ is irrational.</p>
          <p style="text-align: right;">∎</p>
        </div>
      `
    },

    {
      id: 'contrapositive',
      title: 'Proof by Contrapositive',
      content: `
        <p>A closely related technique exploits a logical equivalence: the statement $P \\Rightarrow Q$ is logically equivalent to its <strong>contrapositive</strong> $\\neg Q \\Rightarrow \\neg P$.</p>

        <div class="definition-block">
          <strong>Contrapositive</strong>
          <p>The contrapositive of the implication $P \\Rightarrow Q$ is $\\neg Q \\Rightarrow \\neg P$.</p>
          <p>These statements are <em>logically equivalent</em>: if one is true, the other must also be true.</p>
        </div>

        <p>Sometimes proving the contrapositive is easier than proving the original statement directly.</p>

        <div class="theorem-block">
          <strong>Theorem 3: Square and Evenness</strong>
          <p>If $n^2$ is even, then $n$ is even.</p>
        </div>

        <div class="proof-block">
          <strong>Proof (by contrapositive):</strong>
          <p>We prove the contrapositive: If $n$ is not even (i.e., $n$ is odd), then $n^2$ is not even (i.e., $n^2$ is odd).</p>
          <p><em>Assume</em> $n$ is odd. Then by definition, $n = 2k + 1$ for some integer $k$.</p>
          <p>Consider $n^2$:
          $$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$$</p>
          <p>Let $m = 2k^2 + 2k$, which is an integer. Then:
          $$n^2 = 2m + 1$$</p>
          <p>By definition, this means $n^2$ is odd.</p>
          <p>We have proven the contrapositive, therefore the original statement is true.</p>
          <p style="text-align: right;">∎</p>
        </div>

        <p><strong>Note:</strong> Beware the <em>converse</em> ($Q \\Rightarrow P$) and <em>inverse</em> ($\\neg P \\Rightarrow \\neg Q$), which are NOT equivalent to the original statement.</p>
      `
    },

    {
      id: 'induction',
      title: 'Mathematical Induction',
      content: `
        <p>How do we prove a statement is true for all natural numbers? We cannot check each case individually—there are infinitely many! Instead, we use <strong>mathematical induction</strong>, which works like a chain of dominoes.</p>

        <div class="definition-block">
          <strong>Principle of Mathematical Induction</strong>
          <p>To prove a statement $P(n)$ is true for all natural numbers $n \\geq n_0$:</p>
          <ol>
            <li><strong>Base Case:</strong> Prove $P(n_0)$ is true</li>
            <li><strong>Inductive Step:</strong> Prove that if $P(k)$ is true for an arbitrary $k \\geq n_0$ (the <em>inductive hypothesis</em>), then $P(k+1)$ is also true</li>
          </ol>
          <p>By the principle of induction, $P(n)$ is true for all $n \\geq n_0$.</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem 4: Sum of First n Natural Numbers</strong>
          <p>For all natural numbers $n \\geq 1$:
          $$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$$</p>
        </div>

        <div class="proof-block">
          <strong>Proof (by induction):</strong>
          <p><strong>Base Case ($n = 1$):</strong></p>
          <p>Left side: $\\sum_{i=1}^{1} i = 1$</p>
          <p>Right side: $\\frac{1(1+1)}{2} = \\frac{2}{2} = 1$</p>
          <p>The base case holds. ✓</p>

          <p><strong>Inductive Step:</strong></p>
          <p><em>Inductive Hypothesis:</em> Assume that for some $k \\geq 1$:
          $$\\sum_{i=1}^{k} i = \\frac{k(k+1)}{2}$$</p>
          <p><em>Goal:</em> Prove that:
          $$\\sum_{i=1}^{k+1} i = \\frac{(k+1)(k+2)}{2}$$</p>
          <p>Starting from the left side:
          $$\\sum_{i=1}^{k+1} i = \\left(\\sum_{i=1}^{k} i\\right) + (k+1)$$</p>
          <p>By the inductive hypothesis:
          $$= \\frac{k(k+1)}{2} + (k+1)$$</p>
          <p>Factor out $(k+1)$:
          $$= (k+1)\\left(\\frac{k}{2} + 1\\right) = (k+1)\\left(\\frac{k+2}{2}\\right) = \\frac{(k+1)(k+2)}{2}$$</p>
          <p>This is exactly what we wanted to prove.</p>
          <p>By the principle of mathematical induction, the formula holds for all $n \\geq 1$.</p>
          <p style="text-align: right;">∎</p>
        </div>
      `
    },

    {
      id: 'strong-induction',
      title: 'Strong Induction',
      content: `
        <p>Sometimes proving $P(k+1)$ requires knowing not just that $P(k)$ is true, but that $P(1), P(2), \\ldots, P(k)$ are all true. This variant is called <strong>strong induction</strong>.</p>

        <div class="definition-block">
          <strong>Principle of Strong Induction</strong>
          <p>To prove a statement $P(n)$ is true for all $n \\geq n_0$:</p>
          <ol>
            <li><strong>Base Case:</strong> Prove $P(n_0)$ is true (sometimes multiple base cases are needed)</li>
            <li><strong>Strong Inductive Step:</strong> Prove that if $P(n_0), P(n_0+1), \\ldots, P(k)$ are all true for an arbitrary $k \\geq n_0$, then $P(k+1)$ is also true</li>
          </ol>
        </div>

        <p>Strong induction is particularly useful for recursive definitions and proving properties of algorithms.</p>

        <div class="theorem-block">
          <strong>Example: Fundamental Theorem of Arithmetic</strong>
          <p>Every integer $n \\geq 2$ can be written as a product of prime numbers.</p>
        </div>

        <div class="proof-block">
          <strong>Proof (by strong induction):</strong>
          <p><strong>Base Case ($n = 2$):</strong> The number 2 is itself prime, so it is a product of primes (a product with one factor). ✓</p>

          <p><strong>Strong Inductive Step:</strong></p>
          <p><em>Strong Inductive Hypothesis:</em> Assume that for all integers $m$ with $2 \\leq m \\leq k$, $m$ can be written as a product of primes.</p>
          <p><em>Goal:</em> Prove that $k+1$ can be written as a product of primes.</p>
          <p><strong>Case 1:</strong> If $k+1$ is prime, then it is a product of primes (itself). ✓</p>
          <p><strong>Case 2:</strong> If $k+1$ is composite, then $k+1 = ab$ where $2 \\leq a \\leq k$ and $2 \\leq b \\leq k$.</p>
          <p>By the strong inductive hypothesis, both $a$ and $b$ can be written as products of primes. Therefore, $k+1 = ab$ is also a product of primes. ✓</p>
          <p>By strong induction, every integer $n \\geq 2$ can be written as a product of primes.</p>
          <p style="text-align: right;">∎</p>
        </div>
      `
    },

    {
      id: 'proof-tree',
      title: 'Interactive: Proof Tree Explorer',
      content: `
        <p>Mathematical proofs form logical tree structures: each statement branches from previous assumptions and lemmas. Explore this interactive proof tree to see how a complex proof is built from simpler components.</p>
        <div id="proof-tree-container" style="margin: 30px 0;"></div>
        <p><em>Click on nodes to expand/collapse branches and reveal the logical structure of the proof.</em></p>
      `
    },

    {
      id: 'strategies',
      title: 'Proof Strategies',
      content: `
        <p>Choosing the right proof technique is an art. Here's a guide to help you decide:</p>

        <div class="definition-block">
          <strong>When to Use Each Technique</strong>

          <p><strong>Direct Proof:</strong> Use when the path from hypothesis to conclusion is clear. Best for:</p>
          <ul>
            <li>Proving properties that follow from definitions</li>
            <li>Algebraic identities and inequalities</li>
            <li>Simple logical implications</li>
          </ul>

          <p><strong>Proof by Contradiction:</strong> Use when assuming the opposite leads somewhere. Best for:</p>
          <ul>
            <li>Proving irrationality or uniqueness</li>
            <li>Statements involving "no," "none," or "never"</li>
            <li>When direct proof seems unclear but the negation is concrete</li>
          </ul>

          <p><strong>Proof by Contrapositive:</strong> Use when the negations are simpler. Best for:</p>
          <ul>
            <li>Implications where the conclusion's negation is easier to work with</li>
            <li>Number theory (divisibility, evenness/oddness)</li>
            <li>When direct proof leads to complex case analysis</li>
          </ul>

          <p><strong>Mathematical Induction:</strong> Use for statements about all natural numbers. Best for:</p>
          <ul>
            <li>Formulas involving sums, products, or sequences</li>
            <li>Properties of recursively defined objects</li>
            <li>Divisibility statements for all $n$</li>
          </ul>

          <p><strong>Strong Induction:</strong> Use when the $(k+1)$ case needs multiple previous cases. Best for:</p>
          <ul>
            <li>Recursive algorithms and data structures</li>
            <li>Game theory and combinatorics</li>
            <li>When $P(k+1)$ depends on $P(k-1), P(k-2)$, etc.</li>
          </ul>
        </div>

        <p>Remember: a proof is a conversation with the reader. Each step should be justified, and the logical flow should be clear. With practice, you'll develop intuition for which technique to apply.</p>
      `
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <div class="exercise-block">
          <p><strong>Exercise 1:</strong> Which proof technique is used in the following argument?</p>
          <p><em>"Suppose $n$ is an integer and $3n + 2$ is even. Then $3n + 2 = 2k$ for some integer $k$. This gives $3n = 2k - 2 = 2(k-1)$, so $n = \\frac{2(k-1)}{3}$. For $n$ to be an integer, we must have... (argument continues)"</em></p>
          <div class="mcq" data-question="d02-q1">
            <label><input type="radio" name="d02-q1" value="A"> Direct proof</label><br>
            <label><input type="radio" name="d02-q1" value="B"> Proof by contradiction</label><br>
            <label><input type="radio" name="d02-q1" value="C"> Proof by contrapositive</label><br>
            <label><input type="radio" name="d02-q1" value="D"> Mathematical induction</label>
          </div>
          <div class="feedback" data-answer="d02-q1" data-correct="A"></div>
        </div>

        <div class="exercise-block">
          <p><strong>Exercise 2:</strong> Complete the proof that $\\sqrt{3}$ is irrational.</p>
          <p>Assume $\\sqrt{3} = \\frac{a}{b}$ in lowest terms. Then $3b^2 = a^2$, so $a^2$ is divisible by 3.</p>
          <p><strong>What can we conclude next?</strong></p>
          <div class="mcq" data-question="d02-q2">
            <label><input type="radio" name="d02-q2" value="A"> $a$ is divisible by 3</label><br>
            <label><input type="radio" name="d02-q2" value="B"> $a$ is divisible by 9</label><br>
            <label><input type="radio" name="d02-q2" value="C"> $b$ is divisible by 3</label><br>
            <label><input type="radio" name="d02-q2" value="D"> The proof is complete</label>
          </div>
          <div class="feedback" data-answer="d02-q2" data-correct="A"></div>
          <p class="hint"><em>Hint: If a prime $p$ divides $a^2$, then $p$ divides $a$.</em></p>
        </div>

        <div class="exercise-block">
          <p><strong>Exercise 3:</strong> Consider the statement: "For all $n \\geq 1$, $2^n > n$."</p>
          <p><strong>What is the inductive hypothesis when proving this by induction?</strong></p>
          <div class="mcq" data-question="d02-q3">
            <label><input type="radio" name="d02-q3" value="A"> $2^1 > 1$</label><br>
            <label><input type="radio" name="d02-q3" value="B"> $2^k > k$ for some specific $k \\geq 1$</label><br>
            <label><input type="radio" name="d02-q3" value="C"> $2^{k+1} > k+1$</label><br>
            <label><input type="radio" name="d02-q3" value="D"> $2^n > n$ for all $n \\geq 1$</label>
          </div>
          <div class="feedback" data-answer="d02-q3" data-correct="B"></div>
        </div>

        <div class="exercise-block">
          <p><strong>Exercise 4:</strong> Arrange the following steps to form a complete direct proof of: "If $x$ and $y$ are odd integers, then $xy$ is odd."</p>
          <div class="drag-drop" data-question="d02-q4">
            <div class="drop-zone" data-index="0"></div>
            <div class="drop-zone" data-index="1"></div>
            <div class="drop-zone" data-index="2"></div>
            <div class="drop-zone" data-index="3"></div>
            <div class="drop-zone" data-index="4"></div>
            <div class="draggable-container">
              <div class="draggable" data-step="0">Assume $x$ and $y$ are odd integers.</div>
              <div class="draggable" data-step="1">Then $x = 2a+1$ and $y = 2b+1$ for some integers $a$ and $b$.</div>
              <div class="draggable" data-step="2">Consider $xy = (2a+1)(2b+1) = 4ab + 2a + 2b + 1$.</div>
              <div class="draggable" data-step="3">Factoring: $xy = 2(2ab + a + b) + 1$.</div>
              <div class="draggable" data-step="4">Since $2ab + a + b$ is an integer, $xy$ is odd by definition.</div>
            </div>
          </div>
          <div class="feedback" data-answer="d02-q4" data-correct="0,1,2,3,4"></div>
        </div>

        <div class="exercise-block">
          <p><strong>Exercise 5:</strong> Identify the error in this "proof":</p>
          <p><em>Claim: All horses are the same color.</em></p>
          <p><em>Proof (by induction): Base case ($n=1$): A set of 1 horse has all horses the same color. ✓</em></p>
          <p><em>Inductive step: Assume any set of $k$ horses has all horses the same color. Consider a set of $k+1$ horses. Remove one horse; the remaining $k$ horses are all the same color by the hypothesis. Put that horse back and remove a different one; those $k$ horses are also all the same color. Therefore all $k+1$ horses are the same color. ✓</em></p>
          <p><strong>What is wrong with this argument?</strong></p>
          <div class="mcq" data-question="d02-q5">
            <label><input type="radio" name="d02-q5" value="A"> The base case is false</label><br>
            <label><input type="radio" name="d02-q5" value="B"> The inductive step fails when $k=1$ (going from 1 to 2 horses)</label><br>
            <label><input type="radio" name="d02-q5" value="C"> Strong induction should be used instead</label><br>
            <label><input type="radio" name="d02-q5" value="D"> The argument is actually correct</label>
          </div>
          <div class="feedback" data-answer="d02-q5" data-correct="B"></div>
          <p class="hint"><em>Hint: Think about what happens with $k=1$ and $k+1=2$ horses.</em></p>
        </div>
      `
    },

    {
      id: 'bridge',
      title: 'Bridge: The Architecture of Truth',
      content: `
        <p>Proofs are more than mechanical derivations—they are the architecture of mathematical truth. Each proof technique we've explored is a tool for transforming uncertainty into certainty, conjecture into theorem.</p>

        <p>Direct proof mirrors the straightforward logic of cause and effect. Contradiction harnesses the power of impossibility. Contrapositive reveals hidden symmetries in logical structure. Induction tames the infinite through recursion.</p>

        <p>Together, these techniques form the foundation of rigorous mathematical thought. They allow us to:</p>
        <ul>
          <li>Establish truths that hold for infinitely many cases</li>
          <li>Discover properties of objects we cannot directly observe</li>
          <li>Build towering structures of knowledge on solid foundations</li>
          <li>Communicate mathematical ideas with perfect precision</li>
        </ul>

        <p>As you progress deeper into mathematics, you'll find that proof is not just a means to an end—it is the essence of mathematical understanding. To prove is to truly know.</p>

        <p>In our next chapter, we'll explore how these proof techniques apply to one of mathematics' most fundamental structures: sets and their relationships.</p>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Initialize proof tree visualization
    const container = main.querySelector('#proof-tree-container')
    if (container) {
      initProofTree(container)
    }

    // Initialize drag-drop
    initDragDrop(main)
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) {}
    }
    cleanupFns = []
  }
}

// Proof Tree Visualization
function initProofTree(container) {
  const { canvas, ctx } = createCanvas(container, { height: 420 })

  // Proof tree data structure
  const tree = {
    text: "√2 is irrational",
    expanded: true,
    x: 400, y: 40,
    children: [
      {
        text: "Assume √2 = a/b (lowest terms)",
        expanded: false,
        x: 400, y: 120,
        children: [
          {
            text: "Then 2b² = a²",
            expanded: false,
            x: 250, y: 200,
            children: [
              {
                text: "a² is even",
                expanded: false,
                x: 200, y: 280,
                children: [
                  { text: "a is even", expanded: false, x: 150, y: 360, children: [] },
                  { text: "a = 2k", expanded: false, x: 250, y: 360, children: [] }
                ]
              }
            ]
          },
          {
            text: "Substitute a = 2k",
            expanded: false,
            x: 550, y: 200,
            children: [
              {
                text: "2b² = 4k²",
                expanded: false,
                x: 500, y: 280,
                children: [
                  { text: "b² = 2k²", expanded: false, x: 450, y: 360, children: [] },
                  { text: "b is even", expanded: false, x: 550, y: 360, children: [] }
                ]
              },
              {
                text: "Contradiction!",
                expanded: false,
                x: 650, y: 280,
                children: []
              }
            ]
          }
        ]
      }
    ]
  }

  let hoveredNode = null

  function getAllNodes(node, list = []) {
    list.push(node)
    if (node.expanded) {
      for (const child of node.children) {
        getAllNodes(child, list)
      }
    }
    return list
  }

  function drawNode(node, isHovered) {
    const radius = 12

    // Node circle with glow if hovered
    if (isHovered) {
      drawGlow(ctx, node.x, node.y, radius + 8, '#00f0ff', 0.6)
    }

    ctx.fillStyle = node.expanded ? '#00f0ff' : '#0080aa'
    ctx.beginPath()
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
    ctx.fill()

    // Border
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.stroke()

    // Expansion indicator
    if (node.children.length > 0) {
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 14px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.expanded ? '−' : '+', node.x, node.y)
    }

    // Text label
    ctx.fillStyle = '#ffffff'
    ctx.font = '13px "Courier New", monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(node.text, node.x, node.y + radius + 6)
  }

  function drawEdge(x1, y1, x2, y2) {
    ctx.strokeStyle = withAlpha('#00f0ff', 0.4)
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(x1, y1 + 12)
    ctx.lineTo(x2, y2 - 12)
    ctx.stroke()
  }

  function drawTree(node) {
    if (node.expanded && node.children.length > 0) {
      for (const child of node.children) {
        drawEdge(node.x, node.y, child.x, child.y)
        drawTree(child)
      }
    }
  }

  function render() {
    clearCanvas(ctx, canvas.width, canvas.height, '#050510')

    // Draw all edges first
    drawTree(tree)

    // Draw all nodes
    const allNodes = getAllNodes(tree)
    for (const node of allNodes) {
      drawNode(node, node === hoveredNode)
    }
  }

  function findNodeAt(x, y, node = tree) {
    const dx = x - node.x
    const dy = y - node.y
    if (dx * dx + dy * dy <= 144) { // 12^2
      return node
    }
    if (node.expanded) {
      for (const child of node.children) {
        const found = findNodeAt(x, y, child)
        if (found) return found
      }
    }
    return null
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newHovered = findNodeAt(x, y)

    if (newHovered !== hoveredNode) {
      hoveredNode = newHovered
      canvas.style.cursor = hoveredNode ? 'pointer' : 'default'
      render()
    }
  })

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const clicked = findNodeAt(x, y)

    if (clicked && clicked.children.length > 0) {
      clicked.expanded = !clicked.expanded
      render()
    }
  })

  canvas.addEventListener('mouseleave', () => {
    hoveredNode = null
    canvas.style.cursor = 'default'
    render()
  })

  render()

  canvas._cleanup = () => {
    // Cleanup handled by onExit
  }
}

// Drag-drop initialization
function initDragDrop(main) {
  const dragDropExercises = main.querySelectorAll('.drag-drop')

  dragDropExercises.forEach(exercise => {
    const draggables = exercise.querySelectorAll('.draggable')
    const dropZones = exercise.querySelectorAll('.drop-zone')

    let draggedElement = null

    draggables.forEach(draggable => {
      draggable.setAttribute('draggable', 'true')

      draggable.addEventListener('dragstart', (e) => {
        draggedElement = draggable
        draggable.style.opacity = '0.5'
      })

      draggable.addEventListener('dragend', (e) => {
        draggable.style.opacity = '1'
      })
    })

    dropZones.forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault()
        zone.style.backgroundColor = '#00f0ff22'
      })

      zone.addEventListener('dragleave', (e) => {
        zone.style.backgroundColor = ''
      })

      zone.addEventListener('drop', (e) => {
        e.preventDefault()
        zone.style.backgroundColor = ''

        if (draggedElement) {
          // Move dragged element to drop zone
          zone.appendChild(draggedElement)
          draggedElement = null
        }
      })
    })
  })
}

export default chapter
