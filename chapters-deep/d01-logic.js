import { createCanvas, clearCanvas, drawGlow, drawParticle, hitTest, withAlpha, dist } from '../js/canvas-utils-deep.js'

let cleanupFns = []

const chapter = {
  id: 'd01',
  title: 'The Foundation',
  subtitle: 'Logic',
  theme: { accent: '#00f0ff', bg: '#050510' },
  heroImage: '../images-deep/d01.png',
  sections: [
    {
      type: 'content',
      html: `
        <h2>The Grammar of Mathematical Thought</h2>
        <p>
          At the foundation of all mathematical reasoning lies <strong>logic</strong>—the systematic
          study of valid inference and the structure of propositions. Logic provides the formal
          language through which we express mathematical assertions, prove theorems, and build
          entire mathematical universes from first principles.
        </p>
        <p>
          Before we can explore the depths of mathematics, we must establish its grammatical
          foundation: the rules that govern how we combine atomic statements into complex
          assertions, how we evaluate their truth, and how we draw conclusions from hypotheses.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.1 (Proposition)</span>
          A <strong>proposition</strong> is a declarative statement that is either true or false,
          but not both. We denote propositions by lowercase letters $p, q, r, \\ldots$
        </div>

        <div class="example-block">
          <span class="block-label">Example 1.1</span>
          <p><strong>Propositions:</strong></p>
          <ul>
            <li>$p$: "2 + 2 = 4" (true)</li>
            <li>$q$: "Every even number greater than 2 is composite" (false)</li>
            <li>$r$: "There exist infinitely many prime numbers" (true)</li>
          </ul>
          <p><strong>Not propositions:</strong></p>
          <ul>
            <li>"What time is it?" (question, not declarative)</li>
            <li>"Solve for $x$" (command, not declarative)</li>
            <li>"This statement is false" (paradoxical, no definite truth value)</li>
          </ul>
        </div>
      `
    },

    {
      type: 'content',
      html: `
        <h2>Propositional Logic</h2>
        <p>
          Propositional logic studies how to combine simple propositions using
          <strong>logical connectives</strong> to form compound propositions.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.2 (Logical Connectives)</span>
          Let $p$ and $q$ be propositions. We define the following logical connectives:

          <table style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
            <thead>
              <tr>
                <th style="border: 1px solid #333; padding: 0.5rem;">Connective</th>
                <th style="border: 1px solid #333; padding: 0.5rem;">Symbol</th>
                <th style="border: 1px solid #333; padding: 0.5rem;">Name</th>
                <th style="border: 1px solid #333; padding: 0.5rem;">Read as</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Negation</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\lnot p$</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">NOT</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">"not $p$"</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Conjunction</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land q$</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">AND</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">"$p$ and $q$"</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Disjunction</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\lor q$</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">OR</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">"$p$ or $q$"</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Implication</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\to q$</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">IMPLIES</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">"if $p$, then $q$"</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Biconditional</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\leftrightarrow q$</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">IFF</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">"$p$ if and only if $q$"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style="margin-top: 1.5rem;">
          The <strong>truth value</strong> of a compound proposition is determined by the truth
          values of its constituent propositions and the logical connectives used.
        </p>
      `
    },

    {
      type: 'content',
      html: `
        <h2>Truth Tables</h2>
        <p>
          A <strong>truth table</strong> is a systematic method for computing the truth value
          of a compound proposition for all possible combinations of truth values of its
          constituent propositions.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.3 (Truth Tables for Basic Connectives)</span>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
            <div>
              <p style="text-align: center; margin-bottom: 0.5rem;"><strong>Negation</strong></p>
              <table style="width: 100%; border-collapse: collapse; margin: 0 auto;">
                <thead>
                  <tr>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$\\lnot p$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p style="text-align: center; margin-bottom: 0.5rem;"><strong>Conjunction</strong></p>
              <table style="width: 100%; border-collapse: collapse; margin: 0 auto;">
                <thead>
                  <tr>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$q$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p \\land q$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p style="text-align: center; margin-bottom: 0.5rem;"><strong>Disjunction</strong></p>
              <table style="width: 100%; border-collapse: collapse; margin: 0 auto;">
                <thead>
                  <tr>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$q$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p \\lor q$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p style="text-align: center; margin-bottom: 0.5rem;"><strong>Implication</strong></p>
              <table style="width: 100%; border-collapse: collapse; margin: 0 auto;">
                <thead>
                  <tr>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$q$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p \\to q$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p style="text-align: center; margin-bottom: 0.5rem;"><strong>Biconditional</strong></p>
              <table style="width: 100%; border-collapse: collapse; margin: 0 auto;">
                <thead>
                  <tr>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$q$</th>
                    <th style="border: 1px solid #333; padding: 0.4rem;">$p \\leftrightarrow q$</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">F</td>
                    <td style="border: 1px solid #333; padding: 0.4rem; text-align: center;">T</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p style="margin-top: 1.5rem;">
          Note that implication $p \\to q$ is false <em>only</em> when $p$ is true and $q$ is
          false. This captures the idea that a true hypothesis cannot lead to a false conclusion.
        </p>
      `
    },

    {
      type: 'visual',
      render: (container) => {
        const wrap = document.createElement('div')
        wrap.innerHTML = `
          <h3 style="margin-bottom: 1rem;">Interactive Truth Table Builder</h3>
          <p style="margin-bottom: 1rem;">
            Select a logical connective to see its truth table visualization:
          </p>
          <div id="d01-controls" style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
            <button data-op="not" style="padding: 0.5rem 1rem; background: #1a1a2e; border: 1px solid #00f0ff; color: #00f0ff; cursor: pointer; border-radius: 4px;">NOT (¬)</button>
            <button data-op="and" style="padding: 0.5rem 1rem; background: #1a1a2e; border: 1px solid #00f0ff; color: #00f0ff; cursor: pointer; border-radius: 4px;">AND (∧)</button>
            <button data-op="or" style="padding: 0.5rem 1rem; background: #1a1a2e; border: 1px solid #00f0ff; color: #00f0ff; cursor: pointer; border-radius: 4px;">OR (∨)</button>
            <button data-op="implies" style="padding: 0.5rem 1rem; background: #1a1a2e; border: 1px solid #00f0ff; color: #00f0ff; cursor: pointer; border-radius: 4px;">IMPLIES (→)</button>
            <button data-op="iff" style="padding: 0.5rem 1rem; background: #1a1a2e; border: 1px solid #00f0ff; color: #00f0ff; cursor: pointer; border-radius: 4px;">IFF (↔)</button>
          </div>
        `
        container.appendChild(wrap)

        const canvas = createCanvas(container, { height: 420 })
        const ctx = canvas.ctx
        const w = canvas.width
        const h = canvas.height

        let selectedOp = 'and'
        let particles = []
        let animFrame

        const truthTables = {
          not: {
            cols: ['p', '¬p'],
            rows: [
              ['T', 'F'],
              ['F', 'T']
            ]
          },
          and: {
            cols: ['p', 'q', 'p∧q'],
            rows: [
              ['T', 'T', 'T'],
              ['T', 'F', 'F'],
              ['F', 'T', 'F'],
              ['F', 'F', 'F']
            ]
          },
          or: {
            cols: ['p', 'q', 'p∨q'],
            rows: [
              ['T', 'T', 'T'],
              ['T', 'F', 'T'],
              ['F', 'T', 'T'],
              ['F', 'F', 'F']
            ]
          },
          implies: {
            cols: ['p', 'q', 'p→q'],
            rows: [
              ['T', 'T', 'T'],
              ['T', 'F', 'F'],
              ['F', 'T', 'T'],
              ['F', 'F', 'T']
            ]
          },
          iff: {
            cols: ['p', 'q', 'p↔q'],
            rows: [
              ['T', 'T', 'T'],
              ['T', 'F', 'F'],
              ['F', 'T', 'F'],
              ['F', 'F', 'T']
            ]
          }
        }

        function drawTable() {
          clearCanvas(ctx, w, h)

          const table = truthTables[selectedOp]
          const numCols = table.cols.length
          const numRows = table.rows.length

          const tableWidth = Math.min(500, w - 80)
          const colWidth = tableWidth / numCols
          const rowHeight = 50
          const startX = (w - tableWidth) / 2
          const startY = 80

          // Draw header
          ctx.fillStyle = '#00f0ff'
          ctx.font = 'bold 18px "Berkeley Mono", monospace'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          for (let c = 0; c < numCols; c++) {
            const x = startX + c * colWidth + colWidth / 2
            const y = startY
            ctx.fillText(table.cols[c], x, y)

            // Draw glow around header
            drawGlow(ctx, x, y, 8, '#00f0ff', 0.3)
          }

          // Draw rows
          ctx.font = '16px "Berkeley Mono", monospace'
          for (let r = 0; r < numRows; r++) {
            const rowY = startY + (r + 1) * rowHeight + rowHeight / 2

            for (let c = 0; c < numCols; c++) {
              const x = startX + c * colWidth + colWidth / 2
              const value = table.rows[r][c]

              // Highlight result column
              if (c === numCols - 1) {
                ctx.fillStyle = value === 'T' ? '#00ff88' : '#ff4466'
                drawGlow(ctx, x, rowY, 6, ctx.fillStyle, 0.4)
              } else {
                ctx.fillStyle = value === 'T' ? '#00f0ff' : '#666699'
              }

              ctx.fillText(value, x, rowY)
            }

            // Draw row separator
            ctx.strokeStyle = withAlpha('#00f0ff', 0.2)
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(startX, startY + (r + 1) * rowHeight)
            ctx.lineTo(startX + tableWidth, startY + (r + 1) * rowHeight)
            ctx.stroke()
          }

          // Draw vertical separators
          for (let c = 0; c <= numCols; c++) {
            ctx.strokeStyle = withAlpha('#00f0ff', 0.3)
            ctx.beginPath()
            ctx.moveTo(startX + c * colWidth, startY - 20)
            ctx.lineTo(startX + c * colWidth, startY + (numRows + 1) * rowHeight)
            ctx.stroke()
          }

          // Draw particles
          for (const p of particles) {
            drawParticle(ctx, p.x, p.y, p.size, p.color, p.alpha)
            p.x += p.vx
            p.y += p.vy
            p.alpha *= 0.98
          }
          particles = particles.filter(p => p.alpha > 0.01)

          // Add new particles occasionally
          if (Math.random() < 0.05) {
            particles.push({
              x: Math.random() * w,
              y: h,
              vx: (Math.random() - 0.5) * 2,
              vy: -1 - Math.random() * 2,
              size: 2 + Math.random() * 3,
              color: '#00f0ff',
              alpha: 0.6
            })
          }
        }

        function animate() {
          drawTable()
          animFrame = requestAnimationFrame(animate)
        }

        // Button handlers
        const buttons = wrap.querySelectorAll('button[data-op]')
        buttons.forEach(btn => {
          btn.addEventListener('click', () => {
            selectedOp = btn.dataset.op
            buttons.forEach(b => b.style.background = '#1a1a2e')
            btn.style.background = '#003344'

            // Burst of particles
            for (let i = 0; i < 20; i++) {
              particles.push({
                x: w / 2,
                y: h / 2,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                size: 2 + Math.random() * 3,
                color: '#00f0ff',
                alpha: 0.8
              })
            }
          })
        })

        animate()

        canvas._cleanup = () => {
          if (animFrame) cancelAnimationFrame(animFrame)
        }
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd01-q1',
        type: 'multiple-choice',
        title: 'Identifying Tautologies',
        prompt: 'Which of the following formulas is a tautology (always true)?',
        options: [
          { id: 'a', text: '$p \\lor q$' },
          { id: 'b', text: '$p \\land \\lnot p$' },
          { id: 'c', text: '$p \\lor \\lnot p$' },
          { id: 'd', text: '$p \\to p \\land q$' }
        ],
        correctAnswer: 'c',
        hints: [
          'A tautology is true for all possible truth values of its variables.',
          'Consider what happens when $p$ is true and when $p$ is false.',
          'The law of excluded middle states that either $p$ or not $p$ must be true.'
        ],
        successMsg: 'Correct! $p \\lor \\lnot p$ is the law of excluded middle, a fundamental tautology.'
      }
    },

    {
      type: 'content',
      html: `
        <h2>Tautologies, Contradictions, and Contingencies</h2>

        <div class="definition-block">
          <span class="block-label">Definition 1.4 (Classification of Formulas)</span>
          Let $\\phi$ be a propositional formula.
          <ul>
            <li>$\\phi$ is a <strong>tautology</strong> if it is true for all possible truth value
            assignments to its propositional variables. We write $\\models \\phi$.</li>
            <li>$\\phi$ is a <strong>contradiction</strong> if it is false for all possible truth
            value assignments.</li>
            <li>$\\phi$ is a <strong>contingency</strong> if it is neither a tautology nor a
            contradiction (i.e., it is true for some assignments and false for others).</li>
          </ul>
        </div>

        <div class="example-block">
          <span class="block-label">Example 1.2</span>
          <p><strong>Tautologies:</strong></p>
          <ul>
            <li>$p \\lor \\lnot p$ (law of excluded middle)</li>
            <li>$\\lnot(p \\land \\lnot p)$ (law of non-contradiction)</li>
            <li>$(p \\to q) \\leftrightarrow (\\lnot q \\to \\lnot p)$ (contrapositive equivalence)</li>
          </ul>
          <p><strong>Contradictions:</strong></p>
          <ul>
            <li>$p \\land \\lnot p$</li>
            <li>$(p \\lor q) \\land \\lnot p \\land \\lnot q$</li>
          </ul>
          <p><strong>Contingencies:</strong></p>
          <ul>
            <li>$p \\land q$</li>
            <li>$p \\to q$</li>
          </ul>
        </div>
      `
    },

    {
      type: 'content',
      html: `
        <h2>Logical Equivalences</h2>
        <p>
          Two propositional formulas are <strong>logically equivalent</strong> if they have the
          same truth value under all possible truth assignments.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.5 (Logical Equivalence)</span>
          Formulas $\\phi$ and $\\psi$ are <strong>logically equivalent</strong>, written
          $\\phi \\equiv \\psi$, if $\\phi \\leftrightarrow \\psi$ is a tautology.
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem 1.1 (Fundamental Logical Equivalences)</span>
          The following equivalences hold for all propositions $p, q, r$:

          <table style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
            <thead>
              <tr>
                <th style="border: 1px solid #333; padding: 0.5rem; text-align: left;">Law</th>
                <th style="border: 1px solid #333; padding: 0.5rem; text-align: left;">Equivalence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Double Negation</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\lnot\\lnot p \\equiv p$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">De Morgan's Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\lnot(p \\land q) \\equiv \\lnot p \\lor \\lnot q$<br>$\\lnot(p \\lor q) \\equiv \\lnot p \\land \\lnot q$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Commutative Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land q \\equiv q \\land p$<br>$p \\lor q \\equiv q \\lor p$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Associative Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$(p \\land q) \\land r \\equiv p \\land (q \\land r)$<br>$(p \\lor q) \\lor r \\equiv p \\lor (q \\lor r)$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Distributive Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land (q \\lor r) \\equiv (p \\land q) \\lor (p \\land r)$<br>$p \\lor (q \\land r) \\equiv (p \\lor q) \\land (p \\lor r)$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Identity Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land \\top \\equiv p$<br>$p \\lor \\bot \\equiv p$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Domination Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land \\bot \\equiv \\bot$<br>$p \\lor \\top \\equiv \\top$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Absorption Laws</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\land (p \\lor q) \\equiv p$<br>$p \\lor (p \\land q) \\equiv p$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Implication</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\to q \\equiv \\lnot p \\lor q$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Contrapositive</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\to q \\equiv \\lnot q \\to \\lnot p$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Biconditional</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p)$</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style="margin-top: 1.5rem;">
          Here $\\top$ denotes a tautology (always true) and $\\bot$ denotes a contradiction
          (always false).
        </p>
      `
    },

    {
      type: 'exercise',
      config: {
        id: 'd01-q2',
        type: 'multiple-choice',
        title: "Applying De Morgan's Laws",
        prompt: 'Apply De Morgan\'s laws to negate the formula $(p \\land q) \\lor (r \\land s)$.',
        options: [
          { id: 'a', text: '$(\\lnot p \\lor \\lnot q) \\land (\\lnot r \\lor \\lnot s)$' },
          { id: 'b', text: '$(\\lnot p \\land \\lnot q) \\lor (\\lnot r \\land \\lnot s)$' },
          { id: 'c', text: '$(\\lnot p \\lor \\lnot q) \\lor (\\lnot r \\lor \\lnot s)$' },
          { id: 'd', text: '$\\lnot p \\land \\lnot q \\land \\lnot r \\land \\lnot s$' }
        ],
        correctAnswer: 'a',
        hints: [
          'First apply De Morgan\'s law to the disjunction: $\\lnot(A \\lor B) \\equiv \\lnot A \\land \\lnot B$.',
          'Then apply De Morgan\'s law to each conjunction: $\\lnot(C \\land D) \\equiv \\lnot C \\lor \\lnot D$.',
          'Substitute $A = p \\land q$ and $B = r \\land s$.'
        ],
        successMsg: 'Excellent! You correctly applied De Morgan\'s laws twice: once for the outer disjunction and once for each inner conjunction.'
      }
    },

    {
      type: 'exercise',
      config: {
        id: 'd01-q3',
        type: 'drag-drop',
        title: 'Matching Logical Connectives',
        prompt: 'Match each logical connective symbol to its English meaning.',
        items: [
          { id: '1', text: '$\\lnot p$' },
          { id: '2', text: '$p \\land q$' },
          { id: '3', text: '$p \\lor q$' },
          { id: '4', text: '$p \\to q$' },
          { id: '5', text: '$p \\leftrightarrow q$' }
        ],
        targets: [
          { id: 'a', text: 'if $p$, then $q$' },
          { id: 'b', text: '$p$ and $q$' },
          { id: 'c', text: 'not $p$' },
          { id: 'd', text: '$p$ if and only if $q$' },
          { id: 'e', text: '$p$ or $q$' }
        ],
        correctMatches: {
          '1': 'c',
          '2': 'b',
          '3': 'e',
          '4': 'a',
          '5': 'd'
        },
        hints: [
          'Negation is represented by $\\lnot$.',
          'Conjunction means "and", disjunction means "or".',
          'Implication uses the arrow $\\to$, biconditional uses $\\leftrightarrow$.'
        ],
        successMsg: 'Perfect! You have mastered the correspondence between logical symbols and natural language.'
      }
    },

    {
      type: 'content',
      html: `
        <h2>Predicate Logic</h2>
        <p>
          Propositional logic has limitations: it cannot express statements about properties of
          objects or relationships between them. <strong>Predicate logic</strong> (also called
          <strong>first-order logic</strong>) extends propositional logic with predicates,
          variables, and quantifiers.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.6 (Predicate and Quantifiers)</span>
          <ul>
            <li>A <strong>predicate</strong> $P(x)$ is a statement that depends on a variable $x$
            and becomes a proposition when $x$ is assigned a specific value from some domain.</li>
            <li>The <strong>universal quantifier</strong> $\\forall x\\, P(x)$ asserts that $P(x)$
            is true for all $x$ in the domain.</li>
            <li>The <strong>existential quantifier</strong> $\\exists x\\, P(x)$ asserts that
            there exists at least one $x$ in the domain for which $P(x)$ is true.</li>
          </ul>
        </div>

        <div class="example-block">
          <span class="block-label">Example 1.3</span>
          <p>Let the domain be all real numbers $\\mathbb{R}$. Consider the predicate $P(x): x^2 \\geq 0$.</p>
          <ul>
            <li>$\\forall x\\, P(x)$ reads "for all real numbers $x$, $x^2 \\geq 0$" (true)</li>
            <li>$\\exists x\\, (x^2 = 4)$ reads "there exists a real number $x$ such that $x^2 = 4$" (true, e.g., $x = 2$)</li>
            <li>$\\forall x\\, (x^2 > x)$ reads "for all real numbers $x$, $x^2 > x$" (false, e.g., $x = 0.5$)</li>
          </ul>
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem 1.2 (Quantifier Negation)</span>
          The negation of quantified statements follows these rules:
          $$\\lnot\\forall x\\, P(x) \\equiv \\exists x\\, \\lnot P(x)$$
          $$\\lnot\\exists x\\, P(x) \\equiv \\forall x\\, \\lnot P(x)$$
        </div>

        <p style="margin-top: 1rem;">
          In words: "not all" is equivalent to "there exists a counterexample," and "there does not
          exist" is equivalent to "all fail the property."
        </p>

        <div class="example-block">
          <span class="block-label">Example 1.4 (Nested Quantifiers)</span>
          <p>Nested quantifiers appear frequently in mathematical statements. Order matters:</p>
          <ul>
            <li>$\\forall x\\, \\exists y\\, (x + y = 0)$: "For every $x$, there exists a $y$ such that $x + y = 0$" (true in $\\mathbb{R}$; choose $y = -x$)</li>
            <li>$\\exists y\\, \\forall x\\, (x + y = 0)$: "There exists a $y$ such that for all $x$, $x + y = 0$" (false in $\\mathbb{R}$; no single $y$ works for all $x$)</li>
          </ul>
          <p>The order of quantifiers dramatically changes meaning.</p>
        </div>
      `
    },

    {
      type: 'exercise',
      config: {
        id: 'd01-q5',
        type: 'multiple-choice',
        title: 'Negating Quantified Statements',
        prompt: 'What is the correct negation of the statement $\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, (x + y > 0)$?',
        options: [
          { id: 'a', text: '$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, (x + y \\leq 0)$' },
          { id: 'b', text: '$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, (x + y \\leq 0)$' },
          { id: 'c', text: '$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, (x + y \\leq 0)$' },
          { id: 'd', text: '$\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, (x + y \\leq 0)$' }
        ],
        correctAnswer: 'a',
        hints: [
          'Apply the quantifier negation rules: $\\lnot\\forall x, P(x) \\equiv \\exists x, \\lnot P(x)$.',
          'Apply the rules in order from left to right through the nested quantifiers.',
          'The negation of $x + y > 0$ is $x + y \\leq 0$.'
        ],
        successMsg: 'Correct! You properly negated both quantifiers and the predicate: $\\forall$ becomes $\\exists$, $\\exists$ becomes $\\forall$, and $>$ becomes $\\leq$.'
      }
    },

    {
      type: 'content',
      html: `
        <h2>Natural Deduction and Inference Rules</h2>
        <p>
          To construct mathematical proofs, we need formal rules for deriving new propositions from
          existing ones. <strong>Natural deduction</strong> provides a system of inference rules
          that mirror human reasoning.
        </p>

        <div class="definition-block">
          <span class="block-label">Definition 1.7 (Inference Rules)</span>
          An <strong>inference rule</strong> is a pattern of reasoning that allows us to derive a
          conclusion from one or more premises. We write:
          $$\\frac{\\text{Premise}_1, \\text{Premise}_2, \\ldots}{\\text{Conclusion}} \\quad \\text{(Rule Name)}$$
        </div>

        <div class="theorem-block">
          <span class="block-label">Theorem 1.3 (Fundamental Inference Rules)</span>

          <table style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
            <thead>
              <tr>
                <th style="border: 1px solid #333; padding: 0.5rem; text-align: left;">Rule Name</th>
                <th style="border: 1px solid #333; padding: 0.5rem; text-align: left;">Form</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Modus Ponens</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p \\to q, \\quad p}{q}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Modus Tollens</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p \\to q, \\quad \\lnot q}{\\lnot p}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Hypothetical Syllogism</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p \\to q, \\quad q \\to r}{p \\to r}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Disjunctive Syllogism</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p \\lor q, \\quad \\lnot p}{q}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Conjunction Introduction</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p, \\quad q}{p \\land q}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Conjunction Elimination</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p \\land q}{p}$ or $\\displaystyle\\frac{p \\land q}{q}$</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 0.5rem;">Addition</td>
                <td style="border: 1px solid #333; padding: 0.5rem;">$\\displaystyle\\frac{p}{p \\lor q}$</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="example-block">
          <span class="block-label">Example 1.5 (Proof Using Natural Deduction)</span>
          <p><strong>Prove:</strong> Given $p \\to q$, $q \\to r$, and $p$, conclude $r$.</p>

          <div class="proof-block">
            <span class="block-label">Proof</span>
            <ol>
              <li>$p \\to q$ (given)</li>
              <li>$q \\to r$ (given)</li>
              <li>$p$ (given)</li>
              <li>$q$ (from 1 and 3 by Modus Ponens)</li>
              <li>$r$ (from 2 and 4 by Modus Ponens)</li>
            </ol>
            <div class="qed"></div>
          </div>
        </div>
      `
    },

    {
      type: 'exercise',
      config: {
        id: 'd01-q4',
        type: 'proof-step',
        title: 'Complete the Natural Deduction Proof',
        prompt: 'Given premises $p \\to (q \\to r)$, $p$, and $q$, prove $r$. Fill in the missing steps and justifications.',
        steps: [
          { step: '1', statement: '$p \\to (q \\to r)$', reason: 'Given', editable: false },
          { step: '2', statement: '$p$', reason: 'Given', editable: false },
          { step: '3', statement: '$q$', reason: 'Given', editable: false },
          { step: '4', statement: '', reason: '', editable: true, correctStatement: '$q \\to r$', correctReason: 'Modus Ponens (1, 2)' },
          { step: '5', statement: '', reason: '', editable: true, correctStatement: '$r$', correctReason: 'Modus Ponens (3, 4)' }
        ],
        hints: [
          'Apply Modus Ponens to lines 1 and 2 to derive $q \\to r$.',
          'Apply Modus Ponens again to lines 3 and 4 to derive $r$.',
          'Modus Ponens has the form: from $A \\to B$ and $A$, conclude $B$.'
        ],
        successMsg: 'Excellent proof! You correctly applied Modus Ponens twice to derive the conclusion.'
      }
    },

    {
      type: 'bridge',
      html: `
        <h2>Logic as the Foundation of Mathematical Consciousness</h2>
        <p>
          Logic is not merely a tool for mathematical reasoning—it is the <em>grammar</em> of
          mathematical thought itself. Just as natural language requires grammatical rules to
          construct meaningful sentences, mathematics requires logical structure to express and
          validate assertions about abstract objects.
        </p>
        <p>
          In the deeper thesis of MATHESIS, logic represents the first layer of formalization
          in the architecture of consciousness. The act of making a proposition—of asserting that
          something <em>is</em> or <em>is not</em>—is the most primitive cognitive operation.
          The logical connectives (NOT, AND, OR, IMPLIES) model the combinatorial structure of
          thought: how we negate, combine, choose between, and derive consequences from mental
          states.
        </p>
        <p>
          When we study predicate logic and quantifiers, we encounter the distinction between
          <em>universal</em> statements ("for all $x$...") and <em>existential</em> statements
          ("there exists an $x$ such that..."). This mirrors a fundamental duality in consciousness:
          the tension between general principles and particular instances, between abstract
          patterns and concrete examples.
        </p>
        <p>
          As we proceed through MATHESIS DEEP, every mathematical structure we encounter—sets,
          functions, numbers, spaces—will be built upon this logical foundation. The inference
          rules of natural deduction will guide our proofs. The quantifiers will express
          generality and existence. The propositions will encode truths about mathematical reality.
        </p>
        <p>
          Logic is where mathematics becomes <em>rigorous</em>. It is where intuition crystallizes
          into proof. It is the foundation upon which all mathematical knowledge rests.
        </p>
        <div style="text-align: center; margin-top: 2rem; font-style: italic; color: #00f0ff;">
          "In the beginning was the Proposition, and the Proposition was with Logic,
          and the Proposition was Logic."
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
  },

  onExit() {
    for (const fn of cleanupFns) {
      try { fn() } catch (e) { }
    }
    cleanupFns = []
  }
}

export default chapter
