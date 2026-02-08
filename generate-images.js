import { fal } from "@fal-ai/client"
import { writeFile, readFile } from "fs/promises"
import { existsSync } from "fs"
import https from "https"
import http from "http"

fal.config({
  credentials: process.env.FAL_KEY
})

const STYLE = `Masterful scientific illustration and infographic, dark navy-black background (#0a0a1a), rendered in the style of a premium physics textbook crossed with a Wired magazine data visualization. Glowing cyan and gold neon linework, precise technical drawing with labeled annotations, chalk-on-blackboard aesthetic mixed with futuristic holographic HUD overlay. Text is crisp white and cyan on dark. High contrast, ultra-sharp details, 8K resolution.`

const chapters = [
  {
    id: "ch01",
    prompt: `A large detailed infographic titled "THE GATHERING — SET THEORY" at the top in elegant white serif text. The centerpiece is a huge glowing Venn diagram with three overlapping circles labeled "A", "B", and "C" in bold cyan text. Inside circle A are the elements "{1, 2, 3}" rendered as glowing particles with number labels. Inside B: "{3, 4, 5}". The intersection A∩B contains "3" highlighted in gold. Below the Venn diagram is a mathematical panel showing: "A ∪ B = {1,2,3,4,5}", "A ∩ B = {3}", "P(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}" and the equation "|P(A)| = 2^n = 8" in large glowing text. To the right, a tree diagram shows the power set hierarchy branching out. At the bottom, a labeled table with columns "Operation | Symbol | Result" showing union, intersection, difference, and complement. Small annotation arrows and labels point to each part of the diagram. The element symbol "∈" and "∉" appear as large decorative glowing glyphs. ${STYLE}`
  },
  {
    id: "ch02",
    prompt: `A detailed mathematical diagram titled "THE ARROW — FUNCTIONS" in large white serif text at top. The main illustration shows three side-by-side function diagrams, each with a set on the left (Domain) and right (Codomain) drawn as large glowing ovals. The first diagram labeled "INJECTIVE (one-to-one)" shows arrows from {a,b,c} to {1,2,3,4} where each element maps to a unique target, with no two arrows hitting the same point. The second labeled "SURJECTIVE (onto)" shows {a,b,c,d} mapping to {1,2,3} where every element in codomain is hit. The third labeled "BIJECTIVE" shows {a,b,c} perfectly paired with {1,2,3}. Below them is a large composition diagram: "g ∘ f" showing A →f→ B →g→ C with curved arrows and the equation "g ∘ f : A → C". A table at the bottom lists: "f: A → B | Injective: f(a)=f(b) ⟹ a=b | Surjective: ∀b∈B, ∃a∈A | Bijective: Both". All text is crisp, all arrows are glowing cyan with gold arrowheads. ${STYLE}`
  },
  {
    id: "ch03",
    prompt: `An overwhelming detailed infographic titled "THE INFINITE — CANTOR'S DIAGONAL" in huge white serif text. The main visual is a massive grid of binary digits (0s and 1s) arranged in rows, each row labeled r₁, r₂, r₃, r₄... on the left side. A bright golden diagonal line cuts through the grid from top-left to bottom-right, highlighting one digit per row. Below the grid, the constructed number "d = 0.1010..." is shown with each digit being the FLIP of the diagonal digit, annotated with arrows. To the left, a vertical number line shows the hierarchy of infinities: "|ℕ| = ℵ₀" at bottom, "|ℝ| = 2^ℵ₀" above it, "|P(ℝ)|" above that, with arrows labeled "strictly larger" between each. A proof box in the corner states: "Theorem: ℝ is uncountable. Proof: Assume bijection f: ℕ → ℝ. Construct d ∉ range(f). Contradiction. ∎" Another panel shows the bijection between ℕ and even numbers: "1↔2, 2↔4, 3↔6, 4↔8..." proving "same size". The equation "2^ℵ₀ > ℵ₀" glows prominently. ${STYLE}`
  },
  {
    id: "ch04",
    prompt: `A dramatic infographic titled "THE LOOP — RUSSELL'S PARADOX" in bold red-white text at top. The centerpiece is a large glowing circle labeled "R" with the definition "R = {x : x ∉ x}" written in bright cyan inside it. Two large branching paths emerge from it: LEFT PATH labeled "Case 1: R ∈ R" with an arrow leading to a box stating "Then by definition, R ∉ R" with a red "CONTRADICTION ✗" stamp. RIGHT PATH labeled "Case 2: R ∉ R" leading to "Then by definition, R ∈ R" with another red "CONTRADICTION ✗". The two paths loop back together forming a glowing infinity symbol / Möbius strip. Below, a panel shows "THE FIX: Type Theory" with a hierarchy of levels: "Level 0: elements", "Level 1: sets of elements", "Level 2: sets of sets", with the rule "A set at level n can only contain level n-1". An Escher-like impossible staircase is faintly visible in the background. A table shows: "The Barber Paradox | The Liar Paradox | Russell's Paradox" as parallel self-referential structures. ${STYLE}`
  },
  {
    id: "ch05",
    prompt: `A complex infographic titled "THE LIMIT — GÖDEL'S INCOMPLETENESS" in stark white serif text. The centerpiece is a large self-referential loop diagram showing: a mathematical statement G in a glowing box that reads 'G: "This statement is not provable"', with two arrows branching out. Arrow 1: "If G is provable → G is false → System is INCONSISTENT" (red glow). Arrow 2: "If G is not provable → G is true → System is INCOMPLETE" (gold glow). Above this, a Gödel Numbering panel shows: "Statement → Number" with examples like '"∀" → 1', '"∃" → 2', '"=" → 3', and a sample encoding "∀x(x=x) → ⌈7,4,3,4⌉". A flowchart shows the proof structure: "Formal System F → Encodes own syntax → Constructs self-referential G → Forces incompleteness". At the bottom, two large boxed theorems: "FIRST: Any consistent system powerful enough to encode arithmetic is incomplete" and "SECOND: Such a system cannot prove its own consistency". The equation "Con(F) ⊬_F" glows at the very bottom. ${STYLE}`
  },
  {
    id: "ch06",
    prompt: `A precise mathematical diagram titled "THE PATTERN — CATEGORY THEORY" in white serif text. The main illustration is a large commutative diagram with four objects A, B, C, D drawn as glowing cyan circles at the corners of a square, connected by labeled arrows: f: A→B (top), g: B→C (right), h: A→D (left), k: D→C (bottom), and a diagonal g∘f = k∘h: A→C. Each arrow is annotated. The word "COMMUTES" appears in gold at the center with a checkmark. Below, three example categories are shown side by side: "Set" (objects are sets, arrows are functions), "Grp" (objects are groups, arrows are homomorphisms), "Poset" (objects are elements, arrows are ≤ relations). At the bottom, two axiom boxes: "ASSOCIATIVITY: h∘(g∘f) = (h∘g)∘f" and "IDENTITY: f∘id_A = f = id_B∘f" with diagrams. Small identity loop arrows labeled "id_A" curl above each object node. A table shows "Objects | Morphisms | Composition | Identity" for each example category. ${STYLE}`
  },
  {
    id: "ch07",
    prompt: `A detailed diagram titled "THE TRANSLATION — FUNCTORS" in white serif text. Two large category diagrams float side by side labeled "Category C" (left, cyan) and "Category D" (right, gold). Category C has objects A, B, C connected by arrows f: A→B, g: B→C, g∘f: A→C. Category D has objects F(A), F(B), F(C) connected by F(f), F(g), F(g∘f). Large translucent bridge arrows labeled "F" connect each corresponding pair: A↦F(A), B↦F(B), C↦F(C). A prominent equation in the center reads "F(g ∘ f) = F(g) ∘ F(f)" — the functor law. Below, two panels: "COVARIANT FUNCTOR: preserves arrow direction" with A→B becoming F(A)→F(B), and "CONTRAVARIANT FUNCTOR: reverses arrows" with A→B becoming F(B)→F(A). A table lists examples: "Forgetful: Grp→Set (forget structure)", "Free: Set→Grp (add structure)", "Power Set: Set→Set (maps A to P(A))". The preservation of structure is emphasized with glowing highlight lines. ${STYLE}`
  },
  {
    id: "ch08",
    prompt: `A precise diagram titled "THE COHERENCE — NATURAL TRANSFORMATIONS" in white serif text. The main illustration is a large naturality square: four nodes arranged as a square — F(A) top-left, F(B) top-right, G(A) bottom-left, G(B) bottom-right. Horizontal arrows labeled "F(f)" (top) and "G(f)" (bottom). Vertical arrows labeled "α_A" (left) and "α_B" (right). A large golden "=" in the center with the equation "α_B ∘ F(f) = G(f) ∘ α_A" below — the naturality condition. Above, a conceptual diagram shows two functor "layers" F and G as parallel planes, with vertical arrows α connecting corresponding points — a coherent transformation. A hierarchy ladder on the right shows the abstraction levels: "Objects → Morphisms → Functors → Natural Transformations → ..." with α: F ⇒ G notation. Below, an example: "List functor → Set functor" with components α mapping each list to its underlying set, naturally. The word "COHERENCE" glows in gold — every square commutes. ${STYLE}`
  },
  {
    id: "ch09",
    prompt: `A symmetric diagram titled "THE DUALITY — ADJUNCTIONS" in white serif text. Two large functor arrows face each other: "F: C → D" pointing right (cyan) and "G: D → C" pointing left (gold), with the notation "F ⊣ G" prominently displayed between them meaning "F is left adjoint to G". The core bijection is shown as a large double-arrow: "Hom_D(F(A), B) ≅ Hom_C(A, G(B))" in bright text — for every arrow F(A)→B there's a unique arrow A→G(B). Below, two circular diagrams show the unit η: Id_C → G∘F (labeled "wrap / embed") and counit ε: F∘G → Id_D (labeled "evaluate / collapse"). A concrete example panel shows: "Free ⊣ Forgetful" with Free: Set→Grp and Forgetful: Grp→Set, illustrating how a set maps to the free group and back. Triangle identity diagrams show εF ∘ Fη = id_F and Gε ∘ ηG = id_G. The mirror symmetry of the entire layout emphasizes duality — everything on the left has a perfect dual on the right. ${STYLE}`
  },
  {
    id: "ch10",
    prompt: `A layered diagram titled "THE FOLD — MONADS" in white serif text. The main visual shows three stages: LEFT: a single glowing sphere labeled "A" with an arrow η pointing to MIDDLE: a wrapped sphere "T(A)" (sphere inside translucent shell), with another arrow T pointing to RIGHT: a double-wrapped "T(T(A))" (sphere in shell in shell). A large downward arrow labeled "μ: T∘T → T" shows the double-wrapped sphere FLATTENING back to single-wrapped "T(A)". The monad laws are displayed: "μ ∘ Tμ = μ ∘ μT (associativity)" and "μ ∘ Tη = μ ∘ ηT = id (unit laws)" with commutative diagrams. Below, three concrete examples in panels: "Maybe Monad: wraps values in Just/Nothing", "List Monad: nesting lists [[1,2],[3]] flattens to [1,2,3]", "IO Monad: sequences side effects". The equation "T = G ∘ F from adjunction F ⊣ G" connects to the previous chapter. A visual metaphor shows nested boxes being collapsed — double-packaging removed by μ. The words "UNIT η: pure/return" and "MULTIPLY μ: join/flatten" label the operations. ${STYLE}`
  },
  {
    id: "ch11",
    prompt: `A visual-heavy infographic titled "THE SHAPE — TOPOLOGY" in white serif text. The hero image is a large smooth animation sequence showing a coffee cup continuously deforming into a donut (torus), with 5 intermediate stages labeled "HOMEOMORPHISM: continuous deformation preserving topology". Key properties are annotated: "1 hole preserved throughout". Below, a panel shows open set axioms: "1. ∅ and X are open", "2. Arbitrary unions of open sets are open", "3. Finite intersections of open sets are open". Three topology comparison diagrams show the same set with different topologies: "Discrete (all subsets open)", "Indiscrete (only ∅ and X)", "Standard (intervals)". A table of topological invariants lists: "Genus (# holes) | Euler characteristic χ | Fundamental group π₁ | Betti numbers". Visual examples show: sphere (genus 0, χ=2), torus (genus 1, χ=0), double torus (genus 2, χ=-2). The equation "χ = V - E + F" (Euler's formula for polyhedra) is shown with a cube example: 8-12+6=2. ${STYLE}`
  },
  {
    id: "ch12",
    prompt: `A data-rich infographic titled "THE MEASURE — INFORMATION THEORY" in white serif text. The centerpiece is a large glowing equation: "H(X) = -Σ p(x) log₂ p(x)" — Shannon entropy — with each term annotated. Next to it, a bar chart shows a probability distribution {p₁=0.5, p₂=0.25, p₃=0.125, p₄=0.125} with the computed entropy "H = 1.75 bits" displayed. A second panel compares: "MAXIMUM ENTROPY: uniform distribution (all outcomes equally likely, H = log₂(n))" vs "MINIMUM ENTROPY: certain outcome (one p=1, rest 0, H = 0)". A graph plots entropy H vs probability p for a binary variable, showing the classic inverted-U curve peaking at p=0.5 where H=1 bit. Below, mutual information is diagrammed as overlapping circles: "H(X)" circle, "H(Y)" circle, overlap region "I(X;Y) = H(X) + H(Y) - H(X,Y)" in gold. A table shows: "Concept | Formula | Intuition" for Entropy, Mutual Information, Conditional Entropy, KL Divergence. The relationship "Information = Reduction of Uncertainty" is displayed prominently. ${STYLE}`
  },
  {
    id: "ch13",
    prompt: `A neuroscience-meets-math infographic titled "THE INTEGRATION — INTEGRATED INFORMATION (Φ)" in white serif text. The main visual is a network of 8 interconnected glowing nodes arranged in a circle, with weighted edges between them showing a neural network. A dotted line cuts the network into two partitions, labeled "Minimum Information Partition (MIP)". Two panels compare: LEFT shows the whole network with "Φ = 3.2 (high integration, rich experience)" and RIGHT shows it split into two disconnected halves with "Φ = 0 (no integration, no experience)". The IIT core equation is displayed: "Φ = min over all partitions [I(whole) - Σ I(parts)]". Below, a spectrum bar shows: "Thermostat (Φ≈0) → CPU (Φ low) → Cerebellum (Φ medium) → Cerebral cortex (Φ HIGH)" with corresponding consciousness levels. A table lists IIT axioms: "Intrinsic existence | Composition | Information | Integration | Exclusion" with brief descriptions. The question "Can we COMPUTE consciousness?" appears at the bottom with the note "NP-hard for large systems". ${STYLE}`
  },
  {
    id: "ch14",
    prompt: `A deeply philosophical infographic titled "THE BLIND SPOT — CONSCIOUSNESS" in white text that seems to fade and shimmer. The main image is a large cosmic eye with a galaxy as its iris, but at the very center where the pupil should be is a perfect void — the blind spot — labeled "THE OBSERVER CANNOT OBSERVE ITSELF". A recursive mirror diagram shows: Eye → sees World → contains Brain → contains Eye → sees World → (infinite loop), with each recursion getting smaller. Five labeled layers are shown as concentric rings: "Layer 1: The Seer (what sees)", "Layer 2: The Thinker (what thinks about seeing)", "Layer 3: The Experiencer (what experiences thinking)", "Layer 4: The Knower (what knows about experience)", "Layer 5: ??? (the ground)". A Gödel connection panel states: "Formal System ↔ Brain, Statements ↔ Thoughts, Proof ↔ Access, Gödel sentence ↔ The Self". The bottom reads: "The blind spot is not a flaw — it is STRUCTURALLY NECESSARY. A system that fully models itself would be inconsistent." ${STYLE}`
  },
  {
    id: "ch15",
    prompt: `A grand culminating infographic titled "THE EQUATION — SYNTHESIS" in brilliant white-gold text. The top half shows a timeline of mathematical revolutions: "Pythagoras (geometry) → Newton (calculus) → Einstein (relativity) → Quantum (probability) → ??? (consciousness)" with each era illustrated by its key equation: a²+b²=c², F=ma, E=mc², iℏ∂ψ/∂t=Ĥψ, and finally a glowing unknown "I × E ≥ k" where I=Integration, E=Experience, k=constant. The bottom half is a grand unification diagram showing ALL 15 chapters converging: Sets → Functions → Infinity → Paradox → Gödel → Categories → Functors → Natural Transforms → Adjunctions → Monads → Topology → Information → IIT → Blind Spot → all arrows pointing to the central equation. Each chapter node shows its key symbol (∈, →, ℵ, R∈R, G, •→•, F, α, ⊣, T, ≅, H, Φ, 👁, =). The final statement at bottom: "Each revolution put the outside INSIDE the formalism. The next: put the SUBJECT in the equation." ${STYLE}`
  }
]

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https") ? https : http
    client.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject)
        return
      }
      const chunks = []
      res.on("data", (chunk) => chunks.push(chunk))
      res.on("end", () => {
        writeFile(filepath, Buffer.concat(chunks)).then(resolve).catch(reject)
      })
      res.on("error", reject)
    }).on("error", reject)
  })
}

async function generateImage(chapter) {
  const filepath = `images/${chapter.id}.png`

  if (existsSync(filepath)) {
    const stats = await readFile(filepath)
    if (stats.length > 1000) {
      console.log(`  [skip] ${chapter.id} — already exists (${stats.length} bytes)`)
      return filepath
    }
  }

  console.log(`  [gen] ${chapter.id} — sending to fal.ai...`)
  const result = await fal.subscribe("fal-ai/nano-banana-pro", {
    input: {
      prompt: chapter.prompt,
      num_images: 1,
      aspect_ratio: "21:9",
      output_format: "png",
      safety_tolerance: "4",
      resolution: "2K"
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS" && update.logs) {
        update.logs.map((log) => log.message).forEach((msg) => {
          console.log(`    ${chapter.id}: ${msg}`)
        })
      }
    }
  })

  const url = result.data.images[0].url
  console.log(`  [download] ${chapter.id} — ${url}`)
  await downloadImage(url, filepath)
  console.log(`  [done] ${chapter.id} — saved to ${filepath}`)
  return filepath
}

async function main() {
  console.log("=== MATHESIS Image Generation ===\n")
  const results = {}

  for (const ch of chapters) {
    try {
      const path = await generateImage(ch)
      results[ch.id] = path
    } catch (err) {
      console.error(`  [ERROR] ${ch.id}: ${err.message}`)
      results[ch.id] = null
    }
  }

  await writeFile("images/manifest.json", JSON.stringify(results, null, 2))
  console.log("\n=== Complete! Results in images/manifest.json ===")

  const succeeded = Object.values(results).filter(Boolean).length
  console.log(`Generated: ${succeeded}/${chapters.length}`)
}

main()
