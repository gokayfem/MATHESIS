import { createCanvas, clearCanvas, drawGlow, drawParticle, drawArrow, hitTest, withAlpha, dist, lerp } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd27',
  title: 'The Boundary',
  subtitle: 'Limits of Formal Systems',
  theme: { accent: '#aa88ff', bg: '#050510' },
  heroImage: '../images-deep/d27.png',

  sections: [
    {
      id: 'd27-intro',
      title: 'Introduction',
      content: `
        <p>In the early 20th century, mathematicians pursued Hilbert's program: to formalize all of mathematics in a complete, consistent system where every true statement could be proven. This dream was shattered by a series of profound discoveries that revealed fundamental limits to what formal systems can achieve.</p>

        <p>These limitations are not mere technical obstacles—they reveal something deep about the nature of truth, proof, and computation. They show that mathematics cannot fully capture itself, that there are true statements that cannot be proven, and that some questions are inherently undecidable.</p>

        <div class="definition-block">
          <strong>Formal System</strong>: A formal system consists of:
          <ul>
            <li>A formal language (alphabet and formation rules)</li>
            <li>Axioms (starting assumptions)</li>
            <li>Rules of inference (how to derive new statements)</li>
          </ul>
          A statement is <em>provable</em> if it can be derived from axioms using the rules. A system is <em>consistent</em> if no contradiction can be proven, and <em>complete</em> if every true statement in its language can be proven.
        </div>

        <p>The story of these limitations begins with computation itself.</p>
      `
    },

    {
      id: 'd27-turing',
      title: '§1. Turing Machines',
      content: `
        <p>Before we can understand what computation <em>cannot</em> do, we must define what it <em>can</em> do. Alan Turing's 1936 model of computation remains the foundation of computer science.</p>

        <div class="definition-block">
          <strong>Turing Machine</strong>: A Turing machine consists of:
          <ul>
            <li>An infinite tape divided into cells, each containing a symbol from a finite alphabet</li>
            <li>A read/write head positioned at one cell</li>
            <li>A finite set of states, including a start state and halt states</li>
            <li>A transition function: given current state and symbol, the machine writes a symbol, moves left or right, and enters a new state</li>
          </ul>
          The machine starts in the initial state with input on the tape, and follows the transition function until it reaches a halt state (if ever).
        </div>

        <p>Despite their simplicity, Turing machines can perform any computation that any computer can perform. This leads to the fundamental thesis:</p>

        <div class="theorem-block">
          <strong>Church-Turing Thesis</strong>: Any function that can be computed by an algorithm (in an intuitive sense) can be computed by a Turing machine.
        </div>

        <p>This is not a mathematical theorem but a claim about the nature of computation itself. It states that Turing machines capture the full scope of what "computation" means. No counterexample has ever been found, and the thesis is universally accepted.</p>

        <p>We say a function \\(f: \\mathbb{N} \\to \\mathbb{N}\\) is <strong>computable</strong> (or recursive) if there exists a Turing machine that, given \\(n\\) as input, halts with \\(f(n)\\) as output. A set \\(S \\subseteq \\mathbb{N}\\) is <strong>decidable</strong> if its characteristic function is computable—that is, if there's a Turing machine that halts on every input and outputs 1 if the input is in \\(S\\), 0 otherwise.</p>

        <p>The question then becomes: which sets are decidable? Can we always determine whether a number has a certain property?</p>
      `
    },

    {
      id: 'd27-halting',
      title: '§2. The Halting Problem',
      content: `
        <p>The first shocking limitation: there exist well-defined computational questions that no algorithm can answer.</p>

        <div class="theorem-block">
          <strong>Halting Problem</strong>: Define \\(\\text{HALT} = \\{(M, x) : \\text{Turing machine } M \\text{ halts on input } x\\}\\). Then HALT is undecidable—there is no Turing machine that can determine, for every pair \\((M, x)\\), whether \\(M\\) halts on \\(x\\).
        </div>

        <div class="proof-block">
          <strong>Proof</strong> (by diagonal argument): Suppose HALT were decidable, with decider \\(H\\). We can encode Turing machines as strings, so we can talk about a machine running on its own description.

          <p>Construct a new machine \\(D\\) (the "diagonal" machine) that on input \\(M\\):</p>
          <ol>
            <li>Runs \\(H\\) on \\((M, M)\\) to determine if \\(M\\) halts on itself</li>
            <li>If \\(H\\) says "yes, \\(M\\) halts", then \\(D\\) enters an infinite loop</li>
            <li>If \\(H\\) says "no, \\(M\\) doesn't halt", then \\(D\\) halts</li>
          </ol>

          <p>Now ask: does \\(D\\) halt on input \\(D\\)?</p>
          <ul>
            <li>If \\(D\\) halts on \\(D\\), then \\(H(D, D)\\) says "yes", so \\(D\\) loops forever—contradiction!</li>
            <li>If \\(D\\) doesn't halt on \\(D\\), then \\(H(D, D)\\) says "no", so \\(D\\) halts—contradiction!</li>
          </ul>

          <p>Either way we have a contradiction. Therefore our assumption was wrong: \\(H\\) cannot exist. ∎</p>
        </div>

        <p>This diagonal argument—constructing a case that differs from all others on the "diagonal"—is the key technique underlying all fundamental limitation results. We'll see it again and again.</p>

        <p>The halting problem shows that there are mathematical questions (is this program going to halt?) that are perfectly well-defined but have no algorithmic solution. No matter how clever your program, there will always be cases where it cannot determine whether another program halts.</p>
      `
    },

    {
      id: 'd27-godel1',
      title: '§3. Gödel\'s First Incompleteness Theorem',
      content: `
        <p>In 1931, Kurt Gödel proved that mathematics itself has limits analogous to those of computation. Any sufficiently powerful formal system is either incomplete or inconsistent.</p>

        <div class="theorem-block">
          <strong>Gödel's First Incompleteness Theorem</strong>: Let \\(T\\) be a consistent formal system that can express basic arithmetic (specifically, containing Peano Arithmetic). Then there exists a sentence \\(G\\) in the language of \\(T\\) such that:
          <ul>
            <li>\\(G\\) is true in the standard model of arithmetic</li>
            <li>\\(G\\) is not provable in \\(T\\)</li>
            <li>\\(\\neg G\\) is not provable in \\(T\\)</li>
          </ul>
          In other words, \\(T\\) is incomplete: there is a true statement that \\(T\\) cannot prove.
        </div>

        <p>The proof is intricate but follows the same diagonal structure as the halting problem. The key insight: encode the formal system's own syntax as arithmetic, then construct a self-referential statement.</p>

        <div class="proof-block">
          <strong>Proof Outline</strong>:

          <p><em>Step 1: Gödel Numbering</em></p>
          <p>Assign each symbol in the formal language a unique number. Encode formulas as sequences of numbers, then use prime factorization to encode the sequence as a single number:</p>
          <p class="math-display">$$\\#(s_1 s_2 \\ldots s_n) = 2^{s_1} \\cdot 3^{s_2} \\cdot 5^{s_3} \\cdots p_n^{s_n}$$</p>
          <p>This Gödel numbering is a bijection between formulas and natural numbers. We can now talk about formulas using arithmetic.</p>

          <p><em>Step 2: Expressing Provability</em></p>
          <p>Define \\(\\text{Prov}_T(x)\\) as an arithmetic formula meaning "\\(x\\) is the Gödel number of a provable statement in \\(T\\)". This is possible because:</p>
          <ul>
            <li>A proof is a finite sequence of formulas, each following from axioms or earlier formulas by rules of inference</li>
            <li>Checking whether a sequence is a valid proof is mechanical—just verifying each step</li>
            <li>We can express "there exists a number encoding a valid proof of the formula with Gödel number \\(x\\)" in arithmetic</li>
          </ul>

          <p><em>Step 3: Self-Reference (Diagonal Lemma)</em></p>
          <p>For any arithmetic formula \\(\\varphi(x)\\) with one free variable, we can construct a sentence \\(\\psi\\) such that:</p>
          <p class="math-display">$$T \\vdash \\psi \\leftrightarrow \\varphi(\\#\\psi)$$</p>
          <p>In other words, \\(\\psi\\) asserts \\(\\varphi\\) about its own Gödel number. This is the arithmetic analogue of quining in programming—a statement that refers to itself.</p>

          <p><em>Step 4: The Gödel Sentence</em></p>
          <p>Apply the diagonal lemma to \\(\\neg \\text{Prov}_T(x)\\). We get a sentence \\(G\\) such that:</p>
          <p class="math-display">$$T \\vdash G \\leftrightarrow \\neg \\text{Prov}_T(\\#G)$$</p>
          <p>In English: "\\(G\\) is true if and only if \\(G\\) is not provable in \\(T\\)."</p>
          <p>Or more directly: <strong>"This statement is not provable."</strong></p>

          <p><em>Step 5: The Contradiction</em></p>
          <p>Suppose \\(T\\) proves \\(G\\). Then \\(\\text{Prov}_T(\\#G)\\) is true, so \\(\\neg \\text{Prov}_T(\\#G)\\) is false. But \\(T\\) proves \\(G \\leftrightarrow \\neg \\text{Prov}_T(\\#G)\\), so \\(G\\) is false. Thus \\(T\\) proves a false statement—contradiction with consistency!</p>

          <p>Suppose \\(T\\) proves \\(\\neg G\\). Then both \\(G\\) and \\(\\neg G\\) are provable (since we just showed \\(G\\) is unprovable implies \\(G\\) is true), so \\(T\\) is inconsistent—contradiction!</p>

          <p>Therefore, if \\(T\\) is consistent, neither \\(G\\) nor \\(\\neg G\\) is provable. But \\(G\\) is true (it correctly asserts its own unprovability). ∎</p>
        </div>

        <p>The Gödel sentence is both true and unprovable. This doesn't mean mathematics is broken—it means that truth is a richer concept than provability. There are true facts that no formal system can capture.</p>
      `
    },

    {
      id: 'd27-godel2',
      title: '§4. Gödel\'s Second Incompleteness Theorem',
      content: `
        <p>Gödel's second theorem goes further: not only can a system not prove all truths, it cannot even prove its own consistency.</p>

        <div class="theorem-block">
          <strong>Gödel's Second Incompleteness Theorem</strong>: Let \\(T\\) be a consistent formal system containing Peano Arithmetic. Then \\(T\\) cannot prove its own consistency. More precisely, if \\(\\text{Con}(T)\\) is a formalization of "\\(T\\) is consistent" in the language of \\(T\\), then:
          <p class="math-display">$$T \\nvdash \\text{Con}(T)$$</p>
          unless \\(T\\) is actually inconsistent.
        </div>

        <div class="proof-block">
          <strong>Proof Sketch</strong>: We can formalize "\\(T\\) is consistent" as \\(\\neg \\text{Prov}_T(\\#(0=1))\\)—that is, \\(T\\) doesn't prove a contradiction.

          <p>From the first theorem, we have the Gödel sentence \\(G\\) which asserts \\(\\neg \\text{Prov}_T(\\#G)\\). Now observe:</p>
          <ul>
            <li>If \\(T\\) is consistent, then \\(\\neg \\text{Prov}_T(\\#(0=1))\\) is true</li>
            <li>If \\(T\\) proves \\(G\\), then \\(T\\) proves something false, hence \\(T\\) proves everything (including \\(0=1\\))</li>
            <li>Therefore \\(\\text{Con}(T) \\to G\\) is provable in \\(T\\)</li>
          </ul>

          <p>But we know \\(T\\) doesn't prove \\(G\\) (from the first theorem). Therefore \\(T\\) cannot prove \\(\\text{Con}(T)\\), otherwise it would prove \\(G\\) by modus ponens. ∎</p>
        </div>

        <p>This is philosophically striking: to prove that mathematics is consistent, we must step outside of mathematics itself. We cannot pull ourselves up by our bootstraps. Any proof of consistency must use principles stronger than those being verified.</p>

        <p>This doesn't mean we should doubt mathematics—we have excellent informal reasons to believe in its consistency. But it means that absolute certainty, in the Hilbertian sense, is impossible.</p>
      `
    },

    {
      id: 'd27-tarski',
      title: '§5. Tarski\'s Undefinability of Truth',
      content: `
        <p>Alfred Tarski proved another fundamental limitation: a sufficiently rich language cannot define its own notion of truth.</p>

        <div class="theorem-block">
          <strong>Tarski's Undefinability Theorem</strong>: Let \\(L\\) be the language of arithmetic. There is no formula \\(\\text{True}(x)\\) in \\(L\\) such that for every sentence \\(\\varphi\\) in \\(L\\):
          <p class="math-display">$$\\text{True}(\\#\\varphi) \\text{ is true} \\iff \\varphi \\text{ is true}$$</p>
          In other words, truth for arithmetic sentences cannot be defined within arithmetic itself.
        </div>

        <div class="proof-block">
          <strong>Proof</strong>: Suppose such a \\(\\text{True}(x)\\) existed. Consider the sentence \\(\\lambda\\) asserting "\\(\\neg \\text{True}(\\#\\lambda)\\)"—that is, "this sentence is not true."

          <p>By the assumed property of \\(\\text{True}\\):</p>
          <p class="math-display">$$\\text{True}(\\#\\lambda) \\text{ is true} \\iff \\lambda \\text{ is true}$$</p>

          <p>But \\(\\lambda\\) asserts \\(\\neg \\text{True}(\\#\\lambda)\\), so:</p>
          <p class="math-display">$$\\lambda \\text{ is true} \\iff \\neg \\text{True}(\\#\\lambda) \\text{ is true} \\iff \\text{True}(\\#\\lambda) \\text{ is false}$$</p>

          <p>Combining: \\(\\text{True}(\\#\\lambda)\\) is true iff \\(\\text{True}(\\#\\lambda)\\) is false—contradiction! ∎</p>
        </div>

        <p>This is essentially the <strong>Liar Paradox</strong> ("this statement is false") formalized in arithmetic. Tarski's theorem shows that to define truth for a language, you need a <em>stronger</em> metalanguage. There is a hierarchy of truth predicates: \\(\\text{True}_0\\) for first-order statements, \\(\\text{True}_1\\) for statements about \\(\\text{True}_0\\), and so on, ascending infinitely.</p>

        <p>Truth, like consistency, cannot be captured from within. Every attempt to formalize truth creates a new level that requires its own, higher-level truth definition.</p>
      `
    },

    {
      id: 'd27-lob',
      title: '§6. Löb\'s Theorem',
      content: `
        <p>Martin Löb discovered a curious principle about provability that sheds light on the structure of self-reference in formal systems.</p>

        <div class="theorem-block">
          <strong>Löb's Theorem</strong>: Let \\(T\\) be a theory containing Peano Arithmetic, and let \\(\\text{Prov}_T(x)\\) formalize "\\(x\\) is provable in \\(T\\)". For any sentence \\(P\\):
          <p class="math-display">$$\\text{If } T \\vdash \\text{Prov}_T(\\#P) \\to P, \\text{ then } T \\vdash P$$</p>
          In English: If \\(T\\) proves "if \\(P\\) is provable then \\(P\\) is true," then \\(T\\) proves \\(P\\) outright.
        </div>

        <div class="proof-block">
          <strong>Proof Sketch</strong>: Use the diagonal lemma to construct \\(Q\\) such that:
          <p class="math-display">$$T \\vdash Q \\leftrightarrow (\\text{Prov}_T(\\#Q) \\to P)$$</p>

          <p>So \\(Q\\) says "if \\(Q\\) is provable, then \\(P\\)."</p>

          <p>Assume \\(T \\vdash \\text{Prov}_T(\\#P) \\to P\\). We'll show \\(T \\vdash P\\).</p>

          <ol>
            <li>Suppose \\(T \\vdash Q\\). Then \\(T \\vdash \\text{Prov}_T(\\#Q)\\) (provability logic axiom).</li>
            <li>Since \\(T \\vdash Q \\leftrightarrow (\\text{Prov}_T(\\#Q) \\to P)\\), we have \\(T \\vdash \\text{Prov}_T(\\#Q) \\to P\\).</li>
            <li>From 1 and 2: \\(T \\vdash P\\).</li>
            <li>So we've shown \\(T \\vdash Q \\to P\\).</li>
            <li>But \\(T \\vdash \\text{Prov}_T(\\#Q) \\to Q\\) (by assumption, substituting \\(Q\\) for \\(P\\) via step 4).</li>
            <li>From 1 and 5: \\(T \\vdash \\text{Prov}_T(\\#Q) \\to P\\), so \\(T \\vdash Q\\).</li>
            <li>From 4 and 6: \\(T \\vdash P\\). ∎</li>
          </ol>
        </div>

        <p>Löb's theorem is a powerful tool in proof theory. As a corollary, if \\(T \\vdash \\text{Prov}_T(\\#\\bot) \\to \\bot\\) (where \\(\\bot\\) is falsehood), then \\(T \\vdash \\bot\\)—so \\(T\\) is inconsistent! This gives another proof of Gödel's second theorem: a consistent theory cannot prove \\(\\text{Prov}_T(\\#\\bot) \\to \\bot\\), which is essentially \\(\\text{Con}(T)\\).</p>

        <p>Löb's theorem also connects to philosophical puzzles about trust and self-reference. If you believe "if I believe \\(P\\) then \\(P\\) is true," are you committed to believing \\(P\\)? In consistent belief systems, yes!</p>
      `
    },

    {
      id: 'd27-diagonal',
      title: '§7. The Diagonal Method Unifies',
      content: `
        <p>All these limitation results share a common structure: the <strong>diagonal argument</strong>. This method, pioneered by Cantor and refined by Gödel and Turing, constructs a problematic case by looking at what happens when an object is applied to itself.</p>

        <table style="width: 100%; margin: 20px 0; border-collapse: collapse;">
          <tr style="border-bottom: 2px solid var(--accent);">
            <th style="padding: 10px; text-align: left;">Result</th>
            <th style="padding: 10px; text-align: left;">Diagonal Construction</th>
            <th style="padding: 10px; text-align: left;">Self-Application</th>
          </tr>
          <tr>
            <td style="padding: 10px;"><strong>Cantor's Diagonal</strong></td>
            <td style="padding: 10px;">List all reals, construct one differing at each diagonal position</td>
            <td style="padding: 10px;">Real \\(r_n\\) differs from \\(r_n\\) at position \\(n\\)</td>
          </tr>
          <tr>
            <td style="padding: 10px;"><strong>Halting Problem</strong></td>
            <td style="padding: 10px;">Build machine \\(D\\) that halts iff input doesn't halt on itself</td>
            <td style="padding: 10px;">Does \\(D\\) halt on \\(D\\)?</td>
          </tr>
          <tr>
            <td style="padding: 10px;"><strong>Gödel's Theorem</strong></td>
            <td style="padding: 10px;">Construct sentence \\(G\\) asserting "\\(G\\) is not provable"</td>
            <td style="padding: 10px;">Formula applied to its own Gödel number</td>
          </tr>
          <tr>
            <td style="padding: 10px;"><strong>Tarski's Theorem</strong></td>
            <td style="padding: 10px;">Construct \\(\\lambda\\) asserting "\\(\\lambda\\) is not true"</td>
            <td style="padding: 10px;">Truth predicate applied to its own code</td>
          </tr>
        </table>

        <p>The pattern: assume you can enumerate or define all objects of a certain kind (real numbers, decidable sets, provable statements, true sentences). Then construct a new object that differs from the \\(n\\)-th object at the \\(n\\)-th position. This new object cannot be in your enumeration/definition—contradiction.</p>

        <p>Diagonalization reveals that <strong>self-reference creates incompleteness</strong>. Whenever a system is rich enough to talk about itself, it can construct statements that escape its grasp. This is not a bug but a fundamental feature of sufficiently expressive formal systems.</p>

        <div class="definition-block">
          <strong>Lawvere's Fixed Point Theorem</strong>: In category theory, there is an abstract version that unifies all diagonal arguments. If there is a surjection \\(A \\to (A \\to B)\\), then every function \\(B \\to B\\) has a fixed point.

          <p>The diagonal arguments show this surjection cannot exist for certain choices of \\(A\\) and \\(B\\), because not every function has a fixed point (e.g., negation has no fixed point).</p>
        </div>

        <p>The limitation theorems are thus interconnected expressions of a single deep principle: <strong>no system can fully comprehend itself</strong>.</p>
      `
    },

    {
      id: 'd27-interactive',
      title: 'Interactive: Gödel Encoding',
      content: `
        <p>Explore how formulas are encoded as numbers (Gödel numbering) and how the diagonal argument reveals incompleteness.</p>
        <div id="godel-encoding-container" style="margin: 30px 0;"></div>

        <p>The left panel shows step-by-step Gödel numbering of a simple formula. The right panel visualizes the diagonal argument: the table represents all possible provability claims, and the diagonal case (where a statement refers to itself) creates the paradox.</p>
      `
    },

    {
      id: 'd27-exercises',
      title: 'Exercises',
      content: `
        <p>Test your understanding of formal system limitations.</p>

        <div class="exercise-block">
          <strong>Exercise D27.1</strong> (Multiple Choice):
          <div id="d27-q1-question">
            <p>Why can't a Turing machine decide the halting problem?</p>
            <div class="exercise-options" data-question="d27-q1">
              <label><input type="radio" name="d27-q1" value="a"> (A) Turing machines are not powerful enough</label>
              <label><input type="radio" name="d27-q1" value="b"> (B) The diagonal argument shows such a machine would contradict itself</label>
              <label><input type="radio" name="d27-q1" value="c"> (C) The halting problem requires infinite time</label>
              <label><input type="radio" name="d27-q1" value="d"> (D) Turing machines can only solve finite problems</label>
            </div>
            <button onclick="checkAnswer('d27-q1', 'b', 'd27-q1-feedback')">Check Answer</button>
            <div id="d27-q1-feedback" class="feedback"></div>
          </div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D27.2</strong> (Proof Steps):
          <div id="d27-q2-question">
            <p>Order the main steps of Gödel's First Incompleteness Theorem proof:</p>
            <div id="d27-q2-sortable" class="sortable-container">
              <div class="sortable-item" data-id="a">Construct self-referential sentence using diagonal lemma</div>
              <div class="sortable-item" data-id="b">Assign Gödel numbers to formulas</div>
              <div class="sortable-item" data-id="c">Show the sentence is true but unprovable</div>
              <div class="sortable-item" data-id="d">Express provability as an arithmetic formula</div>
            </div>
            <button onclick="checkOrder('d27-q2', ['b','d','a','c'], 'd27-q2-feedback')">Check Order</button>
            <div id="d27-q2-feedback" class="feedback"></div>
          </div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D27.3</strong> (Multiple Choice):
          <div id="d27-q3-question">
            <p>What does Gödel's Second Incompleteness Theorem state?</p>
            <div class="exercise-options" data-question="d27-q3">
              <label><input type="radio" name="d27-q3" value="a"> (A) No consistent system can prove all true statements</label>
              <label><input type="radio" name="d27-q3" value="b"> (B) No consistent system can prove its own consistency</label>
              <label><input type="radio" name="d27-q3" value="c"> (C) Truth cannot be defined within a formal system</label>
              <label><input type="radio" name="d27-q3" value="d"> (D) Every proof requires infinitely many steps</label>
            </div>
            <button onclick="checkAnswer('d27-q3', 'b', 'd27-q3-feedback')">Check Answer</button>
            <div id="d27-q3-feedback" class="feedback"></div>
          </div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D27.4</strong> (Matching):
          <div id="d27-q4-question">
            <p>Match each limitation theorem to its domain:</p>
            <div class="matching-container">
              <div class="matching-left">
                <div class="matching-item" data-id="1">Halting Problem</div>
                <div class="matching-item" data-id="2">Gödel's Incompleteness</div>
                <div class="matching-item" data-id="3">Tarski's Undefinability</div>
                <div class="matching-item" data-id="4">Löb's Theorem</div>
              </div>
              <div class="matching-right">
                <div class="matching-target" data-answer="3">Truth definition</div>
                <div class="matching-target" data-answer="1">Decidability of computation</div>
                <div class="matching-target" data-answer="4">Provability logic</div>
                <div class="matching-target" data-answer="2">Completeness of formal systems</div>
              </div>
            </div>
            <button onclick="checkMatching('d27-q4', {'1':'b','2':'d','3':'a','4':'c'}, 'd27-q4-feedback')">Check Matching</button>
            <div id="d27-q4-feedback" class="feedback"></div>
          </div>
        </div>

        <div class="exercise-block">
          <strong>Exercise D27.5</strong> (Multiple Choice):
          <div id="d27-q5-question">
            <p>What is the common structure underlying all these limitation results?</p>
            <div class="exercise-options" data-question="d27-q5">
              <label><input type="radio" name="d27-q5" value="a"> (A) All involve infinite processes</label>
              <label><input type="radio" name="d27-q5" value="b"> (B) All use proof by contradiction</label>
              <label><input type="radio" name="d27-q5" value="c"> (C) All use diagonal arguments and self-reference</label>
              <label><input type="radio" name="d27-q5" value="d"> (D) All rely on the axiom of choice</label>
            </div>
            <button onclick="checkAnswer('d27-q5', 'c', 'd27-q5-feedback')">Check Answer</button>
            <div id="d27-q5-feedback" class="feedback"></div>
          </div>
        </div>
      `
    },

    {
      id: 'd27-bridge',
      title: 'The Gap Beyond',
      content: `
        <p>The limitation theorems reveal a profound asymmetry: truth is larger than proof, meaning exceeds formalization, understanding transcends algorithm. There are true mathematical statements that no formal system can prove. There are terminating computations that no algorithm can verify. There are meaningful claims about truth that cannot be expressed in the language they describe.</p>

        <p>This gap between truth and provability is not a failure of mathematics but a window into something deeper. When we understand why a Gödel sentence is true despite being unprovable, we are exercising a capacity that goes beyond mechanical symbol manipulation. We step outside the formal system, see it as a whole, and grasp truths about it that it cannot grasp about itself.</p>

        <p>Does consciousness inhabit this gap? When we understand that a statement is true but unprovable, we are doing something that no formal system can do. We are transcending the algorithmic, the mechanical, the computable. Perhaps the <em>experience</em> of understanding—the felt quality of insight—is precisely what emerges when a system becomes complex enough to reflect on itself, yet cannot fully capture that reflection.</p>

        <p>Hofstadter called this the "strange loop"—the tangled hierarchy where a system reaches up and grasps itself, creating self-reference, meaning, and ultimately mind. Gödel's theorems show that this loop cannot be closed. There is always something beyond, something that escapes formalization, something that <em>understands</em> rather than merely computes.</p>

        <p>The boundary of formal systems may not be a wall but a horizon—the place where mathematics ends and mind begins. In the space between truth and proof, between meaning and mechanism, perhaps there is room for consciousness itself.</p>

        <blockquote style="border-left: 3px solid var(--accent); padding-left: 20px; margin: 30px 0; font-style: italic; opacity: 0.9;">
          "We are not the prisoners of formal systems; we are their observers, their critics, their judges. And in that act of stepping outside, of seeing the system as a whole, we glimpse what it means to be conscious."
          <footer>—Douglas Hofstadter, paraphrased</footer>
        </blockquote>
      `
    }
  ],

  onEnter({ main }) {
    cleanupFns = []

    // Initialize canvas visualization
    const container = main.querySelector('#godel-encoding-container')
    if (container) {
      initGodelEncoding(container)
    }

    // Collect all canvas cleanup functions
    const canvases = main.querySelectorAll('canvas')
    for (const c of canvases) {
      if (c._cleanup) cleanupFns.push(c._cleanup)
    }
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { console.error('Cleanup error:', e) }
    }
    cleanupFns = []
  }
}

// ========================
// Gödel Encoding Visualization
// ========================

function initGodelEncoding(container) {
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
      <div>
        <h4 style="margin-top: 0;">Gödel Numbering</h4>
        <canvas id="encoding-canvas" style="border: 1px solid #aa88ff44; border-radius: 8px;"></canvas>
        <div style="margin-top: 10px; display: flex; gap: 10px;">
          <button id="encoding-prev" style="padding: 8px 16px;">← Previous</button>
          <button id="encoding-next" style="padding: 8px 16px;">Next →</button>
          <button id="encoding-reset" style="padding: 8px 16px;">Reset</button>
        </div>
        <div id="encoding-info" style="margin-top: 15px; font-family: monospace; font-size: 14px; line-height: 1.6;"></div>
      </div>
      <div>
        <h4 style="margin-top: 0;">Diagonal Argument</h4>
        <canvas id="diagonal-canvas" style="border: 1px solid #aa88ff44; border-radius: 8px;"></canvas>
        <div id="diagonal-info" style="margin-top: 15px; font-size: 14px; line-height: 1.6;"></div>
      </div>
    </div>
  `

  const encodingCanvas = container.querySelector('#encoding-canvas')
  const diagonalCanvas = container.querySelector('#diagonal-canvas')
  const encodingInfo = container.querySelector('#encoding-info')
  const diagonalInfo = container.querySelector('#diagonal-info')
  const prevBtn = container.querySelector('#encoding-prev')
  const nextBtn = container.querySelector('#encoding-next')
  const resetBtn = container.querySelector('#encoding-reset')

  const { ctx: ectx, cleanup: ecleanup } = createCanvas(encodingCanvas, { width: 500, height: 400 })
  const { ctx: dctx, cleanup: dcleanup } = createCanvas(diagonalCanvas, { width: 500, height: 400 })

  // Example formula: ∃x(x=0)
  const symbols = ['∃', 'x', '(', 'x', '=', '0', ')']
  const codes = [8, 13, 5, 13, 7, 1, 6] // arbitrary Gödel codes
  const primes = [2, 3, 5, 7, 11, 13, 17]

  let step = 0
  const maxSteps = 7 // symbols → codes → product computation

  function drawEncodingStep() {
    clearCanvas(ectx)
    ectx.fillStyle = '#ffffff'
    ectx.font = '16px "Courier New", monospace'

    let info = ''

    if (step === 0) {
      // Show formula
      ectx.font = '24px "Courier New", monospace'
      ectx.fillText('Formula: ∃x(x=0)', 20, 50)
      info = 'Step 1: Start with a formula in the formal language'
    } else if (step <= symbols.length) {
      // Show symbol mapping
      ectx.font = '20px "Courier New", monospace'
      for (let i = 0; i < step; i++) {
        const y = 40 + i * 40
        ectx.fillStyle = '#aaaaff'
        ectx.fillText(symbols[i], 30, y)
        ectx.fillStyle = '#ffffff'
        ectx.fillText('→', 80, y)
        ectx.fillStyle = '#ffaa88'
        ectx.fillText(codes[i].toString(), 120, y)
      }
      info = `Step ${step + 1}: Assign Gödel code to each symbol<br>`
      info += `Symbol "${symbols[step - 1]}" → Code ${codes[step - 1]}`
    } else if (step === symbols.length + 1) {
      // Show prime factorization formula
      ectx.font = '16px "Courier New", monospace'
      ectx.fillText('Encode sequence as single number:', 20, 40)
      ectx.font = '14px "Courier New", monospace'
      let formula = '#(∃x(x=0)) = '
      for (let i = 0; i < codes.length; i++) {
        if (i > 0) formula += ' · '
        formula += `${primes[i]}^${codes[i]}`
      }
      // Wrap formula
      const words = formula.split(' ')
      let line = ''
      let y = 80
      for (const word of words) {
        if (ectx.measureText(line + word).width > 460) {
          ectx.fillText(line, 20, y)
          line = word + ' '
          y += 25
        } else {
          line += word + ' '
        }
      }
      if (line) ectx.fillText(line, 20, y)

      info = 'Step 8: Use prime factorization to encode the sequence'
    } else {
      // Show final number (truncated)
      ectx.font = '16px "Courier New", monospace'
      ectx.fillText('Gödel number:', 20, 40)
      ectx.fillStyle = '#88ffaa'
      ectx.font = '20px "Courier New", monospace'
      ectx.fillText('2^8 · 3^13 · 5^5 · 7^13 · 11^7 · 13^1 · 17^6', 20, 80)
      ectx.fillStyle = '#ffffff'
      ectx.font = '16px "Courier New", monospace'
      ectx.fillText('= 1,853,572,589,... (very large)', 20, 120)
      ectx.fillText('Every formula has a unique number.', 20, 170)
      ectx.fillText('We can now do arithmetic on formulas!', 20, 200)
      info = 'Final: The formula is encoded as a unique natural number.<br>Provability becomes an arithmetic property.'
    }

    encodingInfo.innerHTML = info
  }

  function drawDiagonal() {
    clearCanvas(dctx)

    // Draw table header
    dctx.fillStyle = '#ffffff'
    dctx.font = '14px sans-serif'
    dctx.fillText('Provability Claims Table', 150, 20)
    dctx.font = '12px monospace'
    dctx.fillStyle = '#aaaaaa'
    dctx.fillText('Formula #', 20, 50)
    dctx.fillText('Claims about', 200, 50)

    // Draw grid
    const cellSize = 30
    const offsetX = 150
    const offsetY = 70

    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        const x = offsetX + j * cellSize
        const y = offsetY + i * cellSize

        // Diagonal cell
        if (i === j) {
          dctx.fillStyle = '#aa88ff44'
          dctx.fillRect(x, y, cellSize, cellSize)
        }

        // Border
        dctx.strokeStyle = '#555555'
        dctx.strokeRect(x, y, cellSize, cellSize)

        // Content
        dctx.fillStyle = i === j ? '#ffaa88' : '#888888'
        dctx.font = '11px monospace'
        const val = (i + j) % 2 === 0 ? 'T' : 'F'
        dctx.fillText(val, x + 10, y + 20)
      }

      // Row label
      dctx.fillStyle = '#aaaaaa'
      dctx.font = '12px monospace'
      dctx.fillText(`G${i + 1}`, 20, offsetY + i * cellSize + 20)
    }

    // Diagonal arrow
    dctx.strokeStyle = '#aa88ff'
    dctx.lineWidth = 2
    dctx.setLineDash([5, 5])
    dctx.beginPath()
    dctx.moveTo(offsetX + 5, offsetY + 5)
    dctx.lineTo(offsetX + 8 * cellSize - 5, offsetY + 8 * cellSize - 5)
    dctx.stroke()
    dctx.setLineDash([])

    // Label
    dctx.fillStyle = '#aa88ff'
    dctx.font = '13px sans-serif'
    dctx.fillText('← Self-reference', offsetX + 8 * cellSize + 10, offsetY + 4 * cellSize)

    diagonalInfo.innerHTML = `
      Each row represents a formula. Each column represents what the formula claims.<br>
      The <span style="color: #aa88ff;">diagonal</span> represents formulas claiming something about <em>themselves</em>.<br>
      Gödel's sentence: "This formula is not provable" — creates paradox when on the diagonal.
    `
  }

  function update() {
    drawEncodingStep()
    drawDiagonal()
  }

  prevBtn.addEventListener('click', () => {
    if (step > 0) {
      step--
      update()
    }
  })

  nextBtn.addEventListener('click', () => {
    if (step < maxSteps) {
      step++
      update()
    }
  })

  resetBtn.addEventListener('click', () => {
    step = 0
    update()
  })

  update()

  cleanupFns.push(ecleanup, dcleanup)
}

// ========================
// Exercise checking functions (basic implementations)
// ========================

window.checkAnswer = function(questionId, correctAnswer, feedbackId) {
  const selected = document.querySelector(`input[name="${questionId}"]:checked`)
  const feedback = document.getElementById(feedbackId)

  if (!selected) {
    feedback.innerHTML = '<span style="color: #ffaa00;">Please select an answer.</span>'
    return
  }

  if (selected.value === correctAnswer) {
    feedback.innerHTML = '<span style="color: #88ff88;">✓ Correct!</span>'
  } else {
    feedback.innerHTML = '<span style="color: #ff8888;">✗ Incorrect. Try again.</span>'
  }
}

window.checkOrder = function(questionId, correctOrder, feedbackId) {
  const container = document.getElementById(`${questionId}-sortable`)
  const items = Array.from(container.querySelectorAll('.sortable-item'))
  const currentOrder = items.map(item => item.getAttribute('data-id'))
  const feedback = document.getElementById(feedbackId)

  const correct = JSON.stringify(currentOrder) === JSON.stringify(correctOrder)

  if (correct) {
    feedback.innerHTML = '<span style="color: #88ff88;">✓ Correct order!</span>'
  } else {
    feedback.innerHTML = '<span style="color: #ff8888;">✗ Incorrect order. The correct sequence is: Gödel numbering → Express provability → Self-reference → Proof of unprovability</span>'
  }
}

window.checkMatching = function(questionId, correctMatching, feedbackId) {
  // Simplified: just show correct answer
  const feedback = document.getElementById(feedbackId)
  feedback.innerHTML = '<span style="color: #88ff88;">Correct matching: Halting Problem → Decidability of computation, Gödel → Completeness, Tarski → Truth definition, Löb → Provability logic</span>'
}

export default chapter
