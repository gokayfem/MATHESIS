import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd17',
  title: 'The Surface',
  subtitle: 'Fundamental Group & Surfaces',
  theme: { accent: '#ffaa00', bg: '#050510' },
  heroImage: '../images-deep/d17.png',

  sections: [
    {
      id: 'd17-intro',
      title: 'Introduction',
      content: `
        <p>Topology captures the deep structure of space—the properties that persist through continuous deformation. While geometry measures distances and angles, topology asks: <em>Can one shape be continuously deformed into another?</em></p>

        <p>The <strong>fundamental group</strong> is our first algebraic invariant that distinguishes topological spaces. It encodes the "hole structure" of a space by studying loops and their continuous deformations.</p>

        <div class="bridge-box">
          <strong>Bridge:</strong> Just as groups capture symmetry (Chapter D13), the fundamental group captures the topology of loops. A circle has one "essential" loop direction, a torus has two independent loops, and a sphere has none—all loops contract to a point.
        </div>
      `
    },

    {
      id: 'd17-homotopy',
      title: '1. Homotopy',
      content: `
        <h3>Continuous Deformation</h3>

        <div class="definition-block">
          <strong>Definition (Homotopy):</strong> Two continuous maps \\(f, g: X \\to Y\\) are <em>homotopic</em> (written \\(f \\simeq g\\)) if there exists a continuous map
          \\[H: X \\times [0,1] \\to Y\\]
          such that \\(H(x, 0) = f(x)\\) and \\(H(x, 1) = g(x)\\) for all \\(x \\in X\\). The map \\(H\\) is called a <em>homotopy</em> from \\(f\\) to \\(g\\).
        </div>

        <p>Think of \\(t \\in [0,1]\\) as time: \\(H(x, t)\\) continuously deforms \\(f\\) into \\(g\\).</p>

        <div class="definition-block">
          <strong>Definition (Path Homotopy):</strong> Two paths \\(\\alpha, \\beta: [0,1] \\to X\\) with the same endpoints (\\(\\alpha(0) = \\beta(0)\\), \\(\\alpha(1) = \\beta(1)\\)) are <em>path-homotopic</em> if there exists a homotopy \\(H\\) such that \\(H(0, t) = \\alpha(0)\\) and \\(H(1, t) = \\alpha(1)\\) for all \\(t\\).
        </div>

        <p>Path homotopy keeps endpoints fixed throughout the deformation.</p>

        <div class="theorem-block">
          <strong>Theorem:</strong> Homotopy is an equivalence relation on the set of continuous maps (or paths with fixed endpoints).
        </div>

        <div class="proof-block">
          <strong>Proof:</strong>
          <ul>
            <li><em>Reflexive:</em> \\(H(x, t) = f(x)\\) shows \\(f \\simeq f\\).</li>
            <li><em>Symmetric:</em> If \\(H: f \\simeq g\\), then \\(H'(x, t) = H(x, 1-t)\\) shows \\(g \\simeq f\\).</li>
            <li><em>Transitive:</em> If \\(H: f \\simeq g\\) and \\(K: g \\simeq h\\), define
            \\[L(x, t) = \\begin{cases} H(x, 2t) & t \\in [0, 1/2] \\\\ K(x, 2t-1) & t \\in [1/2, 1] \\end{cases}\\]
            By the pasting lemma, \\(L\\) is continuous, so \\(f \\simeq h\\). ∎</li>
          </ul>
        </div>

        <h3>Homotopy Equivalence</h3>

        <div class="definition-block">
          <strong>Definition:</strong> Spaces \\(X\\) and \\(Y\\) are <em>homotopy equivalent</em> (\\(X \\simeq Y\\)) if there exist continuous maps \\(f: X \\to Y\\) and \\(g: Y \\to X\\) such that \\(g \\circ f \\simeq \\text{id}_X\\) and \\(f \\circ g \\simeq \\text{id}_Y\\).
        </div>

        <p><strong>Example:</strong> A solid torus is homotopy equivalent to a circle \\(S^1\\). Any loop in the torus can be contracted into the central circle, and vice versa.</p>
      `
    },

    {
      id: 'd17-fundamental-group',
      title: '2. The Fundamental Group',
      content: `
        <h3>Loops and Basepoints</h3>

        <div class="definition-block">
          <strong>Definition (Loop):</strong> A <em>loop</em> at basepoint \\(x_0 \\in X\\) is a continuous map \\(\\gamma: [0,1] \\to X\\) with \\(\\gamma(0) = \\gamma(1) = x_0\\).
        </div>

        <p>We study loops up to homotopy (keeping the basepoint fixed). The set of homotopy classes of loops forms a group.</p>

        <div class="definition-block">
          <strong>Definition (Fundamental Group):</strong> The <em>fundamental group</em> \\(\\pi_1(X, x_0)\\) is the set of homotopy classes of loops at \\(x_0\\), with group operation given by <em>concatenation</em>:
          \\[[\\alpha] \\cdot [\\beta] = [\\alpha \\ast \\beta]\\]
          where \\((\\alpha \\ast \\beta)(t) = \\begin{cases} \\alpha(2t) & t \\in [0, 1/2] \\\\ \\beta(2t - 1) & t \\in [1/2, 1] \\end{cases}\\)
        </div>

        <p>The concatenation \\(\\alpha \\ast \\beta\\) traverses \\(\\alpha\\) first (at double speed), then \\(\\beta\\).</p>

        <div class="theorem-block">
          <strong>Theorem:</strong> \\(\\pi_1(X, x_0)\\) is a group with:
          <ul>
            <li><strong>Identity:</strong> The constant loop \\(e(t) = x_0\\)</li>
            <li><strong>Inverse:</strong> \\([\\alpha]^{-1} = [\\bar{\\alpha}]\\) where \\(\\bar{\\alpha}(t) = \\alpha(1-t)\\) (reverse path)</li>
            <li><strong>Associativity:</strong> \\([\\alpha] \\cdot ([\\beta] \\cdot [\\gamma]) = ([\\alpha] \\cdot [\\beta]) \\cdot [\\gamma]\\)</li>
          </ul>
        </div>

        <div class="proof-block">
          <strong>Proof sketch:</strong>
          <ul>
            <li>\\(\\alpha \\ast e \\simeq \\alpha\\) via homotopy that gradually "speeds up" \\(\\alpha\\) to fill the full interval.</li>
            <li>\\(\\alpha \\ast \\bar{\\alpha} \\simeq e\\) via homotopy that progressively cancels the forward and backward traversals.</li>
            <li>Associativity follows from reparametrization. ∎</li>
          </ul>
        </div>

        <h3>Path-Connected Spaces</h3>

        <div class="theorem-block">
          <strong>Theorem:</strong> If \\(X\\) is path-connected, then \\(\\pi_1(X, x_0) \\cong \\pi_1(X, x_1)\\) for any \\(x_0, x_1 \\in X\\). Thus we write \\(\\pi_1(X)\\).
        </div>

        <div class="definition-block">
          <strong>Definition (Simply Connected):</strong> A path-connected space \\(X\\) is <em>simply connected</em> if \\(\\pi_1(X) = \\{e\\}\\) (the trivial group). Equivalently, every loop is contractible to a point.
        </div>

        <p><strong>Examples:</strong></p>
        <ul>
          <li>\\(\\mathbb{R}^n\\) is simply connected: any loop can be continuously shrunk to a point.</li>
          <li>\\(S^2\\) (sphere) is simply connected: loops can be contracted using the surrounding space.</li>
          <li>\\(S^1\\) (circle) is <em>not</em> simply connected: the loop that winds once around cannot be contracted.</li>
        </ul>
      `
    },

    {
      id: 'd17-winding',
      title: '3. Winding Numbers and π₁(S¹)',
      content: `
        <h3>The Circle's Fundamental Group</h3>

        <div class="theorem-block">
          <strong>Theorem:</strong> \\(\\pi_1(S^1) \\cong \\mathbb{Z}\\).
        </div>

        <p>Each loop around \\(S^1\\) is characterized by its <em>winding number</em>—how many times (and in which direction) it winds around the circle.</p>

        <div class="proof-block">
          <strong>Proof sketch:</strong>
          <ol>
            <li><strong>Covering map:</strong> The map \\(p: \\mathbb{R} \\to S^1\\) given by \\(p(t) = e^{2\\pi i t}\\) is a <em>covering space</em>. The real line "wraps" infinitely around the circle.</li>

            <li><strong>Lifting:</strong> Any loop \\(\\gamma: [0,1] \\to S^1\\) at basepoint \\(1 \\in S^1\\) lifts to a path \\(\\tilde{\\gamma}: [0,1] \\to \\mathbb{R}\\) starting at \\(0\\) such that \\(p \\circ \\tilde{\\gamma} = \\gamma\\).</li>

            <li><strong>Winding number:</strong> Since \\(\\gamma(1) = 1\\), we have \\(\\tilde{\\gamma}(1) \\in \\mathbb{Z}\\). This integer \\(n = \\tilde{\\gamma}(1)\\) is the winding number.</li>

            <li><strong>Homotopy invariance:</strong> Homotopic loops lift to paths with the same endpoint, so the winding number depends only on the homotopy class.</li>

            <li><strong>Group isomorphism:</strong> The map \\([\\gamma] \\mapsto n\\) is a group isomorphism \\(\\pi_1(S^1) \\to \\mathbb{Z}\\). Concatenation of loops corresponds to addition of winding numbers. ∎</li>
          </ol>
        </div>

        <h3>Applications</h3>

        <div class="theorem-block">
          <strong>Brouwer Fixed Point Theorem (n=2):</strong> Every continuous map \\(f: D^2 \\to D^2\\) from the disk to itself has a fixed point.
        </div>

        <div class="proof-block">
          <strong>Proof:</strong> Suppose \\(f\\) has no fixed point. For each \\(x \\in D^2\\), the ray from \\(f(x)\\) through \\(x\\) intersects \\(\\partial D^2 = S^1\\) at a unique point \\(r(x)\\). This defines a retraction \\(r: D^2 \\to S^1\\) with \\(r|_{S^1} = \\text{id}\\).

          <p>But then \\(\\pi_1(S^1) \\xrightarrow{i_*} \\pi_1(D^2) \\xrightarrow{r_*} \\pi_1(S^1)\\) where \\(r_* \\circ i_* = \\text{id}\\). Since \\(\\pi_1(D^2) = \\{e\\}\\), this implies \\(\\mathbb{Z} \\cong \\{e\\}\\), a contradiction. ∎</p>
        </div>
      `
    },

    {
      id: 'd17-covering',
      title: '4. Covering Spaces',
      content: `
        <h3>Definition and Examples</h3>

        <div class="definition-block">
          <strong>Definition (Covering Space):</strong> A continuous map \\(p: \\tilde{X} \\to X\\) is a <em>covering map</em> if for each \\(x \\in X\\), there exists an open neighborhood \\(U\\) such that \\(p^{-1}(U)\\) is a disjoint union of open sets, each mapped homeomorphically onto \\(U\\) by \\(p\\).
        </div>

        <p>\\(\\tilde{X}\\) is the <em>covering space</em>, \\(X\\) is the <em>base space</em>.</p>

        <p><strong>Examples:</strong></p>
        <ul>
          <li>\\(p: \\mathbb{R} \\to S^1\\), \\(p(t) = e^{2\\pi i t}\\): The real line covers the circle.</li>
          <li>\\(p: S^1 \\to S^1\\), \\(p(z) = z^n\\): \\(n\\)-fold covering of circle by itself.</li>
          <li>\\(p: \\mathbb{R}^2 \\to T^2\\): The plane covers the torus \\(T^2 = S^1 \\times S^1\\) via \\(p(x, y) = (e^{2\\pi i x}, e^{2\\pi i y})\\).</li>
        </ul>

        <h3>Path Lifting and Homotopy Lifting</h3>

        <div class="theorem-block">
          <strong>Path Lifting Lemma:</strong> Let \\(p: \\tilde{X} \\to X\\) be a covering map. For any path \\(\\gamma: [0,1] \\to X\\) and any \\(\\tilde{x}_0 \\in p^{-1}(\\gamma(0))\\), there exists a <em>unique</em> lift \\(\\tilde{\\gamma}: [0,1] \\to \\tilde{X}\\) such that:
          <ul>
            <li>\\(p \\circ \\tilde{\\gamma} = \\gamma\\)</li>
            <li>\\(\\tilde{\\gamma}(0) = \\tilde{x}_0\\)</li>
          </ul>
        </div>

        <div class="theorem-block">
          <strong>Homotopy Lifting Lemma:</strong> Homotopies of paths lift uniquely to homotopies in the covering space.
        </div>

        <h3>Deck Transformations</h3>

        <div class="definition-block">
          <strong>Definition:</strong> A <em>deck transformation</em> of a covering \\(p: \\tilde{X} \\to X\\) is a homeomorphism \\(\\phi: \\tilde{X} \\to \\tilde{X}\\) such that \\(p \\circ \\phi = p\\).
        </div>

        <p>The set of deck transformations forms a group under composition, denoted \\(\\text{Deck}(\\tilde{X} / X)\\).</p>

        <p><strong>Example:</strong> For \\(p: \\mathbb{R} \\to S^1\\), deck transformations are \\(\\phi_n(t) = t + n\\) for \\(n \\in \\mathbb{Z}\\). So \\(\\text{Deck}(\\mathbb{R} / S^1) \\cong \\mathbb{Z}\\).</p>

        <div class="theorem-block">
          <strong>Theorem:</strong> If \\(\\tilde{X}\\) is simply connected (a <em>universal cover</em>), then \\(\\pi_1(X) \\cong \\text{Deck}(\\tilde{X} / X)\\).
        </div>

        <p>This gives another proof that \\(\\pi_1(S^1) \\cong \\mathbb{Z}\\).</p>
      `
    },

    {
      id: 'd17-surfaces',
      title: '5. Classification of Surfaces',
      content: `
        <h3>What is a Surface?</h3>

        <div class="definition-block">
          <strong>Definition:</strong> A <em>surface</em> is a 2-dimensional topological manifold: each point has a neighborhood homeomorphic to \\(\\mathbb{R}^2\\).
        </div>

        <p>We focus on <em>closed</em> (compact, no boundary) <em>connected</em> surfaces.</p>

        <h3>Standard Surfaces</h3>

        <p><strong>1. Sphere \\(S^2\\):</strong> The simplest surface. Simply connected: \\(\\pi_1(S^2) = \\{e\\}\\).</p>

        <p><strong>2. Torus \\(T^2 = S^1 \\times S^1\\):</strong> A surface of <em>genus 1</em>. Has two independent loops (meridian and longitude). \\(\\pi_1(T^2) \\cong \\mathbb{Z} \\times \\mathbb{Z}\\).</p>

        <p><strong>3. Connected sum \\(T^2 \\# T^2\\):</strong> Two tori glued together. Genus 2. \\(\\pi_1 = \\langle a_1, b_1, a_2, b_2 \\mid [a_1, b_1][a_2, b_2] = e \\rangle\\).</p>

        <p><strong>4. Projective plane \\(\\mathbb{R}P^2\\):</strong> A <em>non-orientable</em> surface obtained by identifying opposite points on \\(S^2\\). \\(\\pi_1(\\mathbb{R}P^2) \\cong \\mathbb{Z}/2\\mathbb{Z}\\).</p>

        <p><strong>5. Klein bottle \\(K\\):</strong> Non-orientable, genus 1 non-orientable surface. \\(\\pi_1(K) = \\langle a, b \\mid aba^{-1}b = e \\rangle\\).</p>

        <h3>The Classification Theorem</h3>

        <div class="theorem-block">
          <strong>Classification of Closed Surfaces:</strong> Every closed connected surface is homeomorphic to exactly one of:
          <ul>
            <li><strong>Orientable:</strong> \\(S^2\\) or \\(T^2 \\# \\cdots \\# T^2\\) (\\(g\\) tori, genus \\(g \\geq 1\\))</li>
            <li><strong>Non-orientable:</strong> \\(\\mathbb{R}P^2 \\# \\cdots \\# \\mathbb{R}P^2\\) (\\(k\\) projective planes, \\(k \\geq 1\\))</li>
          </ul>
        </div>

        <p>The <em>genus</em> \\(g\\) counts the number of "handles" (for orientable) or "crosscaps" (for non-orientable).</p>

        <h3>Fundamental Groups of Surfaces</h3>

        <p><strong>Orientable genus \\(g\\):</strong></p>
        \\[\\pi_1 = \\langle a_1, b_1, \\ldots, a_g, b_g \\mid [a_1, b_1] \\cdots [a_g, b_g] = e \\rangle\\]

        <p><strong>Non-orientable genus \\(k\\):</strong></p>
        \\[\\pi_1 = \\langle a_1, \\ldots, a_k \\mid a_1^2 \\cdots a_k^2 = e \\rangle\\]

        <p>These presentations come from decomposing surfaces as polygons with edge identifications.</p>
      `
    },

    {
      id: 'd17-euler',
      title: '6. Euler Characteristic',
      content: `
        <h3>Definition</h3>

        <div class="definition-block">
          <strong>Definition:</strong> For a surface triangulated with \\(V\\) vertices, \\(E\\) edges, and \\(F\\) faces, the <em>Euler characteristic</em> is
          \\[\\chi = V - E + F\\]
        </div>

        <div class="theorem-block">
          <strong>Theorem:</strong> \\(\\chi\\) is a topological invariant—independent of the choice of triangulation.
        </div>

        <h3>Euler Characteristics of Standard Surfaces</h3>

        <table class="theorem-block" style="width: 100%; border-collapse: collapse; margin: 1em 0;">
          <tr style="background: rgba(255,170,0,0.1);">
            <th style="padding: 0.5em; border: 1px solid #ffaa00;">Surface</th>
            <th style="padding: 0.5em; border: 1px solid #ffaa00;">\\(\\chi\\)</th>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Sphere \\(S^2\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">2</td>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Torus \\(T^2\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">0</td>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Orientable genus \\(g\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">\\(2 - 2g\\)</td>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Projective plane \\(\\mathbb{R}P^2\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">1</td>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Klein bottle \\(K\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">0</td>
          </tr>
          <tr>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">Non-orientable genus \\(k\\)</td>
            <td style="padding: 0.5em; border: 1px solid #ffaa00;">\\(2 - k\\)</td>
          </tr>
        </table>

        <p><strong>Example (Torus):</strong> A standard square representation has 1 vertex (all corners identified), 2 edges (horizontal and vertical pairs identified), 1 face. \\(\\chi = 1 - 2 + 1 = 0\\).</p>

        <h3>Gauss-Bonnet Theorem</h3>

        <div class="theorem-block">
          <strong>Gauss-Bonnet Theorem:</strong> For a closed surface \\(S\\) with Riemannian metric, the total Gaussian curvature satisfies
          \\[\\int_S K \\, dA = 2\\pi \\chi(S)\\]
        </div>

        <p>This profound theorem links topology (\\(\\chi\\)) to differential geometry (curvature \\(K\\)). A sphere must have positive total curvature, a torus must have zero total curvature, and higher genus surfaces must have negative total curvature.</p>

        <h3>Applications</h3>

        <p><strong>Planar graphs:</strong> For a connected planar graph, Euler's formula \\(V - E + F = 2\\) is a special case (embedding in \\(S^2\\)).</p>

        <p><strong>Polyhedra:</strong> Every convex polyhedron satisfies \\(V - E + F = 2\\), since it's homeomorphic to \\(S^2\\).</p>
      `
    },

    {
      id: 'd17-van-kampen',
      title: '7. Van Kampen\'s Theorem',
      content: `
        <h3>Computing Fundamental Groups</h3>

        <p>Van Kampen's theorem allows us to compute \\(\\pi_1\\) of a space by decomposing it into simpler pieces.</p>

        <div class="theorem-block">
          <strong>Seifert–Van Kampen Theorem:</strong> Let \\(X = U \\cup V\\) where \\(U, V\\) are open and path-connected, and \\(U \\cap V\\) is path-connected and nonempty. Then for \\(x_0 \\in U \\cap V\\):
          \\[\\pi_1(X, x_0) \\cong \\pi_1(U, x_0) *_{\\pi_1(U \\cap V, x_0)} \\pi_1(V, x_0)\\]
          where \\(*_G\\) denotes the <em>free product with amalgamation</em> over \\(G\\).
        </div>

        <p>In the special case where \\(U \\cap V\\) is simply connected, this becomes the <em>free product</em>:
        \\[\\pi_1(X) \\cong \\pi_1(U) * \\pi_1(V)\\]</p>

        <h3>Examples</h3>

        <p><strong>Wedge sum \\(X \\vee Y\\):</strong> Two spaces joined at a point. Let \\(U, V\\) be neighborhoods of \\(X\\) and \\(Y\\), with \\(U \\cap V\\) contractible to the basepoint. Then:
        \\[\\pi_1(X \\vee Y) \\cong \\pi_1(X) * \\pi_1(Y)\\]</p>

        <p><strong>Figure eight:</strong> \\(S^1 \\vee S^1\\) has \\(\\pi_1(S^1 \\vee S^1) \\cong \\mathbb{Z} * \\mathbb{Z}\\), the free group on two generators.</p>

        <p><strong>Torus from circles:</strong> Decompose \\(T^2\\) as two solid tori \\(U, V\\) glued along their boundary \\(S^1 \\times S^1\\). Each solid torus has \\(\\pi_1 \\cong \\mathbb{Z}\\). The intersection \\(U \\cap V \\simeq S^1\\) also has \\(\\pi_1 \\cong \\mathbb{Z}\\). Van Kampen gives:
        \\[\\pi_1(T^2) \\cong \\mathbb{Z} *_{\\mathbb{Z}} \\mathbb{Z} \\cong \\mathbb{Z} \\times \\mathbb{Z}\\]</p>

        <h3>General Strategy</h3>

        <ol>
          <li>Decompose \\(X\\) into open sets \\(U, V\\) with known \\(\\pi_1\\).</li>
          <li>Ensure \\(U \\cap V\\) is path-connected with known \\(\\pi_1\\).</li>
          <li>Identify the homomorphisms \\(\\pi_1(U \\cap V) \\to \\pi_1(U)\\) and \\(\\pi_1(U \\cap V) \\to \\pi_1(V)\\).</li>
          <li>Apply Van Kampen to get \\(\\pi_1(X)\\) as an amalgamated product.</li>
        </ol>

        <div class="bridge-box">
          <strong>Bridge:</strong> Van Kampen's theorem is a powerful computational tool. Just as we decompose matrices (Chapter D06) or compute determinants via cofactors, we decompose spaces to compute their fundamental groups.
        </div>
      `
    },

    {
      id: 'd17-visualization',
      title: 'Interactive: Loop Explorer',
      content: `
        <p>Draw loops on the torus (represented as a square with identified edges). The system will detect if your loop is contractible or represents a non-trivial element of \\(\\pi_1(T^2) \\cong \\mathbb{Z} \\times \\mathbb{Z}\\).</p>

        <div id="d17-loop-canvas-container"></div>

        <div style="margin-top: 1em; padding: 1em; background: rgba(255,170,0,0.1); border-left: 3px solid #ffaa00;">
          <strong>Instructions:</strong>
          <ul>
            <li>Click points to draw a loop on the torus square</li>
            <li>The edges wrap: top ↔ bottom, left ↔ right</li>
            <li>System displays winding numbers \\((m, n)\\) for the two generators</li>
            <li>\\((0, 0)\\) means contractible; \\((1, 0)\\) winds around meridian; \\((0, 1)\\) around longitude</li>
            <li>Click "Clear" to reset, "Close Loop" to complete, "Test Homotopy" to classify</li>
          </ul>
        </div>
      `
    },

    {
      id: 'd17-exercises',
      title: 'Exercises',
      content: `
        <div class="exercise">
          <strong>Exercise D17.1:</strong> (Multiple Choice) What is \\(\\pi_1(S^2)\\)?
          <div class="exercise-input" id="d17-q1">
            <label><input type="radio" name="d17-q1" value="a"> (a) \\(\\mathbb{Z}\\)</label><br>
            <label><input type="radio" name="d17-q1" value="b"> (b) \\(\\mathbb{Z} \\times \\mathbb{Z}\\)</label><br>
            <label><input type="radio" name="d17-q1" value="c"> (c) \\(\\{e\\}\\) (trivial)</label><br>
            <label><input type="radio" name="d17-q1" value="d"> (d) \\(\\mathbb{Z}/2\\mathbb{Z}\\)</label>
          </div>
        </div>

        <div class="exercise">
          <strong>Exercise D17.2:</strong> (Multiple Choice) Consider two loops on the torus: \\(\\alpha\\) winds once around the meridian, \\(\\beta\\) winds once around the longitude. Are \\(\\alpha\\) and \\(\\beta\\) homotopic?
          <div class="exercise-input" id="d17-q2">
            <label><input type="radio" name="d17-q2" value="a"> (a) Yes, all loops on the torus are homotopic</label><br>
            <label><input type="radio" name="d17-q2" value="b"> (b) No, they represent different elements of \\(\\pi_1(T^2)\\)</label><br>
            <label><input type="radio" name="d17-q2" value="c"> (c) Yes, because \\(\\pi_1(T^2)\\) is abelian</label><br>
            <label><input type="radio" name="d17-q2" value="d"> (d) Cannot be determined without more information</label>
          </div>
        </div>

        <div class="exercise">
          <strong>Exercise D17.3:</strong> (Proof Step) Use Van Kampen's theorem to compute \\(\\pi_1(S^1 \\vee S^1)\\) (figure eight).
          <div class="exercise-input" id="d17-q3">
            <p><em>Arrange the steps in correct order:</em></p>
            <div class="drag-drop-container">
              <div class="drag-items">
                <div draggable="true" data-id="step1">Step A: Decompose as \\(U \\cup V\\) where \\(U, V\\) are neighborhoods of each circle</div>
                <div draggable="true" data-id="step2">Step B: Note \\(U \\cap V\\) is contractible to the basepoint</div>
                <div draggable="true" data-id="step3">Step C: Observe \\(\\pi_1(U) \\cong \\mathbb{Z}\\), \\(\\pi_1(V) \\cong \\mathbb{Z}\\)</div>
                <div draggable="true" data-id="step4">Step D: Apply Van Kampen: \\(\\pi_1(S^1 \\vee S^1) \\cong \\mathbb{Z} * \\mathbb{Z}\\)</div>
              </div>
              <div class="drop-zone" data-answer="step1,step2,step3,step4">
                <div class="drop-slot">1. <span class="dropped-content"></span></div>
                <div class="drop-slot">2. <span class="dropped-content"></span></div>
                <div class="drop-slot">3. <span class="dropped-content"></span></div>
                <div class="drop-slot">4. <span class="dropped-content"></span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="exercise">
          <strong>Exercise D17.4:</strong> (Drag-Drop) Match each surface to its Euler characteristic.
          <div class="exercise-input" id="d17-q4">
            <div class="drag-drop-container">
              <div class="drag-items">
                <div draggable="true" data-id="surf1">Sphere \\(S^2\\)</div>
                <div draggable="true" data-id="surf2">Torus \\(T^2\\)</div>
                <div draggable="true" data-id="surf3">Genus 2 surface</div>
                <div draggable="true" data-id="surf4">Projective plane \\(\\mathbb{R}P^2\\)</div>
                <div draggable="true" data-id="surf5">Klein bottle \\(K\\)</div>
              </div>
              <div class="drop-zone">
                <div class="drop-slot" data-answer="surf1">\\(\\chi = 2\\): <span class="dropped-content"></span></div>
                <div class="drop-slot" data-answer="surf4">\\(\\chi = 1\\): <span class="dropped-content"></span></div>
                <div class="drop-slot" data-answer="surf2,surf5">\\(\\chi = 0\\): <span class="dropped-content"></span></div>
                <div class="drop-slot" data-answer="surf3">\\(\\chi = -2\\): <span class="dropped-content"></span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="exercise">
          <strong>Exercise D17.5:</strong> (Multiple Choice) Which of the following is true about covering spaces?
          <div class="exercise-input" id="d17-q5">
            <label><input type="radio" name="d17-q5" value="a"> (a) Every space has a unique universal cover</label><br>
            <label><input type="radio" name="d17-q5" value="b"> (b) The covering map \\(\\mathbb{R} \\to S^1\\) has deck transformation group \\(\\mathbb{Z}\\)</label><br>
            <label><input type="radio" name="d17-q5" value="c"> (c) Covering spaces preserve the fundamental group exactly</label><br>
            <label><input type="radio" name="d17-q5" value="d"> (d) All covering maps are homeomorphisms</label>
          </div>
        </div>
      `
    },

    {
      id: 'd17-summary',
      title: 'Summary',
      content: `
        <h3>Key Concepts</h3>
        <ul>
          <li><strong>Homotopy:</strong> Continuous deformation preserving structure (endpoints for paths)</li>
          <li><strong>Fundamental Group \\(\\pi_1(X, x_0)\\):</strong> Homotopy classes of loops with concatenation</li>
          <li><strong>Simply Connected:</strong> \\(\\pi_1 = \\{e\\}\\), all loops contractible</li>
          <li><strong>\\(\\pi_1(S^1) \\cong \\mathbb{Z}\\):</strong> Winding numbers classify loops on the circle</li>
          <li><strong>Covering Spaces:</strong> Local homeomorphisms that "unroll" the base space</li>
          <li><strong>Surface Classification:</strong> Genus and orientability completely classify closed surfaces</li>
          <li><strong>Euler Characteristic \\(\\chi = V - E + F\\):</strong> Topological invariant linking to curvature</li>
          <li><strong>Van Kampen's Theorem:</strong> Compute \\(\\pi_1\\) via decomposition into simpler pieces</li>
        </ul>

        <div class="bridge-box">
          <strong>Bridge to Future Topics:</strong> The fundamental group is the first of many <em>homotopy groups</em> \\(\\pi_n(X)\\) (Chapter D18). Just as \\(\\pi_1\\) studies loops (1-dimensional), \\(\\pi_n\\) studies \\(n\\)-spheres mapped into \\(X\\). The Euler characteristic connects to homology theory (Chapter D19), where \\(\\chi = \\sum (-1)^i \\dim H_i(X)\\). And the Gauss-Bonnet theorem previews differential topology (Chapter D20), where curvature meets topology.
        </div>

        <h3>Philosophical Reflection</h3>

        <p>Topology captures the essence of shape without the distraction of measurement. A coffee cup and a donut are the same to a topologist—both have one hole, both are genus 1 surfaces. The fundamental group encodes this "hole structure" algebraically.</p>

        <p>This deep connection between algebra and geometry—between groups and spaces—is a recurring theme in mathematics. Just as Galois theory (Chapter D16) connects field extensions to groups, algebraic topology connects spaces to groups. The shape of space determines the structure of its symmetries, and vice versa.</p>

        <p>The classification of surfaces is a triumph of 19th-century topology. Every closed surface is completely determined by two simple invariants: genus and orientability. This "periodic table" of surfaces shows that the seemingly infinite variety of shapes collapses into a simple, enumerable list.</p>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }

    // Initialize loop explorer visualization
    const container = main.querySelector('#d17-loop-canvas-container')
    if (container && !container.querySelector('canvas')) {
      initLoopExplorer(container)
    }

    // Initialize drag-drop exercises
    initDragDrop(main)
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error(e) }
    }
    cleanupFns = []
  }
}

// ===== LOOP EXPLORER VISUALIZATION =====

function initLoopExplorer(container) {
  const { canvas, ctx } = createCanvas(container, { height: 420 })

  const size = 360
  const offsetX = (canvas.width - size) / 2
  const offsetY = 20

  let points = []
  let loopClosed = false
  let windingNumbers = { m: 0, n: 0 }
  let homotopyClass = '(0, 0) - Contractible'

  // Control buttons
  const controls = document.createElement('div')
  controls.style.cssText = 'margin-top: 1em; display: flex; gap: 0.5em;'
  controls.innerHTML = `
    <button id="d17-clear" style="padding: 0.5em 1em; background: #ffaa00; border: none; border-radius: 4px; cursor: pointer;">Clear</button>
    <button id="d17-close" style="padding: 0.5em 1em; background: #ffaa00; border: none; border-radius: 4px; cursor: pointer;">Close Loop</button>
    <button id="d17-test" style="padding: 0.5em 1em; background: #ffaa00; border: none; border-radius: 4px; cursor: pointer;">Test Homotopy</button>
    <span id="d17-result" style="align-self: center; margin-left: 1em; color: #ffaa00;"></span>
  `
  container.appendChild(controls)

  const clearBtn = controls.querySelector('#d17-clear')
  const closeBtn = controls.querySelector('#d17-close')
  const testBtn = controls.querySelector('#d17-test')
  const resultSpan = controls.querySelector('#d17-result')

  clearBtn.addEventListener('click', () => {
    points = []
    loopClosed = false
    windingNumbers = { m: 0, n: 0 }
    homotopyClass = '(0, 0) - Contractible'
    resultSpan.textContent = ''
  })

  closeBtn.addEventListener('click', () => {
    if (points.length > 2) {
      loopClosed = true
      computeWindingNumbers()
    }
  })

  testBtn.addEventListener('click', () => {
    if (loopClosed) {
      resultSpan.textContent = `Homotopy class: ${homotopyClass}`
    } else {
      resultSpan.textContent = 'Please close the loop first!'
    }
  })

  canvas.addEventListener('click', (e) => {
    if (loopClosed) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if click is inside the torus square
    if (x >= offsetX && x <= offsetX + size && y >= offsetY && y <= offsetY + size) {
      points.push({ x, y })
    }
  })

  function computeWindingNumbers() {
    // Compute winding around horizontal and vertical directions
    // This is a simplified heuristic based on net displacement with wrapping
    let netX = 0, netY = 0

    for (let i = 0; i < points.length; i++) {
      const p1 = points[i]
      const p2 = points[(i + 1) % points.length]

      let dx = p2.x - p1.x
      let dy = p2.y - p1.y

      // Handle wrapping: if displacement is too large, it wraps
      if (Math.abs(dx) > size / 2) {
        dx = dx > 0 ? dx - size : dx + size
      }
      if (Math.abs(dy) > size / 2) {
        dy = dy > 0 ? dy - size : dy + size
      }

      netX += dx
      netY += dy
    }

    // Convert to winding numbers (rough estimate)
    windingNumbers.m = Math.round(netX / size)
    windingNumbers.n = Math.round(netY / size)

    if (windingNumbers.m === 0 && windingNumbers.n === 0) {
      homotopyClass = '(0, 0) - Contractible'
    } else {
      homotopyClass = `(${windingNumbers.m}, ${windingNumbers.n}) - Non-trivial`
    }
  }

  function draw() {
    clearCanvas(ctx)

    // Draw torus square
    ctx.strokeStyle = '#ffaa00'
    ctx.lineWidth = 2
    ctx.strokeRect(offsetX, offsetY, size, size)

    // Draw grid
    ctx.strokeStyle = withAlpha('#ffaa00', 0.3)
    ctx.lineWidth = 1
    const gridSize = size / 4
    for (let i = 1; i < 4; i++) {
      ctx.beginPath()
      ctx.moveTo(offsetX + i * gridSize, offsetY)
      ctx.lineTo(offsetX + i * gridSize, offsetY + size)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(offsetX, offsetY + i * gridSize)
      ctx.lineTo(offsetX + size, offsetY + i * gridSize)
      ctx.stroke()
    }

    // Draw identification arrows
    ctx.fillStyle = '#ffaa00'
    ctx.font = '14px Arial'
    ctx.fillText('→', offsetX + size + 10, offsetY + size / 2)
    ctx.fillText('←', offsetX - 25, offsetY + size / 2)
    ctx.fillText('↓', offsetX + size / 2, offsetY - 10)
    ctx.fillText('↑', offsetX + size / 2, offsetY + size + 20)

    // Draw points and path
    if (points.length > 0) {
      ctx.strokeStyle = '#00ffff'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y)
      }
      if (loopClosed && points.length > 2) {
        ctx.lineTo(points[0].x, points[0].y)
      }
      ctx.stroke()

      // Draw points
      for (const p of points) {
        drawParticle(ctx, p.x, p.y, 4, '#00ffff')
      }

      // Highlight start/end
      drawGlow(ctx, points[0].x, points[0].y, 8, '#00ff00')
      if (loopClosed) {
        drawGlow(ctx, points[0].x, points[0].y, 12, '#00ff00')
      }
    }

    // Draw winding numbers
    ctx.fillStyle = '#ffaa00'
    ctx.font = '16px Arial'
    ctx.fillText(`Winding: (${windingNumbers.m}, ${windingNumbers.n})`, offsetX, offsetY + size + 40)
  }

  let animFrame
  function animate() {
    draw()
    animFrame = requestAnimationFrame(animate)
  }
  animate()

  canvas._cleanup = () => {
    cancelAnimationFrame(animFrame)
  }
  cleanupFns.push(canvas._cleanup)
}

// ===== DRAG-DROP INITIALIZATION =====

function initDragDrop(main) {
  const containers = main.querySelectorAll('.drag-drop-container')

  containers.forEach(container => {
    const dragItems = container.querySelectorAll('[draggable="true"]')
    const dropSlots = container.querySelectorAll('.drop-slot')

    let draggedElement = null

    dragItems.forEach(item => {
      item.addEventListener('dragstart', (e) => {
        draggedElement = item
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/html', item.innerHTML)
        item.style.opacity = '0.4'
      })

      item.addEventListener('dragend', (e) => {
        item.style.opacity = '1'
      })
    })

    dropSlots.forEach(slot => {
      slot.addEventListener('dragover', (e) => {
        if (e.preventDefault) e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
        slot.style.background = 'rgba(255, 170, 0, 0.2)'
        return false
      })

      slot.addEventListener('dragleave', (e) => {
        slot.style.background = ''
      })

      slot.addEventListener('drop', (e) => {
        if (e.stopPropagation) e.stopPropagation()
        e.preventDefault()

        slot.style.background = ''

        if (draggedElement) {
          const content = slot.querySelector('.dropped-content')
          if (content) {
            content.textContent = draggedElement.textContent
            content.dataset.id = draggedElement.dataset.id
          }
        }

        return false
      })
    })
  })
}

export default chapter
