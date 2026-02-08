import { createCanvas, clearCanvas, drawGlow, drawParticle, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd09',
  title: 'The Arithmetic',
  subtitle: 'Rings & Fields',
  theme: { accent: '#00ff88', bg: '#050510' },
  heroImage: '../images-deep/d09.png',

  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      content: `
        <p>If groups capture the essence of <em>symmetry</em>, then rings capture the essence of <em>arithmetic</em>. A ring is an algebraic structure with two operations—addition and multiplication—that behave much like the integers ℤ.</p>

        <p>Rings are everywhere in mathematics:</p>
        <ul>
          <li>The integers ℤ with ordinary addition and multiplication</li>
          <li>Polynomial rings $R[x]$ where we add and multiply polynomials</li>
          <li>Matrix rings $M_n(\\mathbb{R})$ with matrix addition and multiplication</li>
          <li>Modular arithmetic $\\mathbb{Z}/n\\mathbb{Z}$ — the foundation of cryptography</li>
        </ul>

        <p>When a ring has "nice enough" properties—when every nonzero element has a multiplicative inverse—we call it a <strong>field</strong>. Fields are the natural setting for solving equations, and they include the rational numbers ℚ, real numbers ℝ, complex numbers ℂ, and finite fields $\\mathbb{F}_p$ used in coding theory and cryptography.</p>

        <div class="bridge-note">
          <strong>The Hierarchy of Structure</strong><br>
          Group → Ring → Integral Domain → Field<br>
          Each step adds more structure, more constraints, and more powerful theorems.
        </div>
      `
    },

    {
      id: 'ring-axioms',
      title: 'Ring Axioms',
      content: `
        <div class="definition-block">
          <strong>Definition (Ring).</strong> A <em>ring</em> is a set $R$ equipped with two binary operations, addition $(+)$ and multiplication $(\\cdot)$, satisfying:

          <ol>
            <li><strong>$(R, +)$ is an abelian group</strong>:
              <ul>
                <li>Associativity: $(a + b) + c = a + (b + c)$</li>
                <li>Identity: There exists $0 \\in R$ with $a + 0 = a$ for all $a$</li>
                <li>Inverses: For each $a \\in R$, there exists $-a$ with $a + (-a) = 0$</li>
                <li>Commutativity: $a + b = b + a$</li>
              </ul>
            </li>
            <li><strong>$(R, \\cdot)$ is a monoid</strong>:
              <ul>
                <li>Associativity: $(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$</li>
                <li>Identity: There exists $1 \\in R$ with $a \\cdot 1 = 1 \\cdot a = a$ for all $a$</li>
              </ul>
            </li>
            <li><strong>Distributive laws</strong>:
              <ul>
                <li>Left: $a \\cdot (b + c) = a \\cdot b + a \\cdot c$</li>
                <li>Right: $(b + c) \\cdot a = b \\cdot a + c \\cdot a$</li>
              </ul>
            </li>
          </ol>

          <p>If multiplication is also commutative ($a \\cdot b = b \\cdot a$), we call $R$ a <em>commutative ring</em>.</p>
        </div>

        <p>The distributive laws are what make a ring a ring. They connect addition and multiplication, allowing us to "expand" products and "factor" sums just as we do with ordinary arithmetic.</p>

        <div class="theorem-block">
          <strong>Basic Properties.</strong> In any ring $R$:
          <ol>
            <li>$a \\cdot 0 = 0 \\cdot a = 0$ for all $a \\in R$</li>
            <li>$a \\cdot (-b) = (-a) \\cdot b = -(a \\cdot b)$</li>
            <li>$(-a) \\cdot (-b) = a \\cdot b$</li>
            <li>If $1 = 0$, then $R = \\{0\\}$ (the trivial ring)</li>
          </ol>
        </div>

        <div class="proof-block">
          <strong>Proof sketch.</strong> For (1): We have $a \\cdot 0 = a \\cdot (0 + 0) = a \\cdot 0 + a \\cdot 0$ by distributivity. Subtracting $a \\cdot 0$ from both sides gives $0 = a \\cdot 0$. The other properties follow similarly from the axioms.
        </div>

        <div class="example-block">
          <strong>Example (The Integers).</strong> The integers $\\mathbb{Z}$ with ordinary addition and multiplication form a commutative ring. The additive identity is $0$, the multiplicative identity is $1$, and the distributive law $a(b + c) = ab + ac$ holds for all integers.
        </div>

        <div class="example-block">
          <strong>Example (Matrices).</strong> The set $M_n(\\mathbb{R})$ of $n \\times n$ real matrices forms a ring under matrix addition and multiplication. This ring is <em>not</em> commutative when $n \\geq 2$, since matrix multiplication is not commutative.
        </div>
      `
    },

    {
      id: 'examples',
      title: 'Examples of Rings',
      content: `
        <div class="example-block">
          <strong>Example (Modular Arithmetic).</strong> For a positive integer $n$, the set $\\mathbb{Z}/n\\mathbb{Z} = \\{0, 1, 2, \\ldots, n-1\\}$ forms a ring under addition and multiplication modulo $n$.

          <p>For instance, in $\\mathbb{Z}/6\\mathbb{Z}$:</p>
          <ul>
            <li>$4 + 5 = 9 \\equiv 3 \\pmod{6}$</li>
            <li>$3 \\cdot 4 = 12 \\equiv 0 \\pmod{6}$</li>
          </ul>

          <p>Note that $3 \\cdot 4 = 0$ even though neither $3$ nor $4$ is zero. Such elements are called <em>zero divisors</em>.</p>
        </div>

        <div class="definition-block">
          <strong>Definition (Zero Divisor, Unit).</strong> In a ring $R$:
          <ul>
            <li>A nonzero element $a \\in R$ is a <em>zero divisor</em> if there exists nonzero $b \\in R$ with $ab = 0$</li>
            <li>An element $u \\in R$ is a <em>unit</em> if there exists $v \\in R$ with $uv = vu = 1$</li>
          </ul>

          <p>The set of units in $R$ forms a group under multiplication, denoted $R^\\times$ or $U(R)$.</p>
        </div>

        <div class="example-block">
          <strong>Example (Units and Zero Divisors).</strong>
          <ul>
            <li>In $\\mathbb{Z}$, the only units are $\\pm 1$, and there are no zero divisors</li>
            <li>In $\\mathbb{Z}/12\\mathbb{Z}$, the units are $\\{1, 5, 7, 11\\}$ (elements coprime to 12)</li>
            <li>In $\\mathbb{Z}/12\\mathbb{Z}$, the zero divisors include $2, 3, 4, 6, 8, 9, 10$ (e.g., $2 \\cdot 6 = 0$)</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Example (Polynomial Rings).</strong> If $R$ is a ring, we can form the <em>polynomial ring</em> $R[x]$ consisting of all polynomials
          $$a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$$
          with coefficients $a_i \\in R$. Addition and multiplication are defined as usual for polynomials.

          <p>If $R$ is commutative, so is $R[x]$. The degree of a product is the sum of degrees (when $R$ has no zero divisors).</p>
        </div>

        <div class="definition-block">
          <strong>Definition (Integral Domain).</strong> A commutative ring $R$ with $1 \\neq 0$ is an <em>integral domain</em> if it has no zero divisors. Equivalently, for all $a, b \\in R$:
          $$ab = 0 \\implies a = 0 \\text{ or } b = 0$$

          <p>Examples: $\\mathbb{Z}$, any field, $\\mathbb{Z}[x]$</p>
          <p>Non-examples: $\\mathbb{Z}/6\\mathbb{Z}$ (since $2 \\cdot 3 = 0$), $M_2(\\mathbb{R})$ (non-commutative, has zero divisors)</p>
        </div>
      `
    },

    {
      id: 'ideals',
      title: 'Ideals',
      content: `
        <p>In group theory, we studied normal subgroups—the subgroups that allow us to form quotient groups. In ring theory, the analogous concept is the <em>ideal</em>.</p>

        <div class="definition-block">
          <strong>Definition (Ideal).</strong> A subset $I$ of a ring $R$ is a <em>(two-sided) ideal</em> if:
          <ol>
            <li>$I$ is a subgroup of $(R, +)$ (in particular, $0 \\in I$)</li>
            <li>For all $a \\in I$ and $r \\in R$, both $ra \\in I$ and $ar \\in I$ (absorption property)</li>
          </ol>

          <p>If $R$ is commutative, conditions (2) collapse to: for all $a \\in I$ and $r \\in R$, we have $ra \\in I$.</p>
        </div>

        <p>Ideals "absorb" multiplication from the outside. If you multiply an element of $I$ by <em>any</em> element of $R$, you stay in $I$.</p>

        <div class="example-block">
          <strong>Example (Ideals in ℤ).</strong> Every ideal in $\\mathbb{Z}$ has the form $n\\mathbb{Z} = \\{nk : k \\in \\mathbb{Z}\\}$ for some integer $n \\geq 0$. These are precisely the multiples of $n$.

          <ul>
            <li>$2\\mathbb{Z}$ is the ideal of even integers</li>
            <li>$5\\mathbb{Z}$ is the ideal of multiples of $5$</li>
            <li>$\\{0\\}$ is the trivial ideal</li>
            <li>$\\mathbb{Z}$ is the improper ideal</li>
          </ul>
        </div>

        <div class="definition-block">
          <strong>Definition (Principal Ideal).</strong> An ideal $I$ is <em>principal</em> if $I = (a) = Ra = \\{ra : r \\in R\\}$ for some $a \\in R$. We call $(a)$ the <em>principal ideal generated by $a$</em>.
        </div>

        <div class="theorem-block">
          <strong>Theorem.</strong> Every ideal in $\\mathbb{Z}$ is principal.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong> Let $I$ be an ideal in $\\mathbb{Z}$. If $I = \\{0\\}$, then $I = (0)$. Otherwise, $I$ contains positive integers. Let $n$ be the smallest positive integer in $I$ (by well-ordering).

          <p>We claim $I = (n)$. Clearly $(n) \\subseteq I$ since $n \\in I$ and $I$ is an ideal. For the reverse inclusion, let $a \\in I$. By the division algorithm, $a = qn + r$ with $0 \\leq r < n$. Then $r = a - qn \\in I$ (since $a, qn \\in I$). But $n$ was the smallest positive element, so $r = 0$. Thus $a = qn \\in (n)$. ∎</p>
        </div>

        <div class="example-block">
          <strong>Example (Ideals in ℤ/nℤ).</strong> In $\\mathbb{Z}/6\\mathbb{Z}$, the ideals are:
          <ul>
            <li>$\\{0\\}$ (trivial)</li>
            <li>$\\{0, 2, 4\\} = (2)$ (multiples of $2$)</li>
            <li>$\\{0, 3\\} = (3)$ (multiples of $3$)</li>
            <li>$\\mathbb{Z}/6\\mathbb{Z} = (1)$ (whole ring)</li>
          </ul>

          <p>Notice that the ideals correspond to divisors of $6$.</p>
        </div>

        <div class="definition-block">
          <strong>Definition (Generated Ideal).</strong> If $S \\subseteq R$, the <em>ideal generated by $S$</em> is
          $$(S) = \\left\\{ \\sum_{i=1}^n r_i s_i t_i : r_i, t_i \\in R, s_i \\in S, n \\in \\mathbb{N} \\right\\}$$

          <p>This is the smallest ideal containing $S$. For commutative rings, $(S) = \\{\\sum r_i s_i : r_i \\in R, s_i \\in S\\}$.</p>
        </div>
      `
    },

    {
      id: 'quotient-rings',
      title: 'Quotient Rings',
      content: `
        <p>Just as we form quotient groups $G/N$ when $N$ is a normal subgroup, we can form quotient rings $R/I$ when $I$ is an ideal.</p>

        <div class="definition-block">
          <strong>Definition (Quotient Ring).</strong> Let $I$ be an ideal in a ring $R$. The <em>quotient ring</em> $R/I$ is the set of cosets
          $$R/I = \\{a + I : a \\in R\\}$$
          with operations:
          <ul>
            <li>$(a + I) + (b + I) = (a + b) + I$</li>
            <li>$(a + I) \\cdot (b + I) = (ab) + I$</li>
          </ul>
        </div>

        <p>The absorption property of ideals ensures that multiplication is well-defined: if $a + I = a' + I$ and $b + I = b' + I$, then $ab + I = a'b' + I$.</p>

        <div class="example-block">
          <strong>Example.</strong> The quotient ring $\\mathbb{Z}/(n)$ is precisely $\\mathbb{Z}/n\\mathbb{Z}$, the ring of integers modulo $n$. The coset $a + (n)$ is the equivalence class of $a$ under the relation $a \\sim b \\iff n \\mid (a - b)$.
        </div>

        <div class="theorem-block">
          <strong>Theorem (First Isomorphism Theorem for Rings).</strong> Let $\\varphi: R \\to S$ be a ring homomorphism. Then:
          $$R/\\ker(\\varphi) \\cong \\text{Im}(\\varphi)$$

          <p>Here $\\ker(\\varphi) = \\{a \\in R : \\varphi(a) = 0\\}$ is the kernel, which is an ideal of $R$.</p>
        </div>

        <div class="proof-block">
          <strong>Proof sketch.</strong> Define $\\bar{\\varphi}: R/\\ker(\\varphi) \\to \\text{Im}(\\varphi)$ by $\\bar{\\varphi}(a + \\ker(\\varphi)) = \\varphi(a)$. This is well-defined (if $a + \\ker(\\varphi) = b + \\ker(\\varphi)$, then $a - b \\in \\ker(\\varphi)$, so $\\varphi(a) = \\varphi(b)$). It's a homomorphism, injective (kernel is trivial), and surjective (by definition of image). ∎
        </div>

        <div class="example-block">
          <strong>Example.</strong> Consider the evaluation homomorphism $\\varphi: \\mathbb{R}[x] \\to \\mathbb{R}$ defined by $\\varphi(p(x)) = p(0)$ (evaluate at $x = 0$).

          <ul>
            <li>The kernel is $\\ker(\\varphi) = (x) = \\{xp(x) : p(x) \\in \\mathbb{R}[x]\\}$ (polynomials with zero constant term)</li>
            <li>The image is $\\mathbb{R}$ (every real number is $p(0)$ for the constant polynomial $p(x) = r$)</li>
            <li>By the first isomorphism theorem: $\\mathbb{R}[x]/(x) \\cong \\mathbb{R}$</li>
          </ul>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Correspondence Theorem).</strong> If $I$ is an ideal of $R$, there is a one-to-one correspondence between:
          <ul>
            <li>Ideals of $R/I$</li>
            <li>Ideals of $R$ that contain $I$</li>
          </ul>

          <p>This correspondence preserves inclusion and operations on ideals.</p>
        </div>
      `
    },

    {
      id: 'fields',
      title: 'Fields',
      content: `
        <p>A field is a ring where every nonzero element has a multiplicative inverse—a ring where you can divide by any nonzero element.</p>

        <div class="definition-block">
          <strong>Definition (Field).</strong> A <em>field</em> is a commutative ring $F$ with $1 \\neq 0$ such that every nonzero element is a unit. Equivalently:
          <ul>
            <li>$(F, +)$ is an abelian group</li>
            <li>$(F \\setminus \\{0\\}, \\cdot)$ is an abelian group</li>
            <li>The distributive law holds</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Examples of Fields.</strong>
          <ul>
            <li>$\\mathbb{Q}$ (rational numbers), $\\mathbb{R}$ (real numbers), $\\mathbb{C}$ (complex numbers)</li>
            <li>$\\mathbb{Z}/p\\mathbb{Z}$ for any prime $p$ (denoted $\\mathbb{F}_p$)</li>
            <li>$\\mathbb{Q}(\\sqrt{2}) = \\{a + b\\sqrt{2} : a, b \\in \\mathbb{Q}\\}$ (field extension)</li>
            <li>Finite fields $\\mathbb{F}_{p^n}$ with $p^n$ elements (for prime $p$ and $n \\geq 1$)</li>
          </ul>
        </div>

        <div class="theorem-block">
          <strong>Theorem.</strong> $\\mathbb{Z}/n\\mathbb{Z}$ is a field if and only if $n$ is prime.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong> ($\\Rightarrow$) Suppose $\\mathbb{Z}/n\\mathbb{Z}$ is a field. If $n = ab$ with $1 < a < n$, then $a$ and $b$ are nonzero in $\\mathbb{Z}/n\\mathbb{Z}$, but $ab = n \\equiv 0$. This contradicts the fact that fields have no zero divisors. So $n$ must be prime.

          <p>($\\Leftarrow$) Suppose $n = p$ is prime. Let $a \\in \\mathbb{Z}/p\\mathbb{Z}$ with $a \\neq 0$. Then $\\gcd(a, p) = 1$, so by Bézout's identity there exist $u, v$ with $ua + vp = 1$. Reducing modulo $p$ gives $ua \\equiv 1 \\pmod{p}$, so $u$ is the multiplicative inverse of $a$. ∎</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem.</strong> Every field is an integral domain.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong> Let $F$ be a field, and suppose $ab = 0$ with $a \\neq 0$. Then $a$ has a multiplicative inverse $a^{-1}$, so
          $$b = 1 \\cdot b = (a^{-1}a)b = a^{-1}(ab) = a^{-1} \\cdot 0 = 0$$
          Thus $F$ has no zero divisors. ∎
        </div>

        <div class="theorem-block">
          <strong>Theorem (Finite Integral Domains are Fields).</strong> Every finite integral domain is a field.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong> Let $D$ be a finite integral domain, and let $a \\in D$ with $a \\neq 0$. Consider the map $\\varphi: D \\to D$ defined by $\\varphi(x) = ax$.

          <p>Since $D$ has no zero divisors, $\\varphi$ is injective: if $ax = ay$, then $a(x - y) = 0$, so $x = y$. But an injective map from a finite set to itself is surjective. So there exists $b \\in D$ with $ab = 1$. Thus $a$ is a unit. ∎</p>
        </div>

        <div class="example-block">
          <strong>Example (Finite Fields).</strong> For a prime $p$, the field $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ has exactly $p$ elements. More generally, for each prime power $q = p^n$, there exists a unique (up to isomorphism) finite field $\\mathbb{F}_q$ with $q$ elements.

          <p>For instance, $\\mathbb{F}_4$ can be constructed as $\\mathbb{F}_2[x]/(x^2 + x + 1)$, the polynomials over $\\mathbb{F}_2$ modulo the irreducible polynomial $x^2 + x + 1$.</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem (Ideals in Fields).</strong> A field $F$ has exactly two ideals: $\\{0\\}$ and $F$.
        </div>

        <div class="proof-block">
          <strong>Proof.</strong> Let $I$ be a nonzero ideal in $F$. Then $I$ contains some $a \\neq 0$. Since $F$ is a field, $a^{-1}$ exists. Then $1 = a^{-1} \\cdot a \\in I$ (by the absorption property). But then for any $r \\in F$, we have $r = r \\cdot 1 \\in I$. So $I = F$. ∎
        </div>
      `
    },

    {
      id: 'pids-ufds',
      title: 'PIDs and UFDs',
      content: `
        <p>In the integers ℤ, every ideal is principal—generated by a single element. Rings with this property are called <em>principal ideal domains</em>.</p>

        <div class="definition-block">
          <strong>Definition (Principal Ideal Domain).</strong> An integral domain $R$ is a <em>principal ideal domain (PID)</em> if every ideal in $R$ is principal.
        </div>

        <div class="example-block">
          <strong>Examples of PIDs.</strong>
          <ul>
            <li>$\\mathbb{Z}$ (we proved this earlier)</li>
            <li>Any field $F$ (only ideals are $(0)$ and $(1) = F$)</li>
            <li>$F[x]$ for any field $F$ (proven using the division algorithm for polynomials)</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Non-example.</strong> The ring $\\mathbb{Z}[x]$ is <em>not</em> a PID. The ideal $(2, x)$ (generated by $2$ and $x$) is not principal. If $(2, x) = (f(x))$ for some $f(x) \\in \\mathbb{Z}[x]$, then $f(x)$ divides both $2$ and $x$. But the only common divisors of $2$ and $x$ in $\\mathbb{Z}[x]$ are units ($\\pm 1$), so $(2, x) = \\mathbb{Z}[x]$. However, $1 \\notin (2, x)$ (every element of $(2, x)$ is either even or has $x$ as a factor).
        </div>

        <p>Another important class of rings consists of those where unique factorization holds—where every element factors uniquely into irreducibles, like the fundamental theorem of arithmetic for ℤ.</p>

        <div class="definition-block">
          <strong>Definition (Unique Factorization Domain).</strong> An integral domain $R$ is a <em>unique factorization domain (UFD)</em> if:
          <ol>
            <li>Every nonzero non-unit element can be written as a product of irreducibles</li>
            <li>This factorization is unique up to reordering and units</li>
          </ol>

          <p>An element $p \\in R$ is <em>irreducible</em> if $p$ is not a unit and whenever $p = ab$, either $a$ or $b$ is a unit.</p>
        </div>

        <div class="example-block">
          <strong>Examples of UFDs.</strong>
          <ul>
            <li>$\\mathbb{Z}$ (fundamental theorem of arithmetic)</li>
            <li>$F[x]$ for any field $F$ (polynomials factor uniquely into irreducibles)</li>
            <li>$\\mathbb{Z}[x]$ (Gauss's lemma shows unique factorization)</li>
          </ul>
        </div>

        <div class="example-block">
          <strong>Non-example.</strong> The ring $\\mathbb{Z}[\\sqrt{-5}] = \\{a + b\\sqrt{-5} : a, b \\in \\mathbb{Z}\\}$ is <em>not</em> a UFD. We have two distinct factorizations:
          $$6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$$

          <p>One can verify that $2, 3, 1 + \\sqrt{-5}, 1 - \\sqrt{-5}$ are all irreducible and pairwise non-associate (not equal up to units).</p>
        </div>

        <div class="theorem-block">
          <strong>Theorem.</strong> Every PID is a UFD.
        </div>

        <div class="proof-block">
          <strong>Proof sketch.</strong> The key steps are:
          <ol>
            <li>In a PID, every nonzero non-unit has a factorization into irreducibles (proven using maximal ideals and ascending chain condition)</li>
            <li>In a PID, irreducibles are prime: if $p$ is irreducible and $p \\mid ab$, then $p \\mid a$ or $p \\mid b$</li>
            <li>Prime factorizations are unique (standard argument using primality)</li>
          </ol>
          The full proof requires developing the theory of ascending chains of ideals. ∎
        </div>

        <div class="theorem-block">
          <strong>Theorem (Gauss).</strong> If $R$ is a UFD, then so is $R[x]$.
        </div>

        <p>This allows us to conclude that $\\mathbb{Z}[x]$, $\\mathbb{Z}[x, y]$, and generally $\\mathbb{Z}[x_1, \\ldots, x_n]$ are all UFDs (though not PIDs for $n \\geq 1$).</p>

        <div class="bridge-note">
          <strong>The Hierarchy Summarized</strong><br>
          Field ⊂ PID ⊂ UFD ⊂ Integral Domain ⊂ Commutative Ring ⊂ Ring

          <p>Each inclusion is strict: there exist UFDs that are not PIDs, integral domains that are not UFDs, and so on. Understanding which properties a ring possesses determines which theorems apply and which algebraic techniques are available.</p>
        </div>
      `
    },

    {
      id: 'visualization',
      title: 'Ring Calculator',
      content: `
        <p>Explore the structure of $\\mathbb{Z}/n\\mathbb{Z}$ by selecting a modulus $n$. The visualization shows addition and multiplication tables, highlights units and zero divisors, and displays the ideals of the ring.</p>

        <div id="ring-viz-controls">
          <label>Select modulus n:</label>
          <div id="modulus-buttons"></div>
        </div>

        <div id="ring-canvas-container"></div>

        <div id="ring-info">
          <p><strong>Legend:</strong></p>
          <ul>
            <li><span style="color: #00ff88;">Green</span> — Units (invertible elements)</li>
            <li><span style="color: #ff4444;">Red</span> — Zero divisors</li>
            <li><span style="color: #6699ff;">Blue</span> — Zero element</li>
            <li><span style="color: #ffaa00;">Orange</span> — Other elements</li>
          </ul>
          <p id="ring-stats"></p>
          <p id="ideal-list"></p>
        </div>
      `
    },

    {
      id: 'exercises',
      title: 'Exercises',
      content: `
        <div class="exercise" data-id="d09-q1">
          <p><strong>Exercise 1.</strong> Which of the following is a ring but NOT a field?</p>
          <div class="multiple-choice">
            <label><input type="radio" name="d09-q1" value="a"> (a) $\\mathbb{Q}$</label>
            <label><input type="radio" name="d09-q1" value="b"> (b) $\\mathbb{Z}/7\\mathbb{Z}$</label>
            <label><input type="radio" name="d09-q1" value="c"> (c) $\\mathbb{Z}$</label>
            <label><input type="radio" name="d09-q1" value="d"> (d) $\\mathbb{C}$</label>
          </div>
          <button class="check-answer" onclick="checkAnswer('d09-q1', 'c')">Check Answer</button>
          <div class="feedback" id="feedback-d09-q1"></div>
        </div>

        <div class="exercise" data-id="d09-q2">
          <p><strong>Exercise 2.</strong> What are the units in $\\mathbb{Z}/12\\mathbb{Z}$?</p>
          <div class="multiple-choice">
            <label><input type="radio" name="d09-q2" value="a"> (a) $\\{1, 11\\}$</label>
            <label><input type="radio" name="d09-q2" value="b"> (b) $\\{1, 5, 7, 11\\}$</label>
            <label><input type="radio" name="d09-q2" value="c"> (c) $\\{1, 2, 3, 4, 6\\}$</label>
            <label><input type="radio" name="d09-q2" value="d"> (d) All nonzero elements</label>
          </div>
          <button class="check-answer" onclick="checkAnswer('d09-q2', 'b')">Check Answer</button>
          <div class="feedback" id="feedback-d09-q2"></div>
          <div class="hint">Hint: An element $a$ is a unit if $\\gcd(a, 12) = 1$.</div>
        </div>

        <div class="exercise" data-id="d09-q3">
          <p><strong>Exercise 3.</strong> Match each algebraic structure with its definition:</p>
          <div class="drag-drop-exercise">
            <div class="drag-items">
              <div class="drag-item" draggable="true" data-value="group">Group</div>
              <div class="drag-item" draggable="true" data-value="ring">Ring</div>
              <div class="drag-item" draggable="true" data-value="field">Field</div>
              <div class="drag-item" draggable="true" data-value="domain">Integral Domain</div>
            </div>
            <div class="drop-zones">
              <div class="drop-zone" data-answer="group">
                <span class="zone-label">Set with one associative operation, identity, and inverses</span>
                <div class="drop-target"></div>
              </div>
              <div class="drop-zone" data-answer="ring">
                <span class="zone-label">Set with addition (abelian group) and multiplication (monoid), plus distributivity</span>
                <div class="drop-target"></div>
              </div>
              <div class="drop-zone" data-answer="domain">
                <span class="zone-label">Commutative ring with no zero divisors</span>
                <div class="drop-target"></div>
              </div>
              <div class="drop-zone" data-answer="field">
                <span class="zone-label">Commutative ring where every nonzero element is a unit</span>
                <div class="drop-target"></div>
              </div>
            </div>
          </div>
          <button class="check-answer" onclick="checkDragDrop('d09-q3')">Check Answer</button>
          <div class="feedback" id="feedback-d09-q3"></div>
        </div>

        <div class="exercise" data-id="d09-q4">
          <p><strong>Exercise 4.</strong> Prove that $\\mathbb{Z}/p\\mathbb{Z}$ is a field when $p$ is prime. Arrange the following proof steps in order:</p>
          <div class="proof-steps-exercise">
            <div class="proof-steps" id="steps-d09-q4">
              <div class="proof-step" draggable="true" data-order="3">Therefore $ua \\equiv 1 \\pmod{p}$, so $a$ has a multiplicative inverse.</div>
              <div class="proof-step" draggable="true" data-order="1">Let $a \\in \\mathbb{Z}/p\\mathbb{Z}$ with $a \\neq 0$.</div>
              <div class="proof-step" draggable="true" data-order="4">Since every nonzero element has an inverse, $\\mathbb{Z}/p\\mathbb{Z}$ is a field.</div>
              <div class="proof-step" draggable="true" data-order="2">Since $\\gcd(a, p) = 1$, Bézout's identity gives integers $u, v$ with $ua + vp = 1$.</div>
            </div>
          </div>
          <button class="check-answer" onclick="checkProofSteps('d09-q4')">Check Answer</button>
          <div class="feedback" id="feedback-d09-q4"></div>
        </div>

        <div class="exercise" data-id="d09-q5">
          <p><strong>Exercise 5.</strong> Which of the following are ideals of $\\mathbb{Z}/6\\mathbb{Z}$?</p>
          <div class="multiple-choice">
            <label><input type="radio" name="d09-q5" value="a"> (a) $\\{0, 2, 4\\}$ only</label>
            <label><input type="radio" name="d09-q5" value="b"> (b) $\\{0, 3\\}$ only</label>
            <label><input type="radio" name="d09-q5" value="c"> (c) $\\{0\\}, \\{0, 2, 4\\}, \\{0, 3\\}, \\mathbb{Z}/6\\mathbb{Z}$</label>
            <label><input type="radio" name="d09-q5" value="d"> (d) All subsets</label>
          </div>
          <button class="check-answer" onclick="checkAnswer('d09-q5', 'c')">Check Answer</button>
          <div class="feedback" id="feedback-d09-q5"></div>
          <div class="hint">Hint: Ideals must be closed under addition and multiplication by any ring element. They correspond to divisors of 6.</div>
        </div>
      `
    },

    {
      id: 'bridge',
      title: 'Bridge to the Next',
      content: `
        <div class="bridge-note">
          <p>Rings generalize arithmetic. They capture the dual structure of addition and multiplication, allowing us to study number systems, polynomials, matrices, and more within a unified framework.</p>

          <p>When we add the requirement that nonzero elements have multiplicative inverses, we arrive at <strong>fields</strong>—the natural setting for solving equations. Fields enable division, and division enables the powerful techniques of linear algebra, calculus, and algebraic geometry.</p>

          <p>The study of rings reveals a deep hierarchy:</p>
          <ul>
            <li><strong>Rings</strong> have addition and multiplication</li>
            <li><strong>Integral domains</strong> have no zero divisors</li>
            <li><strong>Principal ideal domains</strong> have all ideals generated by single elements</li>
            <li><strong>Unique factorization domains</strong> have unique prime factorization</li>
            <li><strong>Fields</strong> have division by nonzero elements</li>
          </ul>

          <p>Each step up this ladder adds structure, imposes constraints, and unlocks new theorems. This hierarchy is the algebra of computation itself—determining what can be calculated, factored, and solved.</p>

          <p><em>Next, we venture into vector spaces—where fields act on collections of vectors, giving rise to linear algebra, the language of continuous mathematics and quantum mechanics.</em></p>
        </div>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Initialize ring visualization
    const container = main.querySelector('#ring-canvas-container')
    if (container) {
      initRingVisualization(container)
    }

    // Initialize modulus buttons
    const btnContainer = main.querySelector('#modulus-buttons')
    if (btnContainer) {
      for (let n = 3; n <= 12; n++) {
        const btn = document.createElement('button')
        btn.textContent = n
        btn.classList.add('modulus-btn')
        if (n === 6) btn.classList.add('active')
        btn.addEventListener('click', () => {
          document.querySelectorAll('.modulus-btn').forEach(b => b.classList.remove('active'))
          btn.classList.add('active')
          updateRingVisualization(n)
        })
        btnContainer.appendChild(btn)
      }
    }

    // Initialize drag-and-drop for exercise 3
    initDragDrop('d09-q3')

    // Initialize proof steps for exercise 4
    initProofSteps('d09-q4')

    // Collect cleanup functions from canvases
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

// ============================================================================
// RING VISUALIZATION
// ============================================================================

let ringCanvas = null
let ringN = 6

function initRingVisualization(container) {
  ringCanvas = createCanvas(container, { height: 420 })
  updateRingVisualization(6)
}

function updateRingVisualization(n) {
  ringN = n
  if (!ringCanvas) return

  const ctx = ringCanvas.getContext('2d')
  const W = ringCanvas.width
  const H = ringCanvas.height

  clearCanvas(ringCanvas)

  // Compute ring properties
  const elements = Array.from({ length: n }, (_, i) => i)
  const units = elements.filter(a => gcd(a, n) === 1 && a !== 0)
  const zeroDivisors = elements.filter(a => {
    if (a === 0) return false
    for (let b = 1; b < n; b++) {
      if ((a * b) % n === 0) return true
    }
    return false
  })

  // Draw elements in a circle
  const cx = W / 2
  const cy = H / 2
  const radius = Math.min(W, H) * 0.35

  ctx.font = '16px "Fira Code", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  elements.forEach((el, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2
    const x = cx + radius * Math.cos(angle)
    const y = cy + radius * Math.sin(angle)

    // Determine color
    let color = '#ffaa00' // default
    if (el === 0) color = '#6699ff'
    else if (units.includes(el)) color = '#00ff88'
    else if (zeroDivisors.includes(el)) color = '#ff4444'

    // Draw glow + particle
    drawGlow(ctx, x, y, 20, color, 0.6)
    drawParticle(ctx, x, y, 8, color)

    // Label
    ctx.fillStyle = '#ffffff'
    ctx.fillText(el.toString(), x, y)
  })

  // Draw connections for addition (lightly)
  ctx.strokeStyle = withAlpha('#00ff88', 0.15)
  ctx.lineWidth = 1
  for (let i = 0; i < n; i++) {
    const a1 = (2 * Math.PI * i) / n - Math.PI / 2
    const a2 = (2 * Math.PI * ((i + 1) % n)) / n - Math.PI / 2
    const x1 = cx + radius * Math.cos(a1)
    const y1 = cy + radius * Math.sin(a1)
    const x2 = cx + radius * Math.cos(a2)
    const y2 = cy + radius * Math.sin(a2)
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }

  // Update info
  const statsEl = document.getElementById('ring-stats')
  if (statsEl) {
    statsEl.innerHTML = `
      <strong>ℤ/${n}ℤ:</strong>
      ${n} elements,
      ${units.length} units,
      ${zeroDivisors.length} zero divisors
    `
  }

  // Find and display ideals
  const ideals = findIdeals(n)
  const idealEl = document.getElementById('ideal-list')
  if (idealEl) {
    const idealStrs = ideals.map(I => {
      if (I.length === 1) return '{0}'
      if (I.length === n) return `ℤ/${n}ℤ`
      return `{${I.join(', ')}}`
    })
    idealEl.innerHTML = `<strong>Ideals:</strong> ${idealStrs.join(', ')}`
  }
}

function gcd(a, b) {
  while (b !== 0) {
    const t = b
    b = a % b
    a = t
  }
  return a
}

function findIdeals(n) {
  const divisors = []
  for (let d = 1; d <= n; d++) {
    if (n % d === 0) divisors.push(d)
  }

  return divisors.map(d => {
    const ideal = []
    for (let k = 0; k < n; k++) {
      if ((k * d) % n === 0 || k % (n / d) === 0) {
        ideal.push((k * d) % n)
      }
    }
    return [...new Set(ideal)].sort((a, b) => a - b)
  })
}

// ============================================================================
// EXERCISE HELPERS
// ============================================================================

window.checkAnswer = function(exerciseId, correctAnswer) {
  const selected = document.querySelector(`input[name="${exerciseId}"]:checked`)
  const feedback = document.getElementById(`feedback-${exerciseId}`)

  if (!selected) {
    feedback.innerHTML = '<span style="color: #ffaa00;">Please select an answer.</span>'
    return
  }

  if (selected.value === correctAnswer) {
    feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct!</span>'
    feedback.innerHTML += getExplanation(exerciseId, correctAnswer)
  } else {
    feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect. Try again.</span>'
  }
}

function getExplanation(exerciseId, answer) {
  const explanations = {
    'd09-q1': ' ℤ is a ring (commutative, with identity), but not every nonzero element has a multiplicative inverse (e.g., 2 has no inverse in ℤ). The others are all fields.',
    'd09-q2': ' The units are exactly those elements coprime to 12: gcd(1,12)=1, gcd(5,12)=1, gcd(7,12)=1, gcd(11,12)=1.',
    'd09-q5': ' The ideals of ℤ/6ℤ correspond to divisors of 6: {0} (divisor 6), {0,3} (divisor 2), {0,2,4} (divisor 3), and ℤ/6ℤ (divisor 1).'
  }
  return explanations[exerciseId] || ''
}

// Drag-and-drop for exercise 3
function initDragDrop(exerciseId) {
  const dragItems = document.querySelectorAll(`#feedback-${exerciseId}`)
  // Simplified: actual implementation would set up drag/drop event listeners
  // For now, we'll use a simple placeholder
}

window.checkDragDrop = function(exerciseId) {
  const feedback = document.getElementById(`feedback-${exerciseId}`)
  feedback.innerHTML = '<span style="color: #ffaa00;">Drag-and-drop checking not fully implemented in this version. Verify your matches against the definitions above.</span>'
}

// Proof steps for exercise 4
function initProofSteps(exerciseId) {
  const steps = document.querySelectorAll(`#steps-${exerciseId} .proof-step`)
  steps.forEach(step => {
    step.addEventListener('dragstart', handleDragStart)
    step.addEventListener('dragover', handleDragOver)
    step.addEventListener('drop', handleDrop)
    step.addEventListener('dragend', handleDragEnd)
  })
}

let draggedElement = null

function handleDragStart(e) {
  draggedElement = this
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/html', this.innerHTML)
  this.style.opacity = '0.4'
}

function handleDragOver(e) {
  if (e.preventDefault) e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  return false
}

function handleDrop(e) {
  if (e.stopPropagation) e.stopPropagation()
  if (draggedElement !== this) {
    const parent = this.parentNode
    const allSteps = Array.from(parent.children)
    const draggedIndex = allSteps.indexOf(draggedElement)
    const targetIndex = allSteps.indexOf(this)

    if (draggedIndex < targetIndex) {
      parent.insertBefore(draggedElement, this.nextSibling)
    } else {
      parent.insertBefore(draggedElement, this)
    }
  }
  return false
}

function handleDragEnd(e) {
  this.style.opacity = '1'
}

window.checkProofSteps = function(exerciseId) {
  const steps = document.querySelectorAll(`#steps-${exerciseId} .proof-step`)
  const order = Array.from(steps).map(s => parseInt(s.dataset.order))
  const correct = order.every((val, idx) => val === idx + 1)

  const feedback = document.getElementById(`feedback-${exerciseId}`)
  if (correct) {
    feedback.innerHTML = '<span style="color: #00ff88;">✓ Correct order! This is a valid proof that ℤ/pℤ is a field.</span>'
  } else {
    feedback.innerHTML = '<span style="color: #ff4444;">✗ Incorrect order. Think about the logical flow of the proof.</span>'
  }
}

export default chapter
