import { createCanvas, clearCanvas, drawGlow, drawParticle, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd05',
  title: 'The Axiom',
  subtitle: 'ZFC Set Theory',
  theme: { accent: '#00f0ff', bg: '#050510' },
  heroImage: '../images-deep/d05.png',

  sections: [
    {
      id: 'intro',
      title: 'The Crisis of Foundations',
      content: `
<p>At the turn of the 20th century, mathematics faced a profound crisis. Set theory, the language in which all of mathematics could be expressed, contained a fatal flaw.</p>

<div class="definition-block">
<strong>Russell's Paradox (1901)</strong>
<p>Consider the set of all sets that do not contain themselves:</p>
$$R = \\{x : x \\notin x\\}$$
<p>Does $R$ contain itself? If $R \\in R$, then by definition $R \\notin R$. If $R \\notin R$, then by definition $R \\in R$. Contradiction!</p>
</div>

<p>This paradox revealed that naive set theory—where any property defines a set—is inconsistent. Mathematics needed a careful axiomatic foundation.</p>

<p>The solution: <strong>Zermelo-Fraenkel Set Theory with the Axiom of Choice (ZFC)</strong>, a system of axioms that carefully restricts which sets can exist while providing enough power to build all of mathematics.</p>
`
    },

    {
      id: 'zfc-axioms',
      title: 'The Nine Axioms of ZFC',
      content: `
<p>ZFC consists of nine axioms that prescribe how sets can be formed and manipulated. Together, they provide a consistent foundation for mathematics.</p>

<div class="axiom-list">
<h4>1. Axiom of Extensionality</h4>
<p>Two sets are equal if and only if they have the same elements:</p>
$$\\forall x \\forall y [\\forall z (z \\in x \\leftrightarrow z \\in y) \\rightarrow x = y]$$

<h4>2. Axiom of Empty Set</h4>
<p>There exists a set with no elements:</p>
$$\\exists x \\forall y (y \\notin x)$$
<p>We denote this set $\\emptyset$.</p>

<h4>3. Axiom of Pairing</h4>
<p>For any sets $a$ and $b$, there exists a set containing exactly $a$ and $b$:</p>
$$\\forall a \\forall b \\exists c \\forall x (x \\in c \\leftrightarrow x = a \\lor x = b)$$
<p>We write this set as $\\{a, b\\}$.</p>

<h4>4. Axiom of Union</h4>
<p>For any set $F$, there exists a set containing all elements of elements of $F$:</p>
$$\\forall F \\exists A \\forall x (x \\in A \\leftrightarrow \\exists S (S \\in F \\land x \\in S))$$
<p>We write $A = \\bigcup F$.</p>

<h4>5. Axiom of Power Set</h4>
<p>For any set $x$, there exists a set of all subsets of $x$:</p>
$$\\forall x \\exists P \\forall z (z \\in P \\leftrightarrow z \\subseteq x)$$
<p>We write $P = \\mathcal{P}(x)$.</p>

<h4>6. Axiom Schema of Separation</h4>
<p>For any set $x$ and property $\\phi$, there exists a subset of $x$ containing exactly those elements satisfying $\\phi$:</p>
$$\\forall x \\exists y \\forall z (z \\in y \\leftrightarrow z \\in x \\land \\phi(z))$$
<p>This prevents Russell's paradox: we can only separate from existing sets.</p>

<h4>7. Axiom Schema of Replacement</h4>
<p>If $F$ is a functional relation and $x$ is a set, then $F[x] = \\{F(y) : y \\in x\\}$ is also a set.</p>

<h4>8. Axiom of Infinity</h4>
<p>There exists an infinite set (specifically, containing all natural numbers):</p>
$$\\exists I (\\emptyset \\in I \\land \\forall x (x \\in I \\rightarrow x \\cup \\{x\\} \\in I))$$

<h4>9. Axiom of Foundation (Regularity)</h4>
<p>Every non-empty set $x$ contains an element $y$ disjoint from $x$:</p>
$$\\forall x (x \\neq \\emptyset \\rightarrow \\exists y (y \\in x \\land y \\cap x = \\emptyset))$$
<p>This prevents sets from containing themselves and eliminates infinite descending chains.</p>
</div>

<div class="example-block">
<strong>Example: Building Sets from Scratch</strong>
<p>Starting from the empty set:</p>
<ul>
<li>$\\emptyset$ exists by Axiom 2</li>
<li>$\\{\\emptyset\\}$ exists by Pairing (Axiom 3)</li>
<li>$\\{\\emptyset, \\{\\emptyset\\}\\}$ exists by Pairing</li>
<li>$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ exists by Power Set (Axiom 5)</li>
<li>And so on, building the entire universe of sets...</li>
</ul>
</div>
`
    },

    {
      id: 'cumulative-hierarchy',
      title: 'The Cumulative Hierarchy',
      content: `
<p>ZFC builds the universe of sets in stages, forming the <em>cumulative hierarchy</em> $V$:</p>

<div class="definition-block">
<strong>Von Neumann Hierarchy</strong>
<ul>
<li>$V_0 = \\emptyset$</li>
<li>$V_{\\alpha+1} = \\mathcal{P}(V_\\alpha)$ (power set of previous level)</li>
<li>$V_\\lambda = \\bigcup_{\\alpha < \\lambda} V_\\alpha$ for limit ordinals $\\lambda$</li>
<li>$V = \\bigcup_{\\alpha \\in \\text{Ord}} V_\\alpha$ (the universe of all sets)</li>
</ul>
</div>

<div class="canvas-container" id="hierarchy-viz"></div>

<div class="example-block">
<strong>The First Few Levels</strong>
<ul>
<li>$V_0 = \\emptyset$</li>
<li>$V_1 = \\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$</li>
<li>$V_2 = \\mathcal{P}(V_1) = \\{\\emptyset, \\{\\emptyset\\}\\}$</li>
<li>$V_3 = \\mathcal{P}(V_2) = \\{\\emptyset, \\{\\emptyset\\}, \\{\\{\\emptyset\\}\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$</li>
<li>$|V_0| = 0, |V_1| = 1, |V_2| = 2, |V_3| = 4, |V_4| = 16, |V_5| = 65536, ...$</li>
</ul>
<p>Each level contains all possible subsets of the previous level. The hierarchy grows explosively!</p>
</div>

<p><strong>Key Insight:</strong> Every set appears at some stage $V_\\alpha$. This stratification prevents paradoxes like Russell's—there is no "set of all sets" because sets are always formed from previous stages.</p>
`
    },

    {
      id: 'ordinals',
      title: 'Ordinal Numbers',
      content: `
<p>To index the stages of $V$, we need numbers that go beyond infinity. These are the <em>ordinal numbers</em>.</p>

<div class="definition-block">
<strong>Ordinal Numbers</strong>
<p>An ordinal is a set $\\alpha$ such that:</p>
<ol>
<li>$\\alpha$ is transitive: if $x \\in \\alpha$ and $y \\in x$, then $y \\in \\alpha$</li>
<li>$\\alpha$ is well-ordered by $\\in$: every non-empty subset has a least element</li>
</ol>
<p>In ZFC, we identify each ordinal with the set of all smaller ordinals:</p>
<ul>
<li>$0 = \\emptyset$</li>
<li>$1 = \\{0\\} = \\{\\emptyset\\}$</li>
<li>$2 = \\{0, 1\\}$</li>
<li>$n+1 = n \\cup \\{n\\}$ (successor ordinal)</li>
<li>$\\omega = \\{0, 1, 2, 3, ...\\}$ (first infinite ordinal)</li>
<li>$\\omega + 1 = \\omega \\cup \\{\\omega\\}$</li>
<li>$\\omega + 2, \\omega + 3, ..., \\omega \\cdot 2, ..., \\omega^2, ..., \\omega^\\omega, ...$</li>
</ul>
</div>

<div class="canvas-container" id="ordinal-viz"></div>

<div class="theorem-block">
<strong>Transfinite Induction</strong>
<p>To prove a property $P$ holds for all ordinals:</p>
<ol>
<li><strong>Base case:</strong> $P(0)$ holds</li>
<li><strong>Successor case:</strong> If $P(\\alpha)$ holds, then $P(\\alpha+1)$ holds</li>
<li><strong>Limit case:</strong> If $P(\\beta)$ holds for all $\\beta < \\lambda$ (limit ordinal), then $P(\\lambda)$ holds</li>
</ol>
</div>

<p>Ordinals provide a way to count that extends far beyond the natural numbers, reaching into the infinite and beyond.</p>
`
    },

    {
      id: 'cardinals',
      title: 'Cardinal Numbers',
      content: `
<p>While ordinals measure <em>position</em> in well-ordered sets, cardinals measure <em>size</em>.</p>

<div class="definition-block">
<strong>Cardinality</strong>
<p>Two sets $A$ and $B$ have the same cardinality if there exists a bijection $f: A \\to B$.</p>
<p>We write $|A| = |B|$ and say the sets are <em>equinumerous</em>.</p>
<p>We write $|A| \\leq |B|$ if there exists an injection $f: A \\to B$.</p>
</div>

<div class="theorem-block">
<strong>Cantor-Bernstein-Schröder Theorem</strong>
<p>If $|A| \\leq |B|$ and $|B| \\leq |A|$, then $|A| = |B|$.</p>
</div>

<div class="definition-block">
<strong>Infinite Cardinals</strong>
<ul>
<li>$\\aleph_0 = |\\mathbb{N}|$ (the smallest infinite cardinal)</li>
<li>$\\aleph_1$ = the smallest uncountable cardinal</li>
<li>$\\aleph_2, \\aleph_3, ...$ (successive infinite cardinals)</li>
<li>$2^{\\aleph_0} = |\\mathbb{R}| = |\\mathcal{P}(\\mathbb{N})|$ (the continuum)</li>
</ul>
</div>

<div class="example-block">
<strong>Cardinal Arithmetic</strong>
<ul>
<li>$\\aleph_0 + \\aleph_0 = \\aleph_0$</li>
<li>$\\aleph_0 \\cdot \\aleph_0 = \\aleph_0$</li>
<li>$\\aleph_0^n = \\aleph_0$ for any finite $n$</li>
<li>$2^{\\aleph_0} > \\aleph_0$ (Cantor's theorem)</li>
<li>$\\aleph_1 + \\aleph_0 = \\aleph_1$</li>
</ul>
<p>In general, addition and multiplication of infinite cardinals collapse: $\\kappa + \\lambda = \\kappa \\cdot \\lambda = \\max(\\kappa, \\lambda)$ for infinite cardinals.</p>
</div>

<div class="theorem-block">
<strong>Cantor's Theorem</strong>
<p>For any set $X$, there is no surjection from $X$ onto $\\mathcal{P}(X)$.</p>
<p>Therefore, $|X| < |\\mathcal{P}(X)|$. There is no largest cardinal!</p>
</div>
`
    },

    {
      id: 'choice',
      title: 'The Axiom of Choice',
      content: `
<p>The most controversial of the ZFC axioms is the Axiom of Choice (AC). While seemingly innocuous, it has profound and sometimes counterintuitive consequences.</p>

<div class="definition-block">
<strong>Axiom of Choice</strong>
<p>For any set $X$ of non-empty sets, there exists a function $f$ (a "choice function") such that for each $A \\in X$, we have $f(A) \\in A$.</p>
<p>In other words: given a collection of non-empty boxes, we can simultaneously choose one element from each box.</p>
</div>

<p>For finite collections, AC is provable from the other axioms. For infinite collections, it becomes an independent assumption.</p>

<div class="theorem-block">
<strong>Equivalents of the Axiom of Choice</strong>
<p>The following are equivalent (each can be proven from any other):</p>
<ol>
<li><strong>Axiom of Choice:</strong> Every set of non-empty sets has a choice function</li>
<li><strong>Well-Ordering Theorem:</strong> Every set can be well-ordered</li>
<li><strong>Zorn's Lemma:</strong> If every chain in a poset has an upper bound, then the poset has a maximal element</li>
<li><strong>Tychonoff's Theorem:</strong> The product of compact topological spaces is compact</li>
<li><strong>Every vector space has a basis</strong></li>
</ol>
</div>

<div class="example-block">
<strong>When Do We Need Choice?</strong>
<p><strong>Countable case:</strong> Choosing one element from each of $A_1, A_2, A_3, ...$ (countably many sets) requires AC.</p>
<p><strong>Without AC:</strong> It is consistent with ZF (without C) that there exists an infinite set $X$ such that $\\mathcal{P}(X)$ cannot be well-ordered, or that $\\mathbb{R}$ is a countable union of countable sets!</p>
</div>

<div class="theorem-block">
<strong>Consequences of AC</strong>
<p>The Axiom of Choice implies:</p>
<ul>
<li>Every infinite set contains a countably infinite subset</li>
<li>The product of any family of non-empty sets is non-empty</li>
<li>Every surjection has a right inverse</li>
<li>Every set has a cardinality (is equinumerous to some ordinal)</li>
<li>The Banach-Tarski paradox: a ball can be decomposed and reassembled into two balls of the same size</li>
</ul>
</div>

<p>Despite its counterintuitive consequences, the Axiom of Choice is widely accepted in modern mathematics because of its utility and the naturalness of its equivalents.</p>
`
    },

    {
      id: 'continuum',
      title: 'The Continuum Hypothesis',
      content: `
<p>One of the most famous open questions in the early 20th century was Hilbert's First Problem: What is the cardinality of the continuum?</p>

<div class="definition-block">
<strong>The Continuum Hypothesis (CH)</strong>
<p>There is no set whose cardinality is strictly between that of the natural numbers and the real numbers:</p>
$$\\aleph_1 = 2^{\\aleph_0}$$
<p>In other words, the continuum is the "next" infinite cardinal after $\\aleph_0$.</p>

<p><strong>Generalized Continuum Hypothesis (GCH):</strong></p>
$$2^{\\aleph_\\alpha} = \\aleph_{\\alpha+1} \\text{ for all ordinals } \\alpha$$
</div>

<div class="theorem-block">
<strong>Gödel (1940) and Cohen (1963)</strong>
<p>The Continuum Hypothesis is <strong>independent</strong> of ZFC:</p>
<ul>
<li><strong>Gödel (1940):</strong> If ZFC is consistent, then ZFC + CH is consistent</li>
<li><strong>Cohen (1963):</strong> If ZFC is consistent, then ZFC + $\\neg$CH is consistent</li>
</ul>
<p>This means CH can neither be proved nor disproved from the ZFC axioms. It is a statement that lies beyond the reach of our foundational axioms!</p>
</div>

<div class="example-block">
<strong>What This Means</strong>
<p>There are two equally valid "universes" of set theory:</p>
<ul>
<li>One where $2^{\\aleph_0} = \\aleph_1$ (CH holds)</li>
<li>One where $2^{\\aleph_0} > \\aleph_1$ (CH fails)</li>
</ul>
<p>Both are consistent with ZFC. This was the first major example of independence in mathematics and opened the door to a rich theory of set-theoretic universes.</p>
</div>

<p>The independence of CH reveals a profound truth: the axioms we choose determine the mathematical universe we inhabit, but they do not determine everything. Some questions remain forever open, not because we lack ingenuity, but because they transcend the axioms themselves.</p>
`
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
<div class="exercise">
<p><strong>Exercise 1:</strong> Which ZFC axiom guarantees the existence of the power set $\\mathcal{P}(A)$ for any set $A$?</p>
<div class="question" data-id="d05-q1" data-type="multiple-choice">
<input type="radio" name="d05-q1" value="a"> Axiom of Union<br>
<input type="radio" name="d05-q1" value="b"> Axiom of Power Set<br>
<input type="radio" name="d05-q1" value="c"> Axiom of Separation<br>
<input type="radio" name="d05-q1" value="d"> Axiom of Replacement<br>
<button onclick="window.checkAnswer?.('d05-q1', 'b')">Check</button>
<div class="feedback"></div>
</div>
</div>

<div class="exercise">
<p><strong>Exercise 2:</strong> Why does Russell's paradoxical set $R = \\{x : x \\notin x\\}$ not exist under ZFC?</p>
<div class="question" data-id="d05-q2" data-type="multiple-choice">
<input type="radio" name="d05-q2" value="a"> The Axiom of Foundation prevents it<br>
<input type="radio" name="d05-q2" value="b"> The Axiom of Separation only allows separation from existing sets, and there is no universal set<br>
<input type="radio" name="d05-q2" value="c"> The Axiom of Extensionality forbids self-membership<br>
<input type="radio" name="d05-q2" value="d"> The Axiom of Choice makes it undefined<br>
<button onclick="window.checkAnswer?.('d05-q2', 'b')">Check</button>
<div class="feedback"></div>
</div>
</div>

<div class="exercise">
<p><strong>Exercise 3:</strong> Which of the following is <em>not</em> equivalent to the Axiom of Choice?</p>
<div class="question" data-id="d05-q3" data-type="multiple-choice">
<input type="radio" name="d05-q3" value="a"> Zorn's Lemma<br>
<input type="radio" name="d05-q3" value="b"> Well-Ordering Theorem<br>
<input type="radio" name="d05-q3" value="c"> Every vector space has a basis<br>
<input type="radio" name="d05-q3" value="d"> The Continuum Hypothesis<br>
<button onclick="window.checkAnswer?.('d05-q3', 'd')">Check</button>
<div class="feedback"></div>
</div>
</div>

<div class="exercise">
<p><strong>Exercise 4:</strong> Match each ZFC axiom to its purpose:</p>
<div class="question" data-id="d05-q4" data-type="drag-drop">
<div class="drag-drop-container">
<div class="draggables">
<div draggable="true" data-value="extensionality">Extensionality</div>
<div draggable="true" data-value="pairing">Pairing</div>
<div draggable="true" data-value="separation">Separation</div>
<div draggable="true" data-value="infinity">Infinity</div>
</div>
<div class="drop-zones">
<div class="drop-zone" data-accept="extensionality">Sets are equal iff they have the same elements</div>
<div class="drop-zone" data-accept="pairing">Can form the set {a, b} from any two sets</div>
<div class="drop-zone" data-accept="separation">Can form subsets by filtering with a property</div>
<div class="drop-zone" data-accept="infinity">Infinite sets exist</div>
</div>
</div>
<button onclick="window.checkDragDrop?.('d05-q4')">Check</button>
<div class="feedback"></div>
</div>
</div>

<div class="exercise">
<p><strong>Exercise 5:</strong> What is $\\aleph_0 + \\aleph_0$?</p>
<div class="question" data-id="d05-q5" data-type="multiple-choice">
<input type="radio" name="d05-q5" value="a"> $2\\aleph_0$ (a different cardinal)<br>
<input type="radio" name="d05-q5" value="b"> $\\aleph_0$ (the same cardinal)<br>
<input type="radio" name="d05-q5" value="c"> $\\aleph_1$ (the next cardinal)<br>
<input type="radio" name="d05-q5" value="d"> Undefined<br>
<button onclick="window.checkAnswer?.('d05-q5', 'b')">Check</button>
<div class="feedback"></div>
</div>
</div>
`
    },

    {
      id: 'bridge',
      title: 'The Chosen Foundation',
      content: `
<p>ZFC provides a remarkably stable foundation for mathematics. Within its framework, we can construct natural numbers, real numbers, functions, topological spaces, measure theory, and virtually all of classical and modern mathematics.</p>

<p>Yet ZFC itself rests on <em>axioms</em>—statements we have chosen to accept as true. These axioms were not discovered; they were selected based on intuition, utility, and consistency. The Axiom of Choice, in particular, was controversial precisely because it asserts the existence of objects we cannot explicitly construct.</p>

<blockquote>
<p>"The Axiom of Choice is obviously true, the Well-Ordering Theorem is obviously false, and who can tell about Zorn's Lemma?"</p>
<p style="text-align: right;">— Jerry Bona (attributed)</p>
</blockquote>

<p>The independence of the Continuum Hypothesis reveals something even deeper: <strong>our axioms do not determine a unique mathematical universe</strong>. There are multiple consistent models of ZFC, differing on fundamental questions about infinity.</p>

<p>This raises a philosophical question: <strong>Is mathematics discovered or invented?</strong></p>

<ul>
<li>If mathematics is discovered, why do we have freedom to choose our axioms?</li>
<li>If mathematics is invented, why does it apply so unreasonably well to the physical world?</li>
</ul>

<p>ZFC does not answer these questions. Instead, it reveals that the foundations of knowledge are themselves a matter of choice—constrained by consistency and guided by intuition, but ultimately chosen by us.</p>

<p>Every mathematical object you have ever encountered—every number, every function, every theorem—lives somewhere in the cumulative hierarchy $V$. Yet $V$ itself is built upon axioms we have selected. We are architects of the mathematical universe, bound only by logic and our own imagination.</p>

<p class="bridge-forward">In the next chapter, we confront an even more unsettling truth: there are true statements that cannot be proven, and consistent systems that cannot prove their own consistency. The foundations we have built, solid as they seem, have intrinsic limitations that no amount of cleverness can overcome.</p>
`
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Find all canvas containers and initialize visualizations
    const hierarchyContainer = main.querySelector('#hierarchy-viz')
    if (hierarchyContainer) {
      const cleanup = initHierarchyViz(hierarchyContainer)
      if (cleanup) cleanupFns.push(cleanup)
    }

    const ordinalContainer = main.querySelector('#ordinal-viz')
    if (ordinalContainer) {
      const cleanup = initOrdinalViz(ordinalContainer)
      if (cleanup) cleanupFns.push(cleanup)
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error('Cleanup error:', e) }
    }
    cleanupFns = []
  }
}

// Cumulative Hierarchy Visualization
function initHierarchyViz(container) {
  const { canvas, ctx } = createCanvas(container, { height: 420 })
  const w = canvas.width
  const h = canvas.height

  let currentLevel = 0
  const maxLevel = 5
  let animT = 0

  // Store sets at each level
  const levels = [
    [{ id: '∅', x: w/2, y: h - 60 }], // V_0
    [{ id: '{∅}', x: w/2, y: h - 120 }], // V_1
    [{ id: '∅', x: w/2 - 60, y: h - 180 }, { id: '{∅}', x: w/2 + 60, y: h - 180 }], // V_2
    // V_3 has 4 elements
    [
      { id: '∅', x: w/2 - 120, y: h - 240 },
      { id: '{∅}', x: w/2 - 40, y: h - 240 },
      { id: '{{∅}}', x: w/2 + 40, y: h - 240 },
      { id: '{∅,{∅}}', x: w/2 + 120, y: h - 240 }
    ],
    // V_4 has 16 elements - show as cluster
    [{ id: '16 sets', x: w/2, y: h - 300, cluster: true }],
    // V_5 has 65536 elements
    [{ id: '65536 sets', x: w/2, y: h - 360, cluster: true }]
  ]

  // Add interaction
  const buildButton = document.createElement('button')
  buildButton.textContent = 'Build Next Level'
  buildButton.style.marginTop = '10px'
  buildButton.onclick = () => {
    if (currentLevel < maxLevel) {
      currentLevel++
      animT = 0
    }
  }

  const resetButton = document.createElement('button')
  resetButton.textContent = 'Reset'
  resetButton.style.marginTop = '10px'
  resetButton.style.marginLeft = '10px'
  resetButton.onclick = () => {
    currentLevel = 0
    animT = 0
  }

  container.appendChild(buildButton)
  container.appendChild(resetButton)

  let running = true
  let lastTime = Date.now()

  function animate() {
    if (!running) return

    const now = Date.now()
    const dt = Math.min((now - lastTime) / 1000, 0.1)
    lastTime = now

    animT += dt

    clearCanvas(ctx, w, h)

    // Draw title
    ctx.fillStyle = '#00f0ff'
    ctx.font = 'bold 16px "SF Mono", monospace'
    ctx.fillText(`Cumulative Hierarchy: V₀ through V₅`, 20, 30)

    // Draw levels up to current
    for (let level = 0; level <= currentLevel; level++) {
      const alpha = level === currentLevel ? Math.min(animT / 0.5, 1) : 1

      ctx.globalAlpha = alpha

      // Draw level label
      ctx.fillStyle = '#00f0ff'
      ctx.font = 'bold 14px "SF Mono", monospace'
      const labelY = h - 60 - level * 60
      ctx.fillText(`V${level}:`, 20, labelY + 5)

      // Draw sets at this level
      const setsAtLevel = levels[level]
      for (const set of setsAtLevel) {
        const { x, y, id, cluster } = set

        if (cluster) {
          // Draw as a cloud of particles
          for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2 + animT
            const r = 30 + Math.sin(animT * 2 + i) * 5
            const px = x + Math.cos(angle) * r
            const py = y + Math.sin(angle) * r
            drawParticle(ctx, px, py, 2, '#00f0ff')
          }

          // Draw label
          ctx.fillStyle = withAlpha('#00f0ff', 0.9)
          ctx.font = '12px "SF Mono", monospace'
          ctx.textAlign = 'center'
          ctx.fillText(id, x, y + 5)
        } else {
          // Draw as node
          drawGlow(ctx, x, y, 15, '#00f0ff', 0.3)
          ctx.fillStyle = '#050510'
          ctx.beginPath()
          ctx.arc(x, y, 12, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = '#00f0ff'
          ctx.lineWidth = 2
          ctx.stroke()

          // Draw label
          ctx.fillStyle = '#00f0ff'
          ctx.font = '10px "SF Mono", monospace'
          ctx.textAlign = 'center'
          ctx.fillText(id, x, y + 25)
        }
      }

      ctx.globalAlpha = 1
    }

    // Draw info text
    ctx.fillStyle = withAlpha('#00f0ff', 0.7)
    ctx.font = '12px "SF Mono", monospace'
    ctx.textAlign = 'left'
    if (currentLevel === 0) {
      ctx.fillText('|V₀| = 0  (the empty set)', 20, h - 20)
    } else if (currentLevel === 1) {
      ctx.fillText('|V₁| = 1  (contains only ∅)', 20, h - 20)
    } else if (currentLevel === 2) {
      ctx.fillText('|V₂| = 2  (all subsets of V₁)', 20, h - 20)
    } else if (currentLevel === 3) {
      ctx.fillText('|V₃| = 4  (all subsets of V₂)', 20, h - 20)
    } else if (currentLevel === 4) {
      ctx.fillText('|V₄| = 16  (grows exponentially!)', 20, h - 20)
    } else if (currentLevel === 5) {
      ctx.fillText('|V₅| = 65536  (explosion continues forever...)', 20, h - 20)
    }

    requestAnimationFrame(animate)
  }

  animate()

  canvas._cleanup = () => {
    running = false
  }

  return canvas._cleanup
}

// Ordinal Visualization
function initOrdinalViz(container) {
  const { canvas, ctx } = createCanvas(container, { height: 420 })
  const w = canvas.width
  const h = canvas.height

  let t = 0
  let running = true
  let lastTime = Date.now()

  // Ordinals to display
  const ordinals = [
    { id: '0', x: 60, finite: true },
    { id: '1', x: 90, finite: true },
    { id: '2', x: 120, finite: true },
    { id: '3', x: 150, finite: true },
    { id: '...', x: 200, dots: true },
    { id: 'ω', x: 280, infinite: true, omega: true },
    { id: 'ω+1', x: 340, infinite: true },
    { id: 'ω+2', x: 400, infinite: true },
    { id: '...', x: 460, dots: true },
    { id: 'ω·2', x: 540, infinite: true },
    { id: '...', x: 620, dots: true },
    { id: 'ω²', x: 700, infinite: true }
  ]

  function animate() {
    if (!running) return

    const now = Date.now()
    const dt = Math.min((now - lastTime) / 1000, 0.1)
    lastTime = now

    t += dt

    clearCanvas(ctx, w, h)

    // Draw title
    ctx.fillStyle = '#00f0ff'
    ctx.font = 'bold 16px "SF Mono", monospace'
    ctx.fillText('Ordinal Number Line', 20, 30)

    // Draw ordinals
    const baseY = h / 2

    for (let i = 0; i < ordinals.length; i++) {
      const ord = ordinals[i]
      const { x, id, finite, infinite, dots, omega } = ord

      if (dots) {
        // Draw dots
        ctx.fillStyle = '#00f0ff'
        for (let j = 0; j < 3; j++) {
          ctx.beginPath()
          ctx.arc(x + j * 8, baseY, 2, 0, Math.PI * 2)
          ctx.fill()
        }
      } else {
        // Draw node
        const size = omega ? 18 : (infinite ? 15 : 12)
        const color = infinite ? '#ff0080' : '#00f0ff'

        if (omega) {
          drawGlow(ctx, x, baseY, size + 5, color, 0.5)
        } else {
          drawGlow(ctx, x, baseY, size, color, 0.2)
        }

        ctx.fillStyle = '#050510'
        ctx.beginPath()
        ctx.arc(x, baseY, size, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = color
        ctx.lineWidth = 2
        ctx.stroke()

        // Pulse for omega
        if (omega) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 3)
          ctx.strokeStyle = withAlpha(color, pulse * 0.5)
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.arc(x, baseY, size + 5, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Draw label
        ctx.fillStyle = color
        ctx.font = '14px "SF Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(id, x, baseY + 35)
      }

      // Draw connecting line to next
      if (i < ordinals.length - 1 && !dots && !ordinals[i + 1].dots) {
        const nextX = ordinals[i + 1].x
        ctx.strokeStyle = withAlpha('#00f0ff', 0.3)
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x + (omega ? 18 : (infinite ? 15 : 12)), baseY)
        ctx.lineTo(nextX - (ordinals[i+1].omega ? 18 : (ordinals[i+1].infinite ? 15 : 12)), baseY)
        ctx.stroke()
      }
    }

    // Draw descriptions
    ctx.fillStyle = withAlpha('#00f0ff', 0.8)
    ctx.font = '12px "SF Mono", monospace'
    ctx.textAlign = 'left'
    ctx.fillText('Finite ordinals: 0, 1, 2, 3, ...', 40, h - 80)
    ctx.fillStyle = withAlpha('#ff0080', 0.8)
    ctx.fillText('ω: first infinite ordinal (limit of finite ordinals)', 40, h - 60)
    ctx.fillText('ω+1, ω+2, ...: successors after ω', 40, h - 40)
    ctx.fillText('ω·2, ω², ...: larger infinite ordinals', 40, h - 20)

    requestAnimationFrame(animate)
  }

  animate()

  canvas._cleanup = () => {
    running = false
  }

  return canvas._cleanup
}

export default chapter
