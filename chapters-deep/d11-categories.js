import { createCanvas, clearCanvas, drawGlow, drawArrow, drawCommutativeDiagram, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd11',
  title: 'The Morphism',
  subtitle: 'Categories (Rigorous)',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d11.png',

  sections: [
    {
      id: 'd11-intro',
      title: 'Introduction',
      content: `
        <p>
          Category theory emerged in the 1940s as a language for describing mathematical structures
          and their relationships. Rather than focusing on the internal structure of objects,
          category theory emphasizes the <em>morphisms</em> between them—the structure-preserving maps.
        </p>
        <p>
          This shift in perspective reveals deep connections across mathematics. Categories unify
          algebra, topology, logic, and computation under a single framework. The morphism becomes
          primary; the object is known only through its relationships.
        </p>
        <div class="definition-block">
          <strong>Definition (Category).</strong> A <em>category</em> <span class="katex-inline">\\(\\mathcal{C}\\)</span> consists of:
          <ul>
            <li>A collection of <em>objects</em> <span class="katex-inline">\\(\\mathrm{Ob}(\\mathcal{C})\\)</span></li>
            <li>For each pair of objects <span class="katex-inline">\\(A, B\\)</span>, a collection of <em>morphisms</em>
                <span class="katex-inline">\\(\\mathrm{Hom}(A,B)\\)</span></li>
            <li>For each object <span class="katex-inline">\\(A\\)</span>, an <em>identity morphism</em>
                <span class="katex-inline">\\(\\mathrm{id}_A : A \\to A\\)</span></li>
            <li>A <em>composition</em> operation: if <span class="katex-inline">\\(f : A \\to B\\)</span> and
                <span class="katex-inline">\\(g : B \\to C\\)</span>, then
                <span class="katex-inline">\\(g \\circ f : A \\to C\\)</span></li>
          </ul>
          satisfying:
          <ul>
            <li><strong>Identity:</strong> <span class="katex-inline">\\(f \\circ \\mathrm{id}_A = f\\)</span> and
                <span class="katex-inline">\\(\\mathrm{id}_B \\circ f = f\\)</span> for all
                <span class="katex-inline">\\(f : A \\to B\\)</span></li>
            <li><strong>Associativity:</strong> <span class="katex-inline">\\((h \\circ g) \\circ f = h \\circ (g \\circ f)\\)</span>
                whenever the compositions are defined</li>
          </ul>
        </div>
        <p>
          These axioms capture the essence of "structure-preserving transformation." The morphisms
          tell us how objects relate; composition tells us how relationships combine.
        </p>
      `
    },

    {
      id: 'd11-examples',
      title: 'Fundamental Examples',
      content: `
        <p>
          Abstract definitions gain meaning through examples. Here are the foundational categories:
        </p>

        <div class="definition-block">
          <strong>Example: <span class="katex-inline">\\(\\mathbf{Set}\\)</span>.</strong>
          <ul>
            <li>Objects: all sets</li>
            <li>Morphisms: functions between sets</li>
            <li>Composition: usual function composition</li>
            <li>Identity: the identity function <span class="katex-inline">\\(\\mathrm{id}_X(x) = x\\)</span></li>
          </ul>
          This is the prototypical category, where most mathematical objects can be expressed as
          "sets with structure" and morphisms as "structure-preserving functions."
        </div>

        <div class="definition-block">
          <strong>Example: <span class="katex-inline">\\(\\mathbf{Grp}\\)</span>.</strong>
          <ul>
            <li>Objects: all groups</li>
            <li>Morphisms: group homomorphisms <span class="katex-inline">\\(\\varphi : G \\to H\\)</span> where
                <span class="katex-inline">\\(\\varphi(gh) = \\varphi(g)\\varphi(h)\\)</span></li>
            <li>Composition: composition of homomorphisms</li>
          </ul>
          Similarly, we have <span class="katex-inline">\\(\\mathbf{Ring}\\)</span> (rings and ring homomorphisms),
          <span class="katex-inline">\\(\\mathbf{Vect}_k\\)</span> (vector spaces over field <span class="katex-inline">\\(k\\)</span>
          and linear maps).
        </div>

        <div class="definition-block">
          <strong>Example: <span class="katex-inline">\\(\\mathbf{Top}\\)</span>.</strong>
          <ul>
            <li>Objects: topological spaces</li>
            <li>Morphisms: continuous maps</li>
          </ul>
          The study of topology becomes the study of this category and its functors.
        </div>

        <div class="definition-block">
          <strong>Example: Poset as Category.</strong>
          Let <span class="katex-inline">\\((P, \\leq)\\)</span> be a partially ordered set. Define a category:
          <ul>
            <li>Objects: elements of <span class="katex-inline">\\(P\\)</span></li>
            <li>Morphisms: <span class="katex-inline">\\(\\mathrm{Hom}(a,b)\\)</span> has exactly one morphism if
                <span class="katex-inline">\\(a \\leq b\\)</span>, none otherwise</li>
          </ul>
          Transitivity becomes composition; reflexivity becomes identity. Every poset is a category,
          and every category with at most one morphism between any two objects is a poset.
        </div>

        <p>
          These examples show that categories appear throughout mathematics. The categorical viewpoint
          reveals unexpected connections: a poset is just a "thin" category; a group is a category with
          one object where every morphism is invertible.
        </p>
      `
    },

    {
      id: 'd11-functors',
      title: 'Functors: Morphisms Between Categories',
      content: `
        <p>
          If categories are mathematical universes, functors are the bridges between them. A functor
          preserves categorical structure, mapping objects to objects and morphisms to morphisms while
          respecting composition and identities.
        </p>

        <div class="definition-block">
          <strong>Definition (Functor).</strong> A <em>functor</em>
          <span class="katex-inline">\\(F : \\mathcal{C} \\to \\mathcal{D}\\)</span> consists of:
          <ul>
            <li>An object function <span class="katex-inline">\\(F : \\mathrm{Ob}(\\mathcal{C}) \\to \\mathrm{Ob}(\\mathcal{D})\\)</span></li>
            <li>For each <span class="katex-inline">\\(A, B \\in \\mathcal{C}\\)</span>, a function
                <span class="katex-display">
                  \\[F : \\mathrm{Hom}_\\mathcal{C}(A,B) \\to \\mathrm{Hom}_\\mathcal{D}(F(A), F(B))\\]
                </span>
            </li>
          </ul>
          satisfying:
          <ul>
            <li><strong>Identity preservation:</strong> <span class="katex-inline">\\(F(\\mathrm{id}_A) = \\mathrm{id}_{F(A)}\\)</span></li>
            <li><strong>Composition preservation:</strong> <span class="katex-inline">\\(F(g \\circ f) = F(g) \\circ F(f)\\)</span></li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Example: Forgetful Functors.</strong>
          The functor <span class="katex-inline">\\(U : \\mathbf{Grp} \\to \\mathbf{Set}\\)</span> "forgets"
          the group structure:
          <ul>
            <li><span class="katex-inline">\\(U(G)\\)</span> is the underlying set of <span class="katex-inline">\\(G\\)</span></li>
            <li><span class="katex-inline">\\(U(\\varphi)\\)</span> is <span class="katex-inline">\\(\\varphi\\)</span>
                viewed as a set function</li>
          </ul>
          Similarly, <span class="katex-inline">\\(\\mathbf{Top} \\to \\mathbf{Set}\\)</span> forgets topology,
          <span class="katex-inline">\\(\\mathbf{Vect}_k \\to \\mathbf{Set}\\)</span> forgets vector space structure.
        </div>

        <div class="definition-block">
          <strong>Example: Free Functors.</strong>
          The <em>free group functor</em> <span class="katex-inline">\\(F : \\mathbf{Set} \\to \\mathbf{Grp}\\)</span>
          sends each set <span class="katex-inline">\\(X\\)</span> to the free group <span class="katex-inline">\\(F(X)\\)</span>
          generated by <span class="katex-inline">\\(X\\)</span>. This is "left adjoint" to the forgetful functor—a
          deep relationship we'll explore.
        </div>

        <div class="definition-block">
          <strong>Definition (Contravariant Functor).</strong> A <em>contravariant functor</em>
          <span class="katex-inline">\\(F : \\mathcal{C} \\to \\mathcal{D}\\)</span> reverses arrows:
          <span class="katex-display">
            \\[F : \\mathrm{Hom}_\\mathcal{C}(A,B) \\to \\mathrm{Hom}_\\mathcal{D}(F(B), F(A))\\]
          </span>
          and satisfies <span class="katex-inline">\\(F(g \\circ f) = F(f) \\circ F(g)\\)</span>.
          <br><br>
          Equivalently, <span class="katex-inline">\\(F : \\mathcal{C}^{\\mathrm{op}} \\to \\mathcal{D}\\)</span>
          is a (covariant) functor from the <em>opposite category</em> <span class="katex-inline">\\(\\mathcal{C}^{\\mathrm{op}}\\)</span>.
        </div>

        <div class="definition-block">
          <strong>Example: Dual Vector Space.</strong>
          The functor <span class="katex-inline">\\((-)^* : \\mathbf{Vect}_k^{\\mathrm{op}} \\to \\mathbf{Vect}_k\\)</span>
          sends <span class="katex-inline">\\(V \\mapsto V^*\\)</span> (dual space) and
          <span class="katex-inline">\\(f : V \\to W\\)</span> to <span class="katex-inline">\\(f^* : W^* \\to V^*\\)</span>
          defined by <span class="katex-inline">\\(f^*(\\omega) = \\omega \\circ f\\)</span>.
        </div>

        <p>
          Functors preserve structure. They let us translate problems from one category to another,
          applying tools from algebra to topology, from logic to computation. The interplay of functors
          is the heart of modern mathematics.
        </p>
      `
    },

    {
      id: 'd11-natural',
      title: 'Natural Transformations',
      content: `
        <p>
          Functors form a category themselves—but what are the morphisms between functors? These are
          <em>natural transformations</em>, introduced by Eilenberg and Mac Lane in 1945. Naturality
          captures the idea of "uniform" or "canonical" constructions.
        </p>

        <div class="definition-block">
          <strong>Definition (Natural Transformation).</strong> Let <span class="katex-inline">\\(F, G : \\mathcal{C} \\to \\mathcal{D}\\)</span>
          be functors. A <em>natural transformation</em> <span class="katex-inline">\\(\\eta : F \\Rightarrow G\\)</span> assigns
          to each object <span class="katex-inline">\\(A \\in \\mathcal{C}\\)</span> a morphism
          <span class="katex-display">
            \\[\\eta_A : F(A) \\to G(A)\\]
          </span>
          (called the <em>component</em> at <span class="katex-inline">\\(A\\)</span>) such that for every morphism
          <span class="katex-inline">\\(f : A \\to B\\)</span> in <span class="katex-inline">\\(\\mathcal{C}\\)</span>,
          the following diagram commutes:
          <span class="katex-display">
            \\[\\begin{array}{ccc}
              F(A) & \\xrightarrow{F(f)} & F(B) \\\\
              \\downarrow{\\eta_A} && \\downarrow{\\eta_B} \\\\
              G(A) & \\xrightarrow{G(f)} & G(B)
            \\end{array}\\]
          </span>
          That is, <span class="katex-inline">\\(\\eta_B \\circ F(f) = G(f) \\circ \\eta_A\\)</span>.
        </div>

        <p>
          The commutative square is the <em>naturality condition</em>. It says that the transformation
          <span class="katex-inline">\\(\\eta\\)</span> is "independent of choices"—it doesn't matter whether
          we first apply <span class="katex-inline">\\(F(f)\\)</span> then <span class="katex-inline">\\(\\eta_B\\)</span>,
          or first <span class="katex-inline">\\(\\eta_A\\)</span> then <span class="katex-inline">\\(G(f)\\)</span>.
        </p>

        <div class="definition-block">
          <strong>Example: Double Dual Embedding.</strong>
          For finite-dimensional vector spaces, the natural transformation
          <span class="katex-inline">\\(\\eta : \\mathrm{Id} \\Rightarrow (-)^{**}\\)</span> sends
          <span class="katex-inline">\\(V\\)</span> to <span class="katex-inline">\\(V^{**}\\)</span> via
          <span class="katex-display">
            \\[\\eta_V(v)(\\omega) = \\omega(v)\\]
          </span>
          This is natural because it doesn't depend on a choice of basis. The naturality square for
          <span class="katex-inline">\\(f : V \\to W\\)</span> commutes automatically.
        </div>

        <div class="definition-block">
          <strong>Non-Example: Choosing a Basis.</strong>
          Sending a vector space <span class="katex-inline">\\(V\\)</span> to <span class="katex-inline">\\(k^{\\dim V}\\)</span>
          requires choosing a basis. This choice is <em>not</em> natural—different choices give different
          maps, and the naturality square fails in general.
        </div>

        <p>
          Natural transformations distinguish canonical constructions from arbitrary choices. They form
          the morphisms in the <em>functor category</em> <span class="katex-inline">\\([\\mathcal{C}, \\mathcal{D}]\\)</span>,
          whose objects are functors <span class="katex-inline">\\(\\mathcal{C} \\to \\mathcal{D}\\)</span>.
        </p>
      `
    },

    {
      id: 'd11-yoneda',
      title: 'The Yoneda Lemma',
      content: `
        <p>
          The Yoneda Lemma is the deepest result in basic category theory. It says that an object is
          completely determined by its relationships to all other objects. Formally, the "hom-functor"
          <span class="katex-inline">\\(\\mathrm{Hom}(A, -)\\)</span> embeds <span class="katex-inline">\\(\\mathcal{C}\\)</span>
          fully and faithfully into the category of presheaves.
        </p>

        <div class="definition-block">
          <strong>Setup.</strong> Fix a locally small category <span class="katex-inline">\\(\\mathcal{C}\\)</span>
          and an object <span class="katex-inline">\\(A \\in \\mathcal{C}\\)</span>. Define the <em>hom-functor</em>
          <span class="katex-display">
            \\[\\mathrm{Hom}(A, -) : \\mathcal{C} \\to \\mathbf{Set}\\]
          </span>
          by <span class="katex-inline">\\(B \\mapsto \\mathrm{Hom}(A, B)\\)</span> and
          <span class="katex-inline">\\((f : B \\to C) \\mapsto (g \\mapsto f \\circ g)\\)</span>.
          <br><br>
          A <em>presheaf</em> on <span class="katex-inline">\\(\\mathcal{C}\\)</span> is a functor
          <span class="katex-inline">\\(F : \\mathcal{C}^{\\mathrm{op}} \\to \\mathbf{Set}\\)</span>.
          The category of presheaves is <span class="katex-inline">\\([\\mathcal{C}^{\\mathrm{op}}, \\mathbf{Set}]\\)</span>.
        </div>

        <div class="theorem-block">
          <strong>Theorem (Yoneda Lemma).</strong> For any functor <span class="katex-inline">\\(F : \\mathcal{C} \\to \\mathbf{Set}\\)</span>
          and object <span class="katex-inline">\\(A \\in \\mathcal{C}\\)</span>, there is a natural bijection
          <span class="katex-display">
            \\[\\mathrm{Nat}(\\mathrm{Hom}(A, -), F) \\cong F(A)\\]
          </span>
          where <span class="katex-inline">\\(\\mathrm{Nat}\\)</span> denotes natural transformations.
          Moreover, this bijection is natural in both <span class="katex-inline">\\(A\\)</span> and <span class="katex-inline">\\(F\\)</span>.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong>
          Define <span class="katex-inline">\\(\\Phi : \\mathrm{Nat}(\\mathrm{Hom}(A, -), F) \\to F(A)\\)</span> by
          <span class="katex-display">
            \\[\\Phi(\\eta) = \\eta_A(\\mathrm{id}_A)\\]
          </span>
          Given a natural transformation <span class="katex-inline">\\(\\eta\\)</span>, evaluate its component
          at <span class="katex-inline">\\(A\\)</span> on the identity morphism.
          <br><br>
          Conversely, given <span class="katex-inline">\\(x \\in F(A)\\)</span>, define
          <span class="katex-inline">\\(\\eta : \\mathrm{Hom}(A, -) \\Rightarrow F\\)</span> by
          <span class="katex-display">
            \\[\\eta_B(f) = F(f)(x) \\quad \\text{for } f : A \\to B\\]
          </span>
          We must verify naturality. For <span class="katex-inline">\\(g : B \\to C\\)</span>, the square
          <span class="katex-display">
            \\[\\begin{array}{ccc}
              \\mathrm{Hom}(A,B) & \\xrightarrow{g \\circ -} & \\mathrm{Hom}(A,C) \\\\
              \\downarrow{\\eta_B} && \\downarrow{\\eta_C} \\\\
              F(B) & \\xrightarrow{F(g)} & F(C)
            \\end{array}\\]
          </span>
          commutes because
          <span class="katex-display">
            \\[\\eta_C(g \\circ f) = F(g \\circ f)(x) = F(g)(F(f)(x)) = F(g)(\\eta_B(f))\\]
          </span>
          by functoriality of <span class="katex-inline">\\(F\\)</span>.
          <br><br>
          These maps are inverse:
          <ul>
            <li><span class="katex-inline">\\(\\Phi(\\Psi(x)) = \\eta_A(\\mathrm{id}_A) = F(\\mathrm{id}_A)(x) = x\\)</span></li>
            <li>Given <span class="katex-inline">\\(\\eta\\)</span>, <span class="katex-inline">\\(\\Psi(\\Phi(\\eta))\\)</span>
                has components <span class="katex-inline">\\((\\Psi(\\Phi(\\eta)))_B(f) = F(f)(\\eta_A(\\mathrm{id}_A))\\)</span>.
                By naturality of <span class="katex-inline">\\(\\eta\\)</span> at <span class="katex-inline">\\(f : A \\to B\\)</span>:
                <span class="katex-display">
                  \\[F(f)(\\eta_A(\\mathrm{id}_A)) = \\eta_B(f \\circ \\mathrm{id}_A) = \\eta_B(f)\\]
                </span>
            </li>
          </ul>
          Thus <span class="katex-inline">\\(\\Phi\\)</span> is a bijection. <span style="float:right;">∎</span>
        </div>

        <div class="definition-block">
          <strong>Corollary (Yoneda Embedding).</strong> The functor
          <span class="katex-display">
            \\[\\mathcal{Y} : \\mathcal{C} \\to [\\mathcal{C}^{\\mathrm{op}}, \\mathbf{Set}]\\]
          </span>
          defined by <span class="katex-inline">\\(A \\mapsto \\mathrm{Hom}(-, A)\\)</span> is
          <em>fully faithful</em>: it induces a bijection
          <span class="katex-display">
            \\[\\mathrm{Hom}_\\mathcal{C}(A, B) \\cong \\mathrm{Nat}(\\mathrm{Hom}(-, A), \\mathrm{Hom}(-, B))\\]
          </span>
          Thus every category embeds into presheaves. An object is determined by the morphisms into it.
        </div>

        <p>
          The Yoneda Lemma is a kind of "categorified Cayley theorem." Just as every group embeds into
          a permutation group, every category embeds into a category of functors. The philosophy:
          <em>know an object by how the world maps into it</em>.
        </p>
      `
    },

    {
      id: 'd11-visualizer',
      title: 'Yoneda Embedding Visualizer',
      content: `
        <p>
          Explore the Yoneda embedding on a small category. Click objects to see their hom-sets and
          how they determine representable presheaves.
        </p>
        <div id="d11-yoneda-canvas-container"></div>
        <p class="caption">
          <strong>Interaction:</strong> Click an object to highlight all morphisms from/to it.
          The visualization shows how <span class="katex-inline">\\(\\mathrm{Hom}(A, -)\\)</span>
          and <span class="katex-inline">\\(\\mathrm{Hom}(-, A)\\)</span> encode the object's position in the category.
        </p>
      `
    },

    {
      id: 'd11-limits',
      title: 'Limits and Colimits',
      content: `
        <p>
          Universal constructions—products, coproducts, equalizers, pullbacks—are unified by the concept
          of <em>limit</em> and <em>colimit</em>. These are "best approximations" to diagrams, defined
          purely by morphisms.
        </p>

        <div class="definition-block">
          <strong>Definition (Product).</strong> The <em>product</em> of objects <span class="katex-inline">\\(A, B\\)</span>
          is an object <span class="katex-inline">\\(A \\times B\\)</span> with morphisms
          <span class="katex-inline">\\(\\pi_1 : A \\times B \\to A\\)</span>,
          <span class="katex-inline">\\(\\pi_2 : A \\times B \\to B\\)</span> such that:
          <br><br>
          For any <span class="katex-inline">\\(Z\\)</span> with <span class="katex-inline">\\(f : Z \\to A\\)</span>,
          <span class="katex-inline">\\(g : Z \\to B\\)</span>, there exists a unique
          <span class="katex-inline">\\(h : Z \\to A \\times B\\)</span> making this diagram commute:
          <span class="katex-display">
            \\[\\begin{array}{ccc}
              & Z & \\\\
              & \\downarrow{\\exists ! h} & \\\\
              A & \\xleftarrow{\\pi_1} A \\times B & \\xrightarrow{\\pi_2} B
            \\end{array}\\]
          </span>
        </div>

        <div class="definition-block">
          <strong>Definition (Coproduct).</strong> Dually, the <em>coproduct</em> <span class="katex-inline">\\(A \\sqcup B\\)</span>
          has injections <span class="katex-inline">\\(\\iota_1 : A \\to A \\sqcup B\\)</span>,
          <span class="katex-inline">\\(\\iota_2 : B \\to A \\sqcup B\\)</span> with the universal property:
          <br><br>
          For any <span class="katex-inline">\\(f : A \\to Z\\)</span>, <span class="katex-inline">\\(g : B \\to Z\\)</span>,
          there exists unique <span class="katex-inline">\\(h : A \\sqcup B \\to Z\\)</span> such that
          <span class="katex-inline">\\(h \\circ \\iota_1 = f\\)</span> and <span class="katex-inline">\\(h \\circ \\iota_2 = g\\)</span>.
        </div>

        <p>
          In <span class="katex-inline">\\(\\mathbf{Set}\\)</span>, the product is the Cartesian product
          and the coproduct is the disjoint union. In <span class="katex-inline">\\(\\mathbf{Grp}\\)</span>,
          the coproduct is the free product. In <span class="katex-inline">\\(\\mathbf{Top}\\)</span>,
          both have topological structure.
        </p>

        <div class="definition-block">
          <strong>Definition (Equalizer).</strong> Given <span class="katex-inline">\\(f, g : A \\to B\\)</span>,
          the <em>equalizer</em> is an object <span class="katex-inline">\\(E\\)</span> with
          <span class="katex-inline">\\(e : E \\to A\\)</span> such that <span class="katex-inline">\\(f \\circ e = g \\circ e\\)</span>,
          and for any <span class="katex-inline">\\(h : Z \\to A\\)</span> with <span class="katex-inline">\\(f \\circ h = g \\circ h\\)</span>,
          there exists unique <span class="katex-inline">\\(k : Z \\to E\\)</span> with <span class="katex-inline">\\(e \\circ k = h\\)</span>.
          <br><br>
          In <span class="katex-inline">\\(\\mathbf{Set}\\)</span>, <span class="katex-inline">\\(E = \\{a \\in A : f(a) = g(a)\\}\\)</span>.
        </div>

        <div class="definition-block">
          <strong>Definition (Pullback).</strong> Given <span class="katex-inline">\\(f : A \\to C\\)</span>,
          <span class="katex-inline">\\(g : B \\to C\\)</span>, the <em>pullback</em> is
          <span class="katex-inline">\\(A \\times_C B\\)</span> with projections making this square commute:
          <span class="katex-display">
            \\[\\begin{array}{ccc}
              A \\times_C B & \\to & B \\\\
              \\downarrow && \\downarrow{g} \\\\
              A & \\xrightarrow{f} & C
            \\end{array}\\]
          </span>
          and universal among such squares.
        </div>

        <p>
          All limits are special cases of the general definition: a limit of a diagram <span class="katex-inline">\\(D : \\mathcal{J} \\to \\mathcal{C}\\)</span>
          is a terminal object in the category of cones over <span class="katex-inline">\\(D\\)</span>.
          Dually, colimits are initial objects in the category of cocones.
        </p>
      `
    },

    {
      id: 'd11-adjunctions',
      title: 'Adjunctions',
      content: `
        <p>
          Adjunctions are the most important concept in category theory. They capture the idea of
          "optimal approximation": a left adjoint is the "best solution" to a problem posed by the
          right adjoint. Free and forgetful functors form an adjunction; so do many fundamental
          constructions in mathematics.
        </p>

        <div class="definition-block">
          <strong>Definition (Adjunction).</strong> Functors <span class="katex-inline">\\(F : \\mathcal{C} \\to \\mathcal{D}\\)</span>
          and <span class="katex-inline">\\(G : \\mathcal{D} \\to \\mathcal{C}\\)</span> are <em>adjoint</em>,
          written <span class="katex-inline">\\(F \\dashv G\\)</span>, if there is a natural bijection
          <span class="katex-display">
            \\[\\mathrm{Hom}_\\mathcal{D}(F(A), B) \\cong \\mathrm{Hom}_\\mathcal{C}(A, G(B))\\]
          </span>
          for all <span class="katex-inline">\\(A \\in \\mathcal{C}\\)</span>, <span class="katex-inline">\\(B \\in \\mathcal{D}\\)</span>.
          We say <span class="katex-inline">\\(F\\)</span> is <em>left adjoint</em> to <span class="katex-inline">\\(G\\)</span>,
          and <span class="katex-inline">\\(G\\)</span> is <em>right adjoint</em> to <span class="katex-inline">\\(F\\)</span>.
        </div>

        <div class="definition-block">
          <strong>Example: Free-Forgetful Adjunction.</strong>
          Let <span class="katex-inline">\\(F : \\mathbf{Set} \\to \\mathbf{Grp}\\)</span> be the free group functor,
          <span class="katex-inline">\\(U : \\mathbf{Grp} \\to \\mathbf{Set}\\)</span> the forgetful functor. Then
          <span class="katex-display">
            \\[\\mathrm{Hom}_{\\mathbf{Grp}}(F(X), G) \\cong \\mathrm{Hom}_{\\mathbf{Set}}(X, U(G))\\]
          </span>
          A group homomorphism from the free group on <span class="katex-inline">\\(X\\)</span> to <span class="katex-inline">\\(G\\)</span>
          is determined by where it sends elements of <span class="katex-inline">\\(X\\)</span>—an arbitrary function
          <span class="katex-inline">\\(X \\to U(G)\\)</span>.
        </div>

        <div class="definition-block">
          <strong>Unit and Counit.</strong> An adjunction <span class="katex-inline">\\(F \\dashv G\\)</span>
          is equivalently specified by natural transformations:
          <ul>
            <li><em>Unit:</em> <span class="katex-inline">\\(\\eta : \\mathrm{Id}_\\mathcal{C} \\Rightarrow G \\circ F\\)</span></li>
            <li><em>Counit:</em> <span class="katex-inline">\\(\\varepsilon : F \\circ G \\Rightarrow \\mathrm{Id}_\\mathcal{D}\\)</span></li>
          </ul>
          satisfying the <em>triangle identities</em>:
          <span class="katex-display">
            \\[F \\xrightarrow{F\\eta} FGF \\xrightarrow{\\varepsilon F} F = \\mathrm{id}_F\\]
            \\[G \\xrightarrow{\\eta G} GFG \\xrightarrow{G\\varepsilon} G = \\mathrm{id}_G\\]
          </span>
        </div>

        <div class="definition-block">
          <strong>Example: Product-Hom Adjunction.</strong>
          In <span class="katex-inline">\\(\\mathbf{Set}\\)</span>, for fixed <span class="katex-inline">\\(A\\)</span>,
          <span class="katex-inline">\\((-) \\times A : \\mathbf{Set} \\to \\mathbf{Set}\\)</span> is left adjoint to
          <span class="katex-inline">\\(\\mathrm{Hom}(A, -) : \\mathbf{Set} \\to \\mathbf{Set}\\)</span>:
          <span class="katex-display">
            \\[\\mathrm{Hom}(X \\times A, Y) \\cong \\mathrm{Hom}(X, \\mathrm{Hom}(A, Y))\\]
          </span>
          This is the curry-uncurry isomorphism, fundamental to lambda calculus and functional programming.
        </div>

        <p>
          Adjunctions are ubiquitous:
        </p>
        <ul>
          <li>Free ⊣ Forgetful (groups, vector spaces, modules, etc.)</li>
          <li>Tensor ⊣ Hom (module theory)</li>
          <li>Geometric realization ⊣ Singular complex (topology)</li>
          <li>Quantifiers: ∃ ⊣ weakening ⊣ ∀ (logic)</li>
        </ul>
        <p>
          Recognizing adjunctions simplifies proofs, reveals structure, and unifies disparate phenomena.
          As Mac Lane wrote, "Adjoint functors arise everywhere."
        </p>
      `
    },

    {
      id: 'd11-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of category theory.</p>

        <div class="exercise" id="d11-q1">
          <strong>Exercise 1.</strong> Which of the following is a functor from <span class="katex-inline">\\(\\mathbf{Set}\\)</span>
          to <span class="katex-inline">\\(\\mathbf{Set}\\)</span>?
          <div class="multiple-choice">
            <label><input type="radio" name="d11-q1" value="a">
              <span class="katex-inline">\\(F(X) = \\mathcal{P}(X)\\)</span> (power set),
              <span class="katex-inline">\\(F(f)(S) = f(S)\\)</span> (direct image)
            </label>
            <label><input type="radio" name="d11-q1" value="b">
              <span class="katex-inline">\\(F(X) = X \\times X\\)</span>,
              <span class="katex-inline">\\(F(f)(x, y) = (f(y), f(x))\\)</span>
            </label>
            <label><input type="radio" name="d11-q1" value="c">
              <span class="katex-inline">\\(F(X) = X \\sqcup \\{*\\}\\)</span>,
              <span class="katex-inline">\\(F(f)(x) = f(x)\\)</span> for <span class="katex-inline">\\(x \\in X\\)</span>,
              <span class="katex-inline">\\(F(f)(*) = *\\)</span>
            </label>
            <label><input type="radio" name="d11-q1" value="d"> All of the above</label>
          </div>
        </div>

        <div class="exercise" id="d11-q2">
          <strong>Exercise 2.</strong> Let <span class="katex-inline">\\(\\eta : F \\Rightarrow G\\)</span>
          be a natural transformation between functors <span class="katex-inline">\\(\\mathbf{Grp} \\to \\mathbf{Set}\\)</span>.
          Which condition must hold?
          <div class="multiple-choice">
            <label><input type="radio" name="d11-q2" value="a">
              <span class="katex-inline">\\(\\eta_{G \\times H} = \\eta_G \\times \\eta_H\\)</span>
            </label>
            <label><input type="radio" name="d11-q2" value="b">
              For every homomorphism <span class="katex-inline">\\(\\varphi : G \\to H\\)</span>,
              <span class="katex-inline">\\(\\eta_H \\circ F(\\varphi) = G(\\varphi) \\circ \\eta_G\\)</span>
            </label>
            <label><input type="radio" name="d11-q2" value="c">
              <span class="katex-inline">\\(\\eta_G\\)</span> is a bijection for all <span class="katex-inline">\\(G\\)</span>
            </label>
            <label><input type="radio" name="d11-q2" value="d">
              <span class="katex-inline">\\(\\eta_G(1) = 1\\)</span> for all groups <span class="katex-inline">\\(G\\)</span>
            </label>
          </div>
        </div>

        <div class="exercise" id="d11-q3">
          <strong>Exercise 3.</strong> In the proof of the Yoneda Lemma, the bijection
          <span class="katex-inline">\\(\\mathrm{Nat}(\\mathrm{Hom}(A,-), F) \\cong F(A)\\)</span>
          sends <span class="katex-inline">\\(\\eta\\)</span> to <span class="katex-inline">\\(\\eta_A(\\mathrm{id}_A)\\)</span>.
          What is the key step in proving this is a bijection?
          <div class="multiple-choice">
            <label><input type="radio" name="d11-q3" value="a">
              Showing the map is surjective by constructing an inverse
            </label>
            <label><input type="radio" name="d11-q3" value="b">
              Verifying naturality of the transformation <span class="katex-inline">\\(\\eta\\)</span>
            </label>
            <label><input type="radio" name="d11-q3" value="c">
              Using the fact that <span class="katex-inline">\\(\\eta_B(f) = F(f)(\\eta_A(\\mathrm{id}_A))\\)</span>
              by the naturality square at <span class="katex-inline">\\(f : A \\to B\\)</span>
            </label>
            <label><input type="radio" name="d11-q3" value="d">
              Proving <span class="katex-inline">\\(F\\)</span> preserves composition
            </label>
          </div>
        </div>

        <div class="exercise" id="d11-q4">
          <strong>Exercise 4.</strong> Match each categorical concept to its example in <span class="katex-inline">\\(\\mathbf{Set}\\)</span>.
          <div class="drag-drop-exercise" id="d11-q4-drag">
            <div class="drag-items">
              <div class="drag-item" draggable="true" data-value="product">Product</div>
              <div class="drag-item" draggable="true" data-value="coproduct">Coproduct</div>
              <div class="drag-item" draggable="true" data-value="equalizer">Equalizer</div>
              <div class="drag-item" draggable="true" data-value="initial">Initial object</div>
            </div>
            <div class="drop-zones">
              <div class="drop-zone" data-answer="product">Cartesian product <span class="katex-inline">\\(A \\times B\\)</span></div>
              <div class="drop-zone" data-answer="coproduct">Disjoint union <span class="katex-inline">\\(A \\sqcup B\\)</span></div>
              <div class="drop-zone" data-answer="equalizer"><span class="katex-inline">\\(\\{a : f(a) = g(a)\\}\\)</span></div>
              <div class="drop-zone" data-answer="initial">Empty set <span class="katex-inline">\\(\\emptyset\\)</span></div>
            </div>
          </div>
        </div>

        <div class="exercise" id="d11-q5">
          <strong>Exercise 5.</strong> Which of the following is an adjunction?
          <div class="multiple-choice">
            <label><input type="radio" name="d11-q5" value="a">
              Free group <span class="katex-inline">\\(F : \\mathbf{Set} \\to \\mathbf{Grp}\\)</span>
              is left adjoint to forgetful <span class="katex-inline">\\(U : \\mathbf{Grp} \\to \\mathbf{Set}\\)</span>
            </label>
            <label><input type="radio" name="d11-q5" value="b">
              <span class="katex-inline">\\((-) \\times A\\)</span> is left adjoint to <span class="katex-inline">\\(\\mathrm{Hom}(A, -)\\)</span>
            </label>
            <label><input type="radio" name="d11-q5" value="c">
              In <span class="katex-inline">\\(\\mathbf{Vect}_k\\)</span>, tensor product <span class="katex-inline">\\((-) \\otimes V\\)</span>
              is left adjoint to <span class="katex-inline">\\(\\mathrm{Hom}(V, -)\\)</span>
            </label>
            <label><input type="radio" name="d11-q5" value="d"> All of the above</label>
          </div>
        </div>
      `
    },

    {
      id: 'd11-bridge',
      title: 'Bridge to Consciousness',
      content: `
        <p>
          Category theory is the mathematics of mathematics. It abstracts away from sets and elements,
          focusing on relationships and transformations. In doing so, it reveals the skeleton of
          structure itself.
        </p>
        <p>
          What does this have to do with consciousness? Consider: a conscious system is known not by
          its internal "stuff" but by how it relates to the world. Perception is a functor from
          environment to internal representation. Action is a functor in the reverse direction.
          The Yoneda Lemma suggests that the self is nothing more than the totality of its relationships.
        </p>
        <p>
          In the <em>category of conscious systems</em>, objects might be agents with different levels
          of awareness, and morphisms might be information flows or attentional links. Functors could
          represent cognitive processes that preserve certain structures—memory, inference, imagination.
          Natural transformations might be the "canonical" ways two such processes relate, independent
          of the particular contents of thought.
        </p>
        <p>
          Adjunctions appear when we consider the interplay of bottom-up and top-down processing:
          sensation (left adjoint) and prediction (right adjoint), analysis and synthesis, freedom
          and constraint. The unit and counit encode the residuals—prediction error, the gap between
          what we expect and what we perceive.
        </p>
        <p>
          Limits and colimits might describe integration and differentiation in conscious experience:
          the binding problem (how separate features combine into a unified percept) as a limit;
          the generation of multiple interpretations (ambiguity, possibility) as a colimit.
        </p>
        <p>
          Category theory offers a vocabulary for phenomena that resist reduction. Consciousness is
          not a "thing" to be pinned down, but a nexus of relationships, transformations, and
          universal properties. Perhaps the deepest mysteries require the most abstract language.
        </p>
        <p>
          We stand at the threshold. The next chapter ventures into higher categories, where morphisms
          themselves have morphisms, and structure ascends into infinite regress. The mathematics of
          mathematics of mathematics. The mind contemplating itself contemplating itself.
        </p>
        <p style="text-align: center; font-style: italic; margin-top: 2em;">
          "The world is given to me only once, not one existing and one perceived.
          Subject and object are only one." — Erwin Schrödinger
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

    // Yoneda visualizer
    const yonedaContainer = main.querySelector('#d11-yoneda-canvas-container')
    if (yonedaContainer) {
      initYonedaVisualizer(yonedaContainer)
    }

    // Drag-drop exercise
    initDragDrop(main)

    // Multiple choice
    initMultipleChoice(main)
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { }
    }
    cleanupFns = []
  }
}

// ========== Yoneda Embedding Visualizer ==========
function initYonedaVisualizer(container) {
  const { canvas, ctx, cleanup } = createCanvas(container, { height: 420 })
  cleanupFns.push(cleanup)

  // Define a small category: 4 objects, some morphisms
  const objects = [
    { id: 'A', x: 150, y: 100, label: 'A' },
    { id: 'B', x: 350, y: 100, label: 'B' },
    { id: 'C', x: 150, y: 300, label: 'C' },
    { id: 'D', x: 350, y: 300, label: 'D' }
  ]

  const morphisms = [
    { from: 'A', to: 'B', label: 'f' },
    { from: 'A', to: 'C', label: 'g' },
    { from: 'B', to: 'D', label: 'h' },
    { from: 'C', to: 'D', label: 'k' }
  ]

  let selectedObject = null

  function draw() {
    clearCanvas(ctx, chapter.theme.bg)

    // Draw morphisms
    ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.3)
    ctx.lineWidth = 2
    for (const m of morphisms) {
      const from = objects.find(o => o.id === m.from)
      const to = objects.find(o => o.id === m.to)

      const highlight = selectedObject && (selectedObject.id === m.from || selectedObject.id === m.to)
      if (highlight) {
        ctx.strokeStyle = chapter.theme.accent
        ctx.lineWidth = 3
      } else {
        ctx.strokeStyle = withAlpha(chapter.theme.accent, 0.3)
        ctx.lineWidth = 2
      }

      drawArrow(ctx, from.x, from.y, to.x, to.y, { headSize: 10 })

      // Label
      const mx = (from.x + to.x) / 2
      const my = (from.y + to.y) / 2
      ctx.fillStyle = highlight ? chapter.theme.accent : withAlpha('#ffffff', 0.6)
      ctx.font = '14px STIXTwoText'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(m.label, mx, my - 15)
    }

    // Draw objects
    for (const obj of objects) {
      const isSelected = selectedObject && selectedObject.id === obj.id
      if (isSelected) {
        drawGlow(ctx, obj.x, obj.y, 25, chapter.theme.accent, 0.8)
      }

      ctx.fillStyle = isSelected ? chapter.theme.accent : withAlpha(chapter.theme.accent, 0.5)
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, 20, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = chapter.theme.bg
      ctx.font = 'bold 18px STIXTwoText'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(obj.label, obj.x, obj.y)
    }

    // Display information
    if (selectedObject) {
      ctx.fillStyle = '#ffffff'
      ctx.font = '16px STIXTwoText'
      ctx.textAlign = 'left'
      ctx.fillText(`Selected: ${selectedObject.label}`, 20, 30)

      const outgoing = morphisms.filter(m => m.from === selectedObject.id).map(m => m.label).join(', ')
      const incoming = morphisms.filter(m => m.to === selectedObject.id).map(m => m.label).join(', ')

      ctx.font = '14px STIXTwoText'
      ctx.fillText(`Hom(${selectedObject.label}, −): outgoing = {${outgoing || '∅'}}`, 20, 55)
      ctx.fillText(`Hom(−, ${selectedObject.label}): incoming = {${incoming || '∅'}}`, 20, 75)
    } else {
      ctx.fillStyle = withAlpha('#ffffff', 0.6)
      ctx.font = 'italic 14px STIXTwoText'
      ctx.textAlign = 'left'
      ctx.fillText('Click an object to see its hom-sets', 20, 30)
    }
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    selectedObject = null
    for (const obj of objects) {
      if (dist(x, y, obj.x, obj.y) < 20) {
        selectedObject = obj
        break
      }
    }
    draw()
  })

  draw()
}

// ========== Drag-Drop Exercise ==========
function initDragDrop(main) {
  const container = main.querySelector('#d11-q4-drag')
  if (!container) return

  const items = container.querySelectorAll('.drag-item')
  const zones = container.querySelectorAll('.drop-zone')

  items.forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', item.dataset.value)
      item.classList.add('dragging')
    })

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging')
    })
  })

  zones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'move'
      zone.classList.add('drag-over')
    })

    zone.addEventListener('dragleave', () => {
      zone.classList.remove('drag-over')
    })

    zone.addEventListener('drop', (e) => {
      e.preventDefault()
      zone.classList.remove('drag-over')

      const value = e.dataTransfer.getData('text/plain')
      const item = container.querySelector(`.drag-item[data-value="${value}"]`)

      // Clear previous content
      const prev = zone.querySelector('.drag-item')
      if (prev) {
        container.querySelector('.drag-items').appendChild(prev)
      }

      zone.appendChild(item)
      checkDragDrop()
    })
  })

  function checkDragDrop() {
    let allCorrect = true
    zones.forEach(zone => {
      const item = zone.querySelector('.drag-item')
      if (!item || item.dataset.value !== zone.dataset.answer) {
        allCorrect = false
        zone.classList.remove('correct')
        zone.classList.add('incorrect')
      } else {
        zone.classList.remove('incorrect')
        zone.classList.add('correct')
      }
    })

    if (allCorrect && container.querySelectorAll('.drop-zone .drag-item').length === zones.length) {
      setTimeout(() => {
        zones.forEach(z => z.classList.add('correct'))
      }, 100)
    }
  }
}

// ========== Multiple Choice ==========
function initMultipleChoice(main) {
  const answers = {
    'd11-q1': 'd',  // All are functors
    'd11-q2': 'b',  // Naturality condition
    'd11-q3': 'c',  // Naturality square key step
    'd11-q5': 'd'   // All are adjunctions
  }

  for (const [qid, correctAnswer] of Object.entries(answers)) {
    const radios = main.querySelectorAll(`input[name="${qid}"]`)
    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        const exercise = main.querySelector(`#${qid}`)
        if (!exercise) return

        if (radio.value === correctAnswer) {
          exercise.classList.remove('incorrect')
          exercise.classList.add('correct')
        } else {
          exercise.classList.remove('correct')
          exercise.classList.add('incorrect')
        }
      })
    })
  }
}

export default chapter
