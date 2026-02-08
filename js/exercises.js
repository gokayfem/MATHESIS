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

  for (const opt of config.options) {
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
    chip.textContent = item.label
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

  let currentStep = 0
  const stepsEl = document.createElement('div')
  stepsEl.className = 'proof-chain'

  function renderStep() {
    if (currentStep >= config.steps.length) {
      feedback.innerHTML = `<span class="correct-msg">${config.successMsg || 'Proof complete!'}</span>`
      markComplete(config.id, state, el)
      return
    }
    const step = config.steps[currentStep]
    const stepEl = document.createElement('div')
    stepEl.className = 'proof-step'
    stepEl.innerHTML = `<div class="proof-premise">${step.premise}</div>`

    const options = document.createElement('div')
    options.className = 'proof-options'
    const shuffled = [...step.options].sort(() => Math.random() - 0.5)
    for (const opt of shuffled) {
      const btn = document.createElement('button')
      btn.className = 'proof-option'
      btn.innerHTML = opt.label
      btn.addEventListener('click', () => {
        if (opt.correct) {
          btn.classList.add('correct')
          stepEl.innerHTML += `<div class="proof-conclusion">${opt.label}</div>`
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
    stepsEl.appendChild(stepEl)
  }

  renderStep()
  el.appendChild(stepsEl)
  el.appendChild(feedback)
  return el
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
