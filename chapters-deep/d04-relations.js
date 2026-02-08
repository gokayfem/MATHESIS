import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd04',
  title: 'The Structure',
  subtitle: 'Relations',
  theme: { accent: '#00f0ff', bg: '#050510' },
  heroImage: '../images-deep/d04.png',

  sections: [
    {
      id: 'd04-intro',
      title: 'Introduction',
      content: `
        <p>
          Having established the foundations of set theory, we now turn to one of mathematics'
          most powerful abstractions: <strong>relations</strong>. A relation formalizes the notion
          of connection between elements — whether equality, ordering, similarity, or any other
          structural property.
        </p>
        <p>
          Relations allow us to capture and analyze the <em>structure</em> inherent in mathematical
          systems. They form the bridge between the static world of sets and the dynamic world of
          functions, transformations, and algebraic operations.
        </p>
      `
    },

    {
      id: 'd04-binary',
      title: 'Binary Relations',
      content: `
        <div class="definition-block">
          <strong>Definition (Binary Relation):</strong>
          A <em>binary relation</em> from set $A$ to set $B$ is a subset $R \\subseteq A \\times B$.
          We write $a \\mathrel{R} b$ or $(a, b) \\in R$ to denote that $a$ is related to $b$.
        </div>

        <p>
          When $A = B$, we say $R$ is a <em>relation on</em> $A$. The Cartesian product
          $A \\times B$ contains all possible pairs; a relation is a selection of which pairs
          are "related."
        </p>

        <div class="definition-block">
          <strong>Definition (Domain and Range):</strong>
          For a relation $R \\subseteq A \\times B$:
          $$\\text{dom}(R) = \\{a \\in A : \\exists b \\in B, (a,b) \\in R\\}$$
          $$\\text{ran}(R) = \\{b \\in B : \\exists a \\in A, (a,b) \\in R\\}$$
        </div>

        <div class="example-block">
          <strong>Example:</strong>
          Let $A = \\{1, 2, 3\\}$ and define $R = \\{(1,2), (2,3), (1,3)\\}$ on $A$.
          Then $\\text{dom}(R) = \\{1, 2\\}$ and $\\text{ran}(R) = \\{2, 3\\}$.
          We have $1 \\mathrel{R} 2$ and $2 \\mathrel{R} 3$, but $(2,1) \\notin R$.
        </div>
      `
    },

    {
      id: 'd04-properties',
      title: 'Properties of Relations',
      content: `
        <p>
          Relations on a set $A$ can satisfy various structural properties. These properties
          allow us to classify and understand different types of relations.
        </p>

        <div class="definition-block">
          <strong>Definition (Relation Properties):</strong>
          Let $R$ be a relation on set $A$. We say:
          <ul>
            <li><strong>Reflexive:</strong> $\\forall a \\in A, (a,a) \\in R$</li>
            <li><strong>Symmetric:</strong> $\\forall a,b \\in A, (a,b) \\in R \\Rightarrow (b,a) \\in R$</li>
            <li><strong>Antisymmetric:</strong> $\\forall a,b \\in A, [(a,b) \\in R \\land (b,a) \\in R] \\Rightarrow a = b$</li>
            <li><strong>Transitive:</strong> $\\forall a,b,c \\in A, [(a,b) \\in R \\land (b,c) \\in R] \\Rightarrow (a,c) \\in R$</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Examples:</strong>
          <ul>
            <li>Equality ($=$) on any set: reflexive, symmetric, transitive</li>
            <li>Less-than-or-equal ($\\leq$) on $\\mathbb{R}$: reflexive, antisymmetric, transitive</li>
            <li>Strict less-than ($&lt;$) on $\\mathbb{R}$: transitive, but neither reflexive nor symmetric</li>
            <li>Perpendicularity of lines: symmetric, but not reflexive or transitive</li>
          </ul>
        </div>

        <p>
          These properties are not mutually exclusive. A relation can be both symmetric and
          antisymmetric (e.g., equality), or satisfy none of these properties.
        </p>
      `
    },

    {
      id: 'd04-viz',
      title: 'Interactive: Relation Builder',
      content: `
        <p>
          Build a relation by clicking between nodes to add or remove directed edges.
          The system will automatically detect which properties your relation satisfies.
        </p>
        <div id="d04-relation-builder"></div>
        <p class="caption">
          Click between two nodes to toggle a relation pair. Watch how the properties update in real-time.
        </p>
      `
    },

    {
      id: 'd04-equivalence',
      title: 'Equivalence Relations',
      content: `
        <p>
          Among all relations, those that are reflexive, symmetric, and transitive play a
          special role — they formalize the notion of "equivalence" or "sameness."
        </p>

        <div class="definition-block">
          <strong>Definition (Equivalence Relation):</strong>
          A relation $\\sim$ on set $A$ is an <em>equivalence relation</em> if it is:
          <ul>
            <li>Reflexive: $a \\sim a$ for all $a \\in A$</li>
            <li>Symmetric: $a \\sim b \\Rightarrow b \\sim a$</li>
            <li>Transitive: $a \\sim b \\land b \\sim c \\Rightarrow a \\sim c$</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Example (Modular Arithmetic):</strong>
          Define $a \\sim_n b$ if $n \\mid (a-b)$ (i.e., $a \\equiv b \\pmod{n}$).
          This is an equivalence relation on $\\mathbb{Z}$:
          <ul>
            <li>$a - a = 0$, divisible by $n$ (reflexive)</li>
            <li>If $n \\mid (a-b)$ then $n \\mid (b-a)$ (symmetric)</li>
            <li>If $n \\mid (a-b)$ and $n \\mid (b-c)$ then $n \\mid (a-c)$ (transitive)</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Definition (Equivalence Class):</strong>
          For $a \\in A$ and equivalence relation $\\sim$, the <em>equivalence class</em> of $a$ is:
          $$[a] = \\{x \\in A : x \\sim a\\}$$
          The set of all equivalence classes is the <em>quotient set</em>:
          $$A/\\sim \\ = \\{[a] : a \\in A\\}$$
        </div>

        <div class="example-block">
          <strong>Example:</strong>
          For $\\sim_3$ on $\\mathbb{Z}$, we have three equivalence classes:
          $$[0] = \\{\\ldots, -6, -3, 0, 3, 6, \\ldots\\}$$
          $$[1] = \\{\\ldots, -5, -2, 1, 4, 7, \\ldots\\}$$
          $$[2] = \\{\\ldots, -4, -1, 2, 5, 8, \\ldots\\}$$
          Thus $\\mathbb{Z}/\\sim_3 = \\{[0], [1], [2]\\} \\cong \\mathbb{Z}_3$.
        </div>
      `
    },

    {
      id: 'd04-partitions',
      title: 'Partitions',
      content: `
        <p>
          Equivalence relations and partitions are two sides of the same coin. Every equivalence
          relation induces a partition, and every partition induces an equivalence relation.
        </p>

        <div class="definition-block">
          <strong>Definition (Partition):</strong>
          A <em>partition</em> of set $A$ is a collection $\\mathcal{P}$ of nonempty subsets of $A$ such that:
          <ul>
            <li>$\\bigcup \\mathcal{P} = A$ (covers all of $A$)</li>
            <li>$\\forall P, Q \\in \\mathcal{P}, P \\neq Q \\Rightarrow P \\cap Q = \\emptyset$ (pairwise disjoint)</li>
          </ul>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Equivalence-Partition Correspondence):</strong>
          There is a bijection between:
          <ul>
            <li>Equivalence relations on $A$</li>
            <li>Partitions of $A$</li>
          </ul>
          Given $\\sim$, the quotient set $A/\\sim$ is a partition.
          Given partition $\\mathcal{P}$, define $a \\sim b \\iff \\exists P \\in \\mathcal{P}, a,b \\in P$.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          ($\\Rightarrow$) Let $\\sim$ be an equivalence relation. We show $A/\\sim$ is a partition:
          <ul>
            <li><em>Cover:</em> For any $a \\in A$, reflexivity gives $a \\in [a]$, so $\\bigcup A/\\sim = A$.</li>
            <li><em>Disjoint:</em> Suppose $[a] \\cap [b] \\neq \\emptyset$. Then $\\exists c \\in [a] \\cap [b]$,
                so $c \\sim a$ and $c \\sim b$. By symmetry and transitivity, $a \\sim b$, hence $[a] = [b]$.</li>
          </ul>
          ($\\Leftarrow$) Let $\\mathcal{P}$ be a partition. Define $a \\sim b \\iff \\exists P \\in \\mathcal{P}, a,b \\in P$:
          <ul>
            <li><em>Reflexive:</em> Each $a$ belongs to some $P \\in \\mathcal{P}$, so $a \\sim a$.</li>
            <li><em>Symmetric:</em> If $a,b \\in P$ then $b,a \\in P$.</li>
            <li><em>Transitive:</em> If $a,b \\in P$ and $b,c \\in Q$, then $b \\in P \\cap Q$, so $P = Q$ (disjointness), thus $a,c \\in P$.</li>
          </ul>
          These constructions are inverse to each other. $\\square$
        </div>
      `
    },

    {
      id: 'd04-partial',
      title: 'Partial Orders',
      content: `
        <p>
          While equivalence relations capture "sameness," partial orders capture "comparison"
          or "hierarchy" without requiring all elements to be comparable.
        </p>

        <div class="definition-block">
          <strong>Definition (Partial Order):</strong>
          A relation $\\leq$ on set $A$ is a <em>partial order</em> if it is:
          <ul>
            <li>Reflexive: $a \\leq a$</li>
            <li>Antisymmetric: $a \\leq b \\land b \\leq a \\Rightarrow a = b$</li>
            <li>Transitive: $a \\leq b \\land b \\leq c \\Rightarrow a \\leq c$</li>
          </ul>
          The pair $(A, \\leq)$ is called a <em>partially ordered set</em> or <em>poset</em>.
        </div>

        <div class="example-block">
          <strong>Examples of Partial Orders:</strong>
          <ul>
            <li>$\\leq$ on $\\mathbb{R}$ or $\\mathbb{N}$</li>
            <li>$\\subseteq$ on $\\mathcal{P}(A)$ (power set)</li>
            <li>Divisibility: $a \\mid b$ on $\\mathbb{N}$</li>
            <li>Lexicographic ordering on strings</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Definition (Hasse Diagram):</strong>
          A <em>Hasse diagram</em> is a graphical representation of a finite poset where:
          <ul>
            <li>Elements are represented as nodes</li>
            <li>$a &lt; b$ is shown by placing $b$ above $a$</li>
            <li>Only <em>covering relations</em> ($a$ covered by $b$: $a &lt; b$ with no $c$ such that $a &lt; c &lt; b$) are drawn</li>
            <li>Transitivity and reflexivity are implicit (not drawn)</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Definition (Chains and Antichains):</strong>
          In a poset $(A, \\leq)$:
          <ul>
            <li>A <em>chain</em> is a subset $C \\subseteq A$ where any two elements are comparable</li>
            <li>An <em>antichain</em> is a subset where no two distinct elements are comparable</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Example:</strong>
          In $(\\mathcal{P}(\\{1,2,3\\}), \\subseteq)$:
          <ul>
            <li>$\\{\\emptyset, \\{1\\}, \\{1,2\\}, \\{1,2,3\\}\\}$ is a chain</li>
            <li>$\\{\\{1\\}, \\{2\\}, \\{3\\}\\}$ is an antichain</li>
          </ul>
        </div>
      `
    },

    {
      id: 'd04-total',
      title: 'Total Orders and Zorn\'s Lemma',
      content: `
        <div class="definition-block">
          <strong>Definition (Total Order):</strong>
          A partial order $\\leq$ on $A$ is a <em>total order</em> (or <em>linear order</em>) if
          for all $a, b \\in A$, either $a \\leq b$ or $b \\leq a$ (all elements are comparable).
        </div>

        <p>
          Total orders include the familiar orderings on $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$.
          Not all partial orders are total: for instance, $\\subseteq$ on $\\mathcal{P}(A)$ when $|A| \\geq 2$.
        </p>

        <div class="theorem-block">
          <strong>Zorn's Lemma:</strong>
          If $(A, \\leq)$ is a nonempty partially ordered set in which every chain has an upper bound,
          then $A$ has at least one maximal element.
          <br><br>
          (An element $m$ is <em>maximal</em> if there is no $a \\in A$ with $m &lt; a$.)
        </div>

        <p>
          Zorn's Lemma is equivalent to the Axiom of Choice and the Well-Ordering Theorem. It is
          one of the most powerful tools in abstract mathematics, used to prove:
        </p>

        <ul>
          <li>Every vector space has a basis</li>
          <li>Every ring with unity has a maximal ideal</li>
          <li>The Tychonoff theorem in topology</li>
          <li>The Hahn-Banach theorem in functional analysis</li>
        </ul>

        <p>
          While seemingly technical, Zorn's Lemma captures a deep principle: in well-structured
          mathematical universes, we can always extend partial structures to maximal ones.
        </p>
      `
    },

    {
      id: 'd04-exercises',
      title: 'Exercises',
      content: `
        <div class="exercise" data-exercise-id="d04-q1">
          <p><strong>Exercise 1:</strong> Let $R = \\{(1,1), (2,2), (3,3), (1,2), (2,1)\\}$ be a relation on $A = \\{1,2,3\\}$.
          Which properties does $R$ satisfy?</p>
          <div class="multiple-choice" data-answer="b">
            <label><input type="radio" name="d04-q1" value="a"> Reflexive and transitive only</label>
            <label><input type="radio" name="d04-q1" value="b"> Reflexive and symmetric only</label>
            <label><input type="radio" name="d04-q1" value="c"> All four properties</label>
            <label><input type="radio" name="d04-q1" value="d"> Symmetric and transitive only</label>
          </div>
        </div>

        <div class="exercise" data-exercise-id="d04-q2">
          <p><strong>Exercise 2:</strong> Match each type of relation to its defining properties.</p>
          <div class="drag-drop">
            <div class="drag-items">
              <div draggable="true" data-id="equiv">Equivalence Relation</div>
              <div draggable="true" data-id="partial">Partial Order</div>
              <div draggable="true" data-id="total">Total Order</div>
            </div>
            <div class="drop-zones">
              <div class="drop-zone" data-accept="equiv">Reflexive, Symmetric, Transitive</div>
              <div class="drop-zone" data-accept="partial">Reflexive, Antisymmetric, Transitive</div>
              <div class="drop-zone" data-accept="total">Partial Order + All Comparable</div>
            </div>
          </div>
        </div>

        <div class="exercise" data-exercise-id="d04-q3">
          <p><strong>Exercise 3:</strong> Consider the equivalence relation $\\equiv_3$ (mod 3) on $\\mathbb{Z}$.
          What is $[7]$, the equivalence class of 7?</p>
          <div class="multiple-choice" data-answer="b">
            <label><input type="radio" name="d04-q3" value="a"> $\\{\\ldots, -5, -2, 1, 4, 7, \\ldots\\}$</label>
            <label><input type="radio" name="d04-q3" value="b"> $\\{\\ldots, -2, 1, 4, 7, 10, \\ldots\\}$</label>
            <label><input type="radio" name="d04-q3" value="c"> $\\{\\ldots, -1, 2, 5, 8, 11, \\ldots\\}$</label>
            <label><input type="radio" name="d04-q3" value="d"> $\\{0, 3, 6, 9, \\ldots\\}$</label>
          </div>
        </div>

        <div class="exercise" data-exercise-id="d04-q4">
          <p><strong>Exercise 4:</strong> Prove that the relation $\\sim$ on $\\mathbb{R}^2$ defined by
          $(x_1, y_1) \\sim (x_2, y_2) \\iff x_1^2 + y_1^2 = x_2^2 + y_2^2$ is an equivalence relation.</p>
          <div class="proof-steps">
            <p>Arrange the following steps in the correct order:</p>
            <div class="sortable-steps" data-answer="1,2,3">
              <div data-step="1">Show reflexive: $(x,y) \\sim (x,y)$ since $x^2 + y^2 = x^2 + y^2$</div>
              <div data-step="2">Show symmetric: If $x_1^2 + y_1^2 = x_2^2 + y_2^2$ then $x_2^2 + y_2^2 = x_1^2 + y_1^2$</div>
              <div data-step="3">Show transitive: If $x_1^2 + y_1^2 = x_2^2 + y_2^2$ and $x_2^2 + y_2^2 = x_3^2 + y_3^2$ then $x_1^2 + y_1^2 = x_3^2 + y_3^2$</div>
            </div>
          </div>
        </div>

        <div class="exercise" data-exercise-id="d04-q5">
          <p><strong>Exercise 5:</strong> How many partitions does the set $\\{1, 2, 3\\}$ have?</p>
          <div class="multiple-choice" data-answer="c">
            <label><input type="radio" name="d04-q5" value="a"> 3</label>
            <label><input type="radio" name="d04-q5" value="b"> 4</label>
            <label><input type="radio" name="d04-q5" value="c"> 5</label>
            <label><input type="radio" name="d04-q5" value="d"> 6</label>
          </div>
          <p class="hint">The partitions are: $\\{\\{1,2,3\\}\\}$, $\\{\\{1,2\\},\\{3\\}\\}$, $\\{\\{1,3\\},\\{2\\}\\}$,
          $\\{\\{2,3\\},\\{1\\}\\}$, $\\{\\{1\\},\\{2\\},\\{3\\}\\}$.</p>
        </div>
      `
    },

    {
      id: 'd04-bridge',
      title: 'The Bridge to Consciousness',
      content: `
        <p>
          Relations provide the mathematical language for structure itself. In consciousness studies,
          we might ask: what are the relations between experiential states? Between qualia?
          Between moments of awareness?
        </p>
        <p>
          An equivalence relation on mental states could formalize "phenomenal indistinguishability."
          A partial order might capture "informational containment" or "experiential complexity."
          The quotient space of consciousness under an equivalence relation becomes a structured
          space of distinct experiential types.
        </p>
        <p>
          Just as equivalence relations partition a set into classes, perhaps consciousness partitions
          reality into coherent experiential structures. The mathematical precision of relations
          offers a framework for thinking rigorously about the architecture of subjective experience.
        </p>
        <blockquote>
          "Structure is not an add-on to reality — it is the pattern by which reality knows itself."
        </blockquote>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Interactive Relation Builder
    const vizContainer = main.querySelector('#d04-relation-builder')
    if (vizContainer) {
      cleanupFns.push(initRelationBuilder(vizContainer))
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

function initRelationBuilder(container) {
  const { canvas, ctx } = createCanvas(container, { height: 420 })
  const w = canvas.width
  const h = canvas.height

  // Set of 5 nodes arranged in a circle
  const nodes = []
  const n = 5
  const centerX = w / 2
  const centerY = h / 2
  const radius = Math.min(w, h) * 0.35

  for (let i = 0; i < n; i++) {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2
    nodes.push({
      id: i + 1,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      radius: 16
    })
  }

  // Relation set: array of [from, to] pairs
  const relation = []

  // Properties
  let props = {
    reflexive: false,
    symmetric: false,
    antisymmetric: false,
    transitive: false,
    equivalence: false,
    partialOrder: false
  }

  let selectedNode = null
  let hoveredNode = null

  function computeProperties() {
    const rel = new Set(relation.map(p => `${p[0]},${p[1]}`))
    const has = (a, b) => rel.has(`${a},${b}`)

    // Reflexive: all (i,i) present
    props.reflexive = nodes.every(nd => has(nd.id, nd.id))

    // Symmetric: (a,b) => (b,a)
    props.symmetric = relation.every(([a, b]) => has(b, a))

    // Antisymmetric: (a,b) and (b,a) => a=b
    props.antisymmetric = true
    for (const [a, b] of relation) {
      if (a !== b && has(b, a)) {
        props.antisymmetric = false
        break
      }
    }

    // Transitive: (a,b) and (b,c) => (a,c)
    props.transitive = true
    outer: for (const [a, b] of relation) {
      for (const [c, d] of relation) {
        if (b === c && !has(a, d)) {
          props.transitive = false
          break outer
        }
      }
    }

    props.equivalence = props.reflexive && props.symmetric && props.transitive
    props.partialOrder = props.reflexive && props.antisymmetric && props.transitive
  }

  function toggleRelation(from, to) {
    const idx = relation.findIndex(([a, b]) => a === from && b === to)
    if (idx >= 0) {
      relation.splice(idx, 1)
    } else {
      relation.push([from, to])
    }
    computeProperties()
  }

  function draw() {
    clearCanvas(ctx, w, h)

    // Draw edges
    ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.6)
    ctx.lineWidth = 2
    for (const [from, to] of relation) {
      const nFrom = nodes.find(n => n.id === from)
      const nTo = nodes.find(n => n.id === to)
      if (nFrom && nTo) {
        if (from === to) {
          // Self-loop
          drawGlow(ctx, nFrom.x, nFrom.y - nFrom.radius - 12, 8, chapter.theme.accent, 0.5)
          ctx.beginPath()
          ctx.arc(nFrom.x, nFrom.y - nFrom.radius - 12, 8, 0, 2 * Math.PI)
          ctx.stroke()
        } else {
          drawArrow(ctx, nFrom.x, nFrom.y, nTo.x, nTo.y, chapter.theme.accent, 0.6)
        }
      }
    }

    // Draw nodes
    for (const nd of nodes) {
      const isHovered = hoveredNode === nd.id
      const isSelected = selectedNode === nd.id
      const alpha = isHovered || isSelected ? 1.0 : 0.7
      drawGlow(ctx, nd.x, nd.y, nd.radius, chapter.theme.accent, alpha * 0.8)
      drawParticle(ctx, nd.x, nd.y, nd.radius, chapter.theme.accent, alpha)

      ctx.fillStyle = '#fff'
      ctx.font = 'bold 14px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(nd.id, nd.x, nd.y)
    }

    // Draw property display
    ctx.fillStyle = '#fff'
    ctx.font = '13px monospace'
    ctx.textAlign = 'left'
    let yPos = 20
    const xPos = 10

    const propDisplay = [
      ['Reflexive', props.reflexive],
      ['Symmetric', props.symmetric],
      ['Antisymmetric', props.antisymmetric],
      ['Transitive', props.transitive],
      ['', false],
      ['Equivalence Relation', props.equivalence],
      ['Partial Order', props.partialOrder]
    ]

    for (const [name, value] of propDisplay) {
      if (!name) {
        yPos += 8
        continue
      }
      const color = value ? '#00ff88' : '#ff4444'
      const mark = value ? '✓' : '✗'
      ctx.fillStyle = color
      ctx.fillText(`${mark} ${name}`, xPos, yPos)
      yPos += 18
    }

    // Instructions
    ctx.fillStyle = withAlpha('#fff', 0.6)
    ctx.font = '12px monospace'
    ctx.textAlign = 'center'
    ctx.fillText(
      selectedNode
        ? 'Click another node to add/remove relation'
        : 'Click a node to start creating a relation',
      w / 2,
      h - 15
    )
  }

  function onMouseMove(e) {
    const rect = canvas.getBoundingClientRect()
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width)
    const my = (e.clientY - rect.top) * (canvas.height / rect.height)

    hoveredNode = null
    for (const nd of nodes) {
      if (dist(mx, my, nd.x, nd.y) < nd.radius) {
        hoveredNode = nd.id
        break
      }
    }
  }

  function onClick(e) {
    const rect = canvas.getBoundingClientRect()
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width)
    const my = (e.clientY - rect.top) * (canvas.height / rect.height)

    for (const nd of nodes) {
      if (dist(mx, my, nd.x, nd.y) < nd.radius) {
        if (selectedNode === null) {
          selectedNode = nd.id
        } else {
          toggleRelation(selectedNode, nd.id)
          selectedNode = null
        }
        return
      }
    }
    // Click outside any node: cancel selection
    selectedNode = null
  }

  canvas.addEventListener('mousemove', onMouseMove)
  canvas.addEventListener('click', onClick)

  let animFrame
  function animate() {
    draw()
    animFrame = requestAnimationFrame(animate)
  }
  animate()

  canvas._cleanup = () => {
    cancelAnimationFrame(animFrame)
    canvas.removeEventListener('mousemove', onMouseMove)
    canvas.removeEventListener('click', onClick)
  }

  return canvas._cleanup
}

export default chapter
