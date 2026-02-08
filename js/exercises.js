// exercises.js — Exercise engine with feedback

export function createExercise(container, config) {
  const wrapper = document.createElement('div')
  wrapper.className = 'exercise-wrapper'

  const title = document.createElement('h3')
  title.className = 'exercise-title'
  title.textContent = config.title || 'Exercise'

  const prompt = document.createElement('div')
  prompt.className = 'exercise-prompt'
  prompt.innerHTML = config.prompt

  wrapper.appendChild(title)
  wrapper.appendChild(prompt)

  const state = { completed: false, attempts: 0, hintIndex: 0 }
  const saved = loadProgress(config.id)
  if (saved?.completed) state.completed = true

  let exerciseEl
  switch (config.type) {
    case 'multiple-choice':
      exerciseEl = buildMultipleChoice(config, state)
      break
    case 'drag-drop':
      exerciseEl = buildDragDrop(config, state)
      break
    case 'build':
      exerciseEl = buildBuilder(config, state)
      break
    case 'proof-step':
      exerciseEl = buildProofStep(config, state)
      break
    case 'interactive':
      exerciseEl = buildInteractive(config, state)
      break
    default:
      exerciseEl = buildMultipleChoice(config, state)
  }

  wrapper.appendChild(exerciseEl)

  if (config.hints?.length) {
    const hintBtn = document.createElement('button')
    hintBtn.className = 'hint-btn'
    hintBtn.textContent = 'Need a hint?'
    const hintBox = document.createElement('div')
    hintBox.className = 'hint-box'
    hintBtn.addEventListener('click', () => {
      if (state.hintIndex < config.hints.length) {
        hintBox.innerHTML += `<p class="hint">${config.hints[state.hintIndex]}</p>`
        state.hintIndex++
        if (state.hintIndex >= config.hints.length) hintBtn.disabled = true
      }
    })
    wrapper.appendChild(hintBtn)
    wrapper.appendChild(hintBox)
  }

  if (state.completed) wrapper.classList.add('completed')
  container.appendChild(wrapper)
  return { wrapper, state }
}

function buildMultipleChoice(config, state) {
  const el = document.createElement('div')
  el.className = 'mc-options'

  const feedback = document.createElement('div')
  feedback.className = 'exercise-feedback'

  // Normalize options: support both {label, correct} and {id, text, correctAnswer} formats
  const options = (config.options || []).map(opt => ({
    label: opt.label || opt.text || '',
    correct: opt.correct != null ? opt.correct : (config.correctAnswer != null && opt.id === config.correctAnswer),
    feedback: opt.feedback || ''
  }))

  for (const opt of options) {
    const btn = document.createElement('button')
    btn.className = 'mc-option'
    btn.innerHTML = opt.label
    if (state.completed) {
      btn.disabled = true
      if (opt.correct) btn.classList.add('correct')
    }
    btn.addEventListener('click', () => {
      state.attempts++
      if (opt.correct) {
        btn.classList.add('correct')
        feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Correct!'}</span>`
        markComplete(config.id, state, el)
      } else {
        btn.classList.add('wrong')
        btn.classList.add('shake')
        feedback.innerHTML = `<span class="wrong-msg">${opt.feedback || 'Try again.'}</span>`
        setTimeout(() => btn.classList.remove('shake'), 500)
      }
    })
    el.appendChild(btn)
  }

  el.appendChild(feedback)
  return el
}

function buildDragDrop(config, state) {
  const el = document.createElement('div')
  el.className = 'drag-drop-area'

  // If correctMatches format is used (item→target matching), build a matching UI
  if (config.correctMatches && config.targets) {
    return buildDragDropMatching(config, state)
  }

  const sourceArea = document.createElement('div')
  sourceArea.className = 'dd-source'
  const targetArea = document.createElement('div')
  targetArea.className = 'dd-target'
  targetArea.innerHTML = `<p class="dd-label">${config.targetLabel || 'Drop here'}</p>`

  const feedback = document.createElement('div')
  feedback.className = 'exercise-feedback'

  const items = [...config.items].sort(() => Math.random() - 0.5)
  for (const item of items) {
    const chip = document.createElement('div')
    chip.className = 'dd-item'
    chip.innerHTML = item.label || item.text || ''
    chip.draggable = true
    chip.dataset.id = item.id

    chip.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', item.id)
      chip.classList.add('dragging')
    })
    chip.addEventListener('dragend', () => chip.classList.remove('dragging'))

    chip.addEventListener('click', () => {
      if (chip.parentElement === sourceArea) {
        targetArea.appendChild(chip)
      } else {
        sourceArea.appendChild(chip)
      }
    })

    sourceArea.appendChild(chip)
  }

  targetArea.addEventListener('dragover', e => { e.preventDefault(); targetArea.classList.add('drag-over') })
  targetArea.addEventListener('dragleave', () => targetArea.classList.remove('drag-over'))
  targetArea.addEventListener('drop', e => {
    e.preventDefault()
    targetArea.classList.remove('drag-over')
    const id = e.dataTransfer.getData('text/plain')
    const chip = sourceArea.querySelector(`[data-id="${id}"]`) || targetArea.querySelector(`[data-id="${id}"]`)
    if (chip) targetArea.appendChild(chip)
  })

  const checkBtn = document.createElement('button')
  checkBtn.className = 'check-btn'
  checkBtn.textContent = 'Check Answer'
  checkBtn.addEventListener('click', () => {
    const placed = [...targetArea.querySelectorAll('.dd-item')].map(c => c.dataset.id)
    const correct = config.correctIds || config.items.filter(i => i.correct).map(i => i.id)
    const isCorrect = correct.length === placed.length && correct.every(id => placed.includes(id))
    if (isCorrect) {
      feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Correct!'}</span>`
      markComplete(config.id, state, el)
    } else {
      feedback.innerHTML = `<span class="wrong-msg">${config.failMsg || 'Not quite. Try rearranging.'}</span>`
      state.attempts++
    }
  })

  el.appendChild(sourceArea)
  el.appendChild(targetArea)
  el.appendChild(checkBtn)
  el.appendChild(feedback)
  return el
}

function buildDragDropMatching(config, state) {
  // Matching format: items dragged to targets, correctMatches maps item id → target id
  const el = document.createElement('div')
  el.className = 'drag-drop-area'

  const feedback = document.createElement('div')
  feedback.className = 'exercise-feedback'

  const sourceArea = document.createElement('div')
  sourceArea.className = 'dd-source'
  sourceArea.innerHTML = '<p class="dd-label">Items</p>'

  const items = [...config.items].sort(() => Math.random() - 0.5)
  for (const item of items) {
    const chip = document.createElement('div')
    chip.className = 'dd-item'
    chip.innerHTML = item.label || item.text || ''
    chip.draggable = true
    chip.dataset.id = item.id
    chip.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', item.id)
      chip.classList.add('dragging')
    })
    chip.addEventListener('dragend', () => chip.classList.remove('dragging'))
    sourceArea.appendChild(chip)
  }

  el.appendChild(sourceArea)

  const targetAreas = {}
  const targets = [...config.targets].sort(() => Math.random() - 0.5)
  for (const target of targets) {
    const zone = document.createElement('div')
    zone.className = 'dd-target'
    zone.innerHTML = `<p class="dd-label">${target.label || target.text || target.id}</p>`
    zone.dataset.targetId = target.id
    targetAreas[target.id] = zone

    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over') })
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'))
    zone.addEventListener('drop', e => {
      e.preventDefault()
      zone.classList.remove('drag-over')
      const id = e.dataTransfer.getData('text/plain')
      const chip = el.querySelector(`[data-id="${id}"]`)
      if (chip) zone.appendChild(chip)
    })
    zone.addEventListener('click', e => {
      const chip = e.target.closest('.dd-item')
      if (chip) sourceArea.appendChild(chip)
    })

    el.appendChild(zone)
  }

  const checkBtn = document.createElement('button')
  checkBtn.className = 'check-btn'
  checkBtn.textContent = 'Check Answer'
  checkBtn.addEventListener('click', () => {
    let allCorrect = true
    for (const [itemId, targetId] of Object.entries(config.correctMatches)) {
      const zone = targetAreas[targetId]
      if (!zone || !zone.querySelector(`[data-id="${itemId}"]`)) {
        allCorrect = false
        break
      }
    }
    if (allCorrect) {
      feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Correct!'}</span>`
      markComplete(config.id, state, el)
    } else {
      feedback.innerHTML = `<span class="wrong-msg">${config.failMsg || 'Not quite. Try rearranging the matches.'}</span>`
      state.attempts++
    }
  })

  el.appendChild(checkBtn)
  el.appendChild(feedback)
  return el
}

function buildBuilder(config, state) {
  const el = document.createElement('div')
  el.className = 'builder-area'

  const workspace = document.createElement('div')
  workspace.className = 'builder-workspace'
  workspace.innerHTML = config.initialHTML || ''

  const feedback = document.createElement('div')
  feedback.className = 'exercise-feedback'

  if (config.pieces) {
    const palette = document.createElement('div')
    palette.className = 'builder-palette'
    for (const piece of config.pieces) {
      const btn = document.createElement('button')
      btn.className = 'builder-piece'
      btn.innerHTML = piece.label
      btn.addEventListener('click', () => {
        if (config.onPieceClick) config.onPieceClick(piece, workspace, feedback, state)
      })
      palette.appendChild(btn)
    }
    el.appendChild(palette)
  }

  const checkBtn = document.createElement('button')
  checkBtn.className = 'check-btn'
  checkBtn.textContent = 'Check'
  checkBtn.addEventListener('click', () => {
    if (config.validate) {
      const result = config.validate(workspace, state)
      if (result.correct) {
        feedback.innerHTML = `<span class="correct-msg">${result.message || 'Correct!'}</span>`
        markComplete(config.id, state, el)
      } else {
        feedback.innerHTML = `<span class="wrong-msg">${result.message || 'Not yet...'}</span>`
        state.attempts++
      }
    }
  })

  el.appendChild(workspace)
  el.appendChild(checkBtn)
  el.appendChild(feedback)
  return el
}

function buildProofStep(config, state) {
  const el = document.createElement('div')
  el.className = 'proof-steps'

  const feedback = document.createElement('div')
  feedback.className = 'exercise-feedback'

  const stepsEl = document.createElement('div')
  stepsEl.className = 'proof-chain'

  // Detect format:
  // Format A: standard {premise, options} — normal chapters
  // Format B: {step, statement, reason, editable} — deep fill-in-the-blank
  // Format C: {id, text} + config.correctOrder — deep ordering exercise
  // Format D: plain strings + config.correctOrder — deep ordering (variant)
  const firstStep = config.steps[0]
  const isDeepFillIn = firstStep && firstStep.statement !== undefined
  const isOrdering = config.correctOrder !== undefined
  const isStringSteps = typeof firstStep === 'string'

  if (isDeepFillIn) {
    buildProofStepDeep(config, state, stepsEl, feedback, el)
  } else if (isOrdering) {
    buildProofStepOrdering(config, state, stepsEl, feedback, el, isStringSteps)
  } else {
    // Standard format: sequential premise→options flow
    let currentStep = 0
    function renderStep() {
      if (currentStep >= config.steps.length) {
        feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Proof complete!'}</span>`
        markComplete(config.id, state, el)
        return
      }
      const step = config.steps[currentStep]
      const stepEl = document.createElement('div')
      stepEl.className = 'proof-step'
      stepEl.innerHTML = `<div class="proof-premise">${step.premise || ''}</div>`

      if (step.options && step.options.length > 0) {
        const options = document.createElement('div')
        options.className = 'proof-options'
        const shuffled = [...step.options].sort(() => Math.random() - 0.5)
        for (const opt of shuffled) {
          const btn = document.createElement('button')
          btn.className = 'proof-option'
          btn.innerHTML = opt.label || opt.text || ''
          btn.addEventListener('click', () => {
            if (opt.correct) {
              btn.classList.add('correct')
              stepEl.innerHTML += `<div class="proof-conclusion">${opt.label || opt.text || ''}</div>`
              options.remove()
              currentStep++
              setTimeout(renderStep, 500)
            } else {
              btn.classList.add('wrong', 'shake')
              setTimeout(() => btn.classList.remove('shake'), 500)
            }
          })
          options.appendChild(btn)
        }
        stepEl.appendChild(options)
      } else {
        // Step with no options — just display it and move on
        currentStep++
        setTimeout(renderStep, 100)
      }

      stepsEl.appendChild(stepEl)
    }
    renderStep()
  }

  el.appendChild(stepsEl)
  el.appendChild(feedback)
  return el
}

function buildProofStepDeep(config, state, stepsEl, feedback, el) {
  // Deep format: steps have {step, statement, reason, editable, correctStatement, correctReason}
  // Show given steps as fixed, and editable steps as fill-in-the-blank
  const editableSteps = config.steps.filter(s => s.editable)
  let filledCount = 0

  for (const step of config.steps) {
    const stepEl = document.createElement('div')
    stepEl.className = 'proof-step'

    if (!step.editable) {
      // Fixed step — display directly
      stepEl.innerHTML = `
        <div style="display:flex;gap:1rem;align-items:baseline;">
          <span style="color:var(--text-dim);font-size:0.8rem;min-width:2rem;">${step.step}.</span>
          <span>${step.statement}</span>
          <span style="color:var(--text-dim);font-size:0.85rem;margin-left:auto;">${step.reason}</span>
        </div>
      `
    } else {
      // Editable step — create input fields
      const row = document.createElement('div')
      row.style.cssText = 'display:flex;gap:1rem;align-items:baseline;'

      const numSpan = document.createElement('span')
      numSpan.style.cssText = 'color:var(--text-dim);font-size:0.8rem;min-width:2rem;'
      numSpan.textContent = `${step.step}.`
      row.appendChild(numSpan)

      const stmtInput = document.createElement('input')
      stmtInput.type = 'text'
      stmtInput.placeholder = 'Statement...'
      stmtInput.style.cssText = 'flex:1;padding:0.4em;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.15);color:var(--text);font-family:var(--font-serif);border-radius:4px;'
      row.appendChild(stmtInput)

      const reasonInput = document.createElement('input')
      reasonInput.type = 'text'
      reasonInput.placeholder = 'Reason...'
      reasonInput.style.cssText = 'width:40%;padding:0.4em;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.15);color:var(--text-dim);font-family:var(--font-system);font-size:0.85rem;border-radius:4px;'
      row.appendChild(reasonInput)

      const checkBtn = document.createElement('button')
      checkBtn.textContent = '✓'
      checkBtn.style.cssText = 'padding:0.3em 0.6em;background:var(--accent);color:var(--bg);border:none;border-radius:4px;cursor:pointer;font-size:0.9rem;'
      checkBtn.addEventListener('click', () => {
        // Simple check: normalize and compare
        const userStmt = stmtInput.value.replace(/\s+/g, ' ').trim().toLowerCase()
        const correctStmt = (step.correctStatement || '').replace(/\s+/g, ' ').trim().toLowerCase()
        // Accept if the user got the key content right (loose matching)
        if (userStmt && (userStmt.includes(correctStmt) || correctStmt.includes(userStmt) || userStmt === correctStmt)) {
          row.style.borderLeft = '3px solid var(--success)'
          row.style.paddingLeft = '0.5rem'
          stmtInput.value = step.correctStatement
          reasonInput.value = step.correctReason || ''
          stmtInput.disabled = true
          reasonInput.disabled = true
          checkBtn.disabled = true
          filledCount++
          if (filledCount >= editableSteps.length) {
            feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Proof complete!'}</span>`
            markComplete(config.id, state, el)
          }
        } else {
          row.classList.add('shake')
          stmtInput.style.borderColor = 'var(--error)'
          setTimeout(() => {
            row.classList.remove('shake')
            stmtInput.style.borderColor = 'rgba(255,255,255,0.15)'
          }, 600)
        }
      })
      row.appendChild(checkBtn)

      // Also add a reveal button
      const revealBtn = document.createElement('button')
      revealBtn.textContent = '?'
      revealBtn.title = 'Reveal answer'
      revealBtn.style.cssText = 'padding:0.3em 0.6em;background:transparent;color:var(--text-dim);border:1px solid rgba(255,255,255,0.15);border-radius:4px;cursor:pointer;font-size:0.8rem;'
      revealBtn.addEventListener('click', () => {
        stmtInput.value = step.correctStatement || ''
        reasonInput.value = step.correctReason || ''
        row.style.borderLeft = '3px solid var(--warning)'
        row.style.paddingLeft = '0.5rem'
        stmtInput.disabled = true
        reasonInput.disabled = true
        checkBtn.disabled = true
        filledCount++
        if (filledCount >= editableSteps.length) {
          feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Proof complete!'}</span>`
          markComplete(config.id, state, el)
        }
      })
      row.appendChild(revealBtn)

      stepEl.appendChild(row)
    }

    stepsEl.appendChild(stepEl)
  }
}

function buildProofStepOrdering(config, state, stepsEl, feedback, el, isStringSteps) {
  // Ordering format: arrange steps in the correct order
  // Steps can be plain strings or {id, text} objects
  const normalizedSteps = isStringSteps
    ? config.steps.map((s, i) => ({ id: String(i), text: s }))
    : config.steps.map(s => ({ id: s.id || String(config.steps.indexOf(s)), text: s.text || s.label || '' }))

  const shuffled = [...normalizedSteps].sort(() => Math.random() - 0.5)

  const instruction = document.createElement('p')
  instruction.style.cssText = 'color:var(--text-dim);font-size:0.85rem;margin-bottom:1rem;'
  instruction.textContent = 'Drag or click to reorder the proof steps:'
  stepsEl.appendChild(instruction)

  const listEl = document.createElement('div')
  listEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;'

  for (const step of shuffled) {
    const item = document.createElement('div')
    item.className = 'dd-item'
    item.style.cssText = 'padding:0.6em 1em;cursor:grab;'
    item.innerHTML = step.text
    item.dataset.id = step.id
    item.draggable = true

    item.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', step.id)
      item.style.opacity = '0.5'
    })
    item.addEventListener('dragend', () => { item.style.opacity = '1' })
    item.addEventListener('dragover', e => {
      e.preventDefault()
      item.style.borderColor = 'var(--accent)'
    })
    item.addEventListener('dragleave', () => {
      item.style.borderColor = 'rgba(255,255,255,0.15)'
    })
    item.addEventListener('drop', e => {
      e.preventDefault()
      item.style.borderColor = 'rgba(255,255,255,0.15)'
      const draggedId = e.dataTransfer.getData('text/plain')
      const draggedEl = listEl.querySelector(`[data-id="${draggedId}"]`)
      if (draggedEl && draggedEl !== item) {
        const items = [...listEl.children]
        const fromIdx = items.indexOf(draggedEl)
        const toIdx = items.indexOf(item)
        if (fromIdx < toIdx) {
          item.after(draggedEl)
        } else {
          item.before(draggedEl)
        }
      }
    })

    listEl.appendChild(item)
  }

  stepsEl.appendChild(listEl)

  const checkBtn = document.createElement('button')
  checkBtn.className = 'check-btn'
  checkBtn.textContent = 'Check Order'
  checkBtn.style.marginTop = '1rem'
  checkBtn.addEventListener('click', () => {
    const currentOrder = [...listEl.querySelectorAll('[data-id]')].map(el => el.dataset.id)
    const correctOrder = (config.correctOrder || []).map(String)
    const isCorrect = currentOrder.length === correctOrder.length &&
      currentOrder.every((id, i) => id === correctOrder[i])
    if (isCorrect) {
      feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Correct order!'}</span>`
      markComplete(config.id, state, el)
    } else {
      feedback.innerHTML = `<span class="wrong-msg">Not quite. Try rearranging the steps.</span>`
      state.attempts++
    }
  })

  stepsEl.appendChild(checkBtn)
}

function buildInteractive(config, state) {
  const el = document.createElement('div')
  el.className = 'interactive-exercise'
  if (config.render) config.render(el, state)
  return el
}

function markComplete(id, state, el) {
  state.completed = true
  el.closest('.exercise-wrapper')?.classList.add('completed')
  saveProgress(id, { completed: true, attempts: state.attempts })
}

function saveProgress(id, data) {
  try {
    const all = JSON.parse(localStorage.getItem('mathesis-exercises') || '{}')
    const updated = { ...all, [id]: data }
    localStorage.setItem('mathesis-exercises', JSON.stringify(updated))
  } catch { /* storage full or unavailable */ }
}

function loadProgress(id) {
  try {
    const all = JSON.parse(localStorage.getItem('mathesis-exercises') || '{}')
    return all[id] || null
  } catch { return null }
}

export function getCompletedExercises() {
  try {
    const all = JSON.parse(localStorage.getItem('mathesis-exercises') || '{}')
    return Object.entries(all).filter(([, v]) => v.completed).map(([k]) => k)
  } catch { return [] }
}
