# MATHESIS

**The Mathematical Path to Consciousness**

A complete interactive mathematics course — from first principles to the formal structure of consciousness — built by [gokayfem](https://github.com/gokayfem) with **Claude 4.6 Opus** and illustrated by **fal.ai Nano Banana Pro**.

43 chapters. 100+ exercises. 43 AI-generated hero images. Zero frameworks. Pure mathematics.

---

## What Is This?

MATHESIS is an interactive web course that traces an intellectual arc from the most basic mathematical concept — the set — through category theory, topology, and information theory, arriving at a formal framework for consciousness. It ships as two complementary tracks:

- **MATHESIS** (`index.html`) — 15 narrative chapters with AI-generated artwork, interactive Canvas 2D visualizations, and embedded quizzes.
- **MATHESIS DEEP** (`deep.html`) — 28 rigorous chapters organized in five parts, adding formal definitions, theorems, proofs, and extended visualizations.

Together they treat mathematics not as abstraction but as a map of the mind.

---

## Built With

| Role | Who / What |
|------|------------|
| **Curriculum Design & Code** | [Claude 4.6 Opus](https://www.anthropic.com/) — wrote every chapter, exercise, visualization, and the entire SPA infrastructure |
| **Hero Images** | [fal.ai Nano Banana Pro](https://fal.ai/) — 43 cinematic 21:9 scientific illustrations (2K, dark theme) |
| **Direction & Curation** | [gokayfem](https://github.com/gokayfem) — concept, creative direction, quality control, and orchestration |

The entire codebase — 43 chapter modules, 6 JS engine files, 2 CSS systems, 2 image generation scripts — was authored through human–AI collaboration. No templates, no boilerplate, no copy-paste from textbooks.

---

## The Journey — MATHESIS (15 Chapters)

| # | Title | Subtitle | Core Idea |
|---|-------|----------|-----------|
| 01 | The Gathering | Sets | Membership, unions, power sets, and the von Neumann construction of number |
| 02 | The Arrow | Functions | Injections, surjections, bijections, composition, and structure-preserving maps |
| 03 | The Infinite | Cantor | Cardinality, the diagonal argument, uncountable reals, and the hierarchy of infinities |
| 04 | The Loop | Paradox | Russell's paradox, unrestricted comprehension, type theory, and ZFC as resolution |
| 05 | The Limit | Godel | Godel numbering, self-reference, the two incompleteness theorems, and the boundary of provability |
| 06 | The Pattern | Categories | Objects, morphisms, composition, identity laws, and the category as universal pattern |
| 07 | The Translation | Functors | Structure-preserving maps between categories, covariant and contravariant functors |
| 08 | The Coherence | Natural Transformations | Components, naturality squares, and coherence conditions between functors |
| 09 | The Duality | Adjunctions | Free-forgetful pairs, unit/counit, triangle identities, and the deepest symmetry in mathematics |
| 10 | The Fold | Monads | Monads from adjunctions, Kleisli composition, and computation as monadic structure |
| 11 | The Shape | Topology | Open sets, continuity, homeomorphism, connectedness, and topological invariants |
| 12 | The Measure | Information Theory | Shannon entropy, mutual information, channel capacity, and Landauer's principle |
| 13 | The Integration | Integrated Information | IIT, the Phi measure, minimum information partitions, and consciousness as integration |
| 14 | The Blind Spot | Consciousness | The inside problem, recursive observation traps, and structural unknowability |
| 15 | The Equation | Synthesis | The consciousness equation **I × E ≥ k** — integration times self-referential depth has a lower bound |

---

## The Journey — MATHESIS DEEP (28 Chapters)

MATHESIS DEEP extends the narrative with full mathematical rigor, organized into five parts.

### Part I — The Language of Proof

| # | Title | Subtitle |
|---|-------|----------|
| D01 | The Foundation | Logic |
| D02 | The Argument | Proofs |
| D03 | The Number | Number Theory |
| D04 | The Structure | Relations |
| D05 | The Axiom | ZFC |

### Part II — The Algebra of Structure

| # | Title | Subtitle |
|---|-------|----------|
| D06 | The Space | Vector Spaces |
| D07 | The Map | Linear Transformations |
| D08 | The Symmetry | Groups |
| D09 | The Arithmetic | Rings & Fields |
| D10 | The Inner | Inner Products |
| D11 | The Morphism | Categories (Rigorous) |
| D12 | The Monad | Monads (Rigorous) |

### Part III — The Continuum

| # | Title | Subtitle |
|---|-------|----------|
| D13 | The Limit | Sequences & Limits |
| D14 | The Continuous | Continuity & Differentiation |
| D15 | The Integral | Integration & Measure |
| D16 | The Metric | Metric Spaces |
| D17 | The Surface | Fundamental Group & Surfaces |
| D18 | The Complex | Complex Analysis |
| D19 | The Chance | Probability Theory |

### Part IV — Geometry and Analysis on Manifolds

| # | Title | Subtitle |
|---|-------|----------|
| D20 | The Manifold | Smooth Manifolds |
| D21 | The Infinite Dimension | Functional Analysis |
| D22 | The Curvature | Connections & Curvature |
| D23 | The Tensor | Tensors |
| D24 | The Spectrum | Operator Algebras |

### Part V — The Deep Synthesis

| # | Title | Subtitle |
|---|-------|----------|
| D25 | The Bit | Information (Rigorous) |
| D26 | The Phi | IIT (Rigorous) |
| D27 | The Boundary | Limits of Formal Systems |
| D28 | The Deep Equation | Synthesis |

---

## Features

### Interactive Visualizations
Every chapter includes a Canvas 2D visualization that responds to mouse interaction and animates key concepts:

- **Ch01** — Venn diagram with draggable sets showing union, intersection, difference
- **Ch02** — Animated arrows mapping domain to codomain, highlighting injection/surjection
- **Ch03** — Cantor's diagonal argument animated step by step
- **Ch04** — Self-referential loop visualization of Russell's set
- **Ch05** — Godel sentence construction as recursive encoding
- **Ch06** — Commutative diagram builder with composable morphisms
- **Ch07** — Functor as parallel transformation between two category diagrams
- **Ch08** — Naturality square with animated morphism paths
- **Ch09** — Adjunction diagram showing the free-forgetful bijection
- **Ch10** — Monad composition chain (unit, bind, join)
- **Ch11** — Topological deformation — coffee mug to donut homeomorphism
- **Ch12** — Entropy calculator with interactive probability distributions
- **Ch13** — Phi computation across network partitions
- **Ch14** — Recursive observer layers revealing the blind spot
- **Ch15** — Unified diagram connecting all fifteen chapters

MATHESIS DEEP chapters include additional extended visualizations (grids, coordinate planes, group operation tables, metric ball explorers, etc.) powered by a dedicated `canvas-utils-deep.js` helper library.

### 100+ Exercises Across Both Tracks
Five quizzes per chapter across multiple types:

- **Multiple Choice** — Four options with per-option feedback, hints, and success messages
- **Drag & Drop** — Match items to categories (e.g., map examples to functor types)
- **Proof Steps** — Walk through a formal argument one premise at a time, choosing the correct inference at each step
- **Ordering** — Arrange proof steps in the correct logical sequence
- **Fill-in-the-Blank** — Complete missing steps in a natural deduction proof

Progress is persisted in `localStorage`. Completed exercises show a green checkmark on revisit.

### Formal Mathematics (MATHESIS DEEP)
Deep chapters use dedicated styling for rigorous mathematical content:

- **Definition blocks** — Formal definitions with cyan accent borders
- **Theorem / Lemma / Corollary blocks** — Statements highlighted in green
- **Proof blocks** — Step-by-step proofs with QED markers
- **Example / Remark blocks** — Contextual examples and commentary

### 43 AI-Generated Hero Images
Every chapter across both tracks opens with a cinematic 21:9 hero image generated by **fal.ai Nano Banana Pro** — depicting each chapter's mathematical concept as a dark, atmospheric scientific illustration with glowing cyan and gold linework.

### Progress Tracking
A top progress bar fills as chapters are visited. Chapter completion state persists across sessions via `localStorage`. Each track (MATHESIS and MATHESIS DEEP) maintains independent progress.

### Landing Pages
- **MATHESIS** — An animated spiral of chapter nodes on a full-screen canvas. Completed chapters glow cyan with flowing particles along their connections.
- **MATHESIS DEEP** — A similar landing canvas with part-colored nodes (cyan, green, gold, magenta, white) and a link back to the main experience.

---

## Running Locally

MATHESIS uses ES modules with dynamic `import()`. Browsers block module imports over `file://`, so you need an HTTP server.

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .

# Then open
open http://localhost:8000           # MATHESIS (15 chapters)
open http://localhost:8000/deep.html # MATHESIS DEEP (28 chapters)
```

### Regenerating Hero Images (Optional)

The hero images are already included in `images/` and `images-deep/`. To regenerate them:

```bash
# Install dependencies
npm install

# Generate MATHESIS images (15)
export FAL_KEY="your-key-here"
node generate-images.js

# Generate MATHESIS DEEP images (28)
node generate-images-deep.js
```

---

## Architecture

```
Two Single-Page Applications sharing a common core
├── index.html  → MATHESIS      (15 chapters, hash routing #ch01 … #ch15)
├── deep.html   → MATHESIS DEEP (28 chapters, hash routing #d01 … #d28)
│
├── Shared infrastructure
│   ├── KaTeX (CDN) for LaTeX math rendering
│   ├── Canvas 2D for interactive visualizations
│   ├── localStorage for progress + exercise state
│   └── CSS custom properties for per-chapter theming
│
├── MATHESIS-specific
│   ├── js/app.js           — Router, chapter loading, progress, landing canvas
│   ├── css/style.css       — Full design system (880 lines)
│   └── js/canvas-utils.js  — Shared Canvas 2D drawing helpers
│
└── MATHESIS DEEP additions
    ├── js/app-deep.js           — Router, transitions, progress for 28 chapters in 5 parts
    ├── css/style-deep.css       — Definition/theorem/proof block styling (244 lines)
    └── js/canvas-utils-deep.js  — Extended canvas helpers (grids, coordinate planes, etc.)
```

---

## File Structure

```
.
├── index.html                         # Entry point — MATHESIS (15 chapters)
├── deep.html                          # Entry point — MATHESIS DEEP (28 chapters)
├── css/
│   ├── style.css                      # Full design system (880 lines)
│   └── style-deep.css                 # Extended styles for rigorous math blocks (244 lines)
├── js/
│   ├── app.js                         # Router, chapter loading, progress, landing canvas
│   ├── app-deep.js                    # Router, transitions, progress for MATHESIS DEEP
│   ├── exercises.js                   # Exercise renderer (MC, drag & drop, proof steps, ordering)
│   ├── math-render.js                 # KaTeX wrapper for $inline$ and $$display$$ math
│   ├── canvas-utils.js                # Shared Canvas 2D drawing helpers
│   └── canvas-utils-deep.js           # Extended canvas helpers (grids, coordinate planes, etc.)
├── chapters/                          # MATHESIS chapter modules (15 chapters)
│   ├── ch01-sets.js … ch15-synthesis.js
│   └── ch*-exercises.js               # Companion exercise files
├── chapters-deep/                     # MATHESIS DEEP chapter modules (28 chapters)
│   ├── d01-logic.js … d28-synthesis.js
├── images/
│   ├── ch01.png … ch15.png            # AI-generated hero images (21:9, Nano Banana Pro)
│   └── manifest.json
├── images-deep/
│   ├── d01.png … d28.png              # AI-generated hero images (21:9, Nano Banana Pro)
│   └── manifest.json
├── generate-images.js                 # fal.ai image generation — MATHESIS (15 images)
├── generate-images-deep.js            # fal.ai image generation — MATHESIS DEEP (28 images)
├── package.json
└── package-lock.json
```

---

## Technology

| Layer | Choice | Why |
|-------|--------|-----|
| AI Author | Claude 4.6 Opus (Anthropic) | Wrote all code, content, exercises, and visualizations |
| Framework | None (vanilla JS) | Zero dependencies, instant load, full control |
| Modules | ES modules + dynamic `import()` | Lazy loading, no bundler needed |
| Math | KaTeX (CDN) | Fast LaTeX rendering, no build step |
| Graphics | Canvas 2D | Interactive visualizations without WebGL complexity |
| Routing | `location.hash` | No server config, works on any static host |
| Persistence | `localStorage` | Progress and exercise state across sessions |
| Styling | CSS custom properties | Per-chapter theming via `--accent` and `--bg` |
| Images | fal.ai Nano Banana Pro | 43 cinematic scientific illustrations, dark theme |

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `←` | Previous chapter |
| `→` | Next chapter |
| `Esc` | Return to landing page |

---

## The Thesis

MATHESIS argues that consciousness is not a mystery to be solved but a *structural inevitability*. Any system with sufficient integrated information (*I*, measured by Phi) and self-referential depth (*E*, the capacity to model itself) will encounter a Godelian blind spot — a boundary where the system cannot fully observe itself from within.

The consciousness equation:

> **I × E ≥ k**

This is not a claim that consciousness *is* mathematics. It is the claim that mathematics — from sets to categories to information to incompleteness — reveals *why* consciousness must have the structure it does: integrated, self-referential, and fundamentally bounded by the same limits that Godel, Cantor, and Turing discovered in the foundations of mathematics itself.

---

## Credits

- **Content, Code & Architecture** — Claude 4.6 Opus by Anthropic
- **Hero Images** — Nano Banana Pro by fal.ai
- **Concept & Direction** — [gokayfem](https://github.com/gokayfem)

## Citation

If you use this repository in your work, please cite it using the BibTeX below or the [citation metadata](CITATION.cff). Please also cite any third-party work you use.

Repository maintained by [Gökay Aydoğan](https://www.researchgate.net/profile/Goekay-Aydogan-2) at [fal.ai](https://fal.ai) ([ORCID](https://orcid.org/0000-0002-2343-9433) · [gokay@fal.ai](mailto:gokay@fal.ai)).

<details>
<summary>📚 <i>BibTeX</i></summary>

```bibtex
@misc{aydogan2026mathesis,
  author       = {Gökay Aydoğan},
  title        = {{MATHESIS}},
  year         = {2026},
  howpublished = {\url{https://github.com/gokayfem/MATHESIS}},
  note         = {GitHub repository, fal.ai},
  url          = {https://github.com/gokayfem/MATHESIS}
}
```

</details>
