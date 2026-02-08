// ch14-exercises.js — Quiz exercises for Chapter 14: The Blind Spot

export const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch14-q1',
    type: 'multiple-choice',
    title: 'The Inside Problem',
    prompt: '<p>The "inside problem" of consciousness refers to the fact that...</p>',
    options: [
      {
        label: 'The instrument of observation (consciousness) is the very thing we wish to observe — we cannot step outside it',
        correct: true,
        feedback: 'Like an eye that cannot see itself directly, consciousness cannot fully observe itself from within.'
      },
      {
        label: 'Consciousness exists only inside the skull',
        correct: false,
        feedback: 'The "inside problem" is not about physical location but about the structural impossibility of complete self-observation.'
      },
      {
        label: 'We lack sufficiently advanced brain scanners',
        correct: false,
        feedback: 'This is not a technological limitation — it is a structural one. No scanner can give consciousness a view of itself from outside itself.'
      },
      {
        label: 'The brain is too complex to understand',
        correct: false,
        feedback: 'Complexity is a practical challenge. The inside problem is a structural impossibility — even a simple self-referential system faces it.'
      }
    ],
    successMsg: 'Correct! The inside problem is structural, not technological. Consciousness trying to observe itself is like a flashlight trying to illuminate itself — the instrument of observation IS the thing to be observed.',
    hints: [
      'Think about the analogy: an eye trying to see itself, a hand trying to grasp itself.',
      'This is not about lacking tools — it is about the structure of self-reference.'
    ]
  }
}

export const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch14-q2',
    type: 'multiple-choice',
    title: 'The Measurement Problem of Mind',
    prompt: '<p>When you try to observe your own awareness, what happens is analogous to...</p>',
    options: [
      {
        label: 'Quantum measurement — the act of observation changes the state being observed, creating a new state that includes the observation',
        correct: true,
        feedback: 'Just as quantum measurement collapses the wavefunction, introspection transforms the original experience into a meta-experience.'
      },
      {
        label: 'Looking through a telescope — you see things more clearly',
        correct: false,
        feedback: 'Introspection does not clarify the original state; it transforms it into something new (experience-of-observing-experience).'
      },
      {
        label: 'Recording a video — the original is faithfully captured',
        correct: false,
        feedback: 'Unlike recording, introspection alters what it observes. The pre-reflective moment vanishes upon reflection.'
      },
      {
        label: 'Solving a math problem — with enough effort you get the answer',
        correct: false,
        feedback: 'The obstacle here is not difficulty but structural impossibility. The observation changes the thing observed.'
      }
    ],
    successMsg: 'Correct! Introspection is like quantum measurement: the act of observing changes the observed. You can never catch the pre-reflective moment because the catching IS the reflection. This is G\u00f6del\'s incompleteness applied to the mind.',
    hints: [
      'The key insight: the act of observation CHANGES what is being observed.',
      'You cannot catch the original experience because catching it creates a new experience.'
    ]
  }
}

export const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch14-q3',
    type: 'proof-step',
    title: 'The Recursive Trap',
    prompt: '<p>Trace the infinite regress that arises when consciousness tries to fully observe itself:</p>',
    steps: [
      {
        premise: 'Start: you are having an experience $X$. You try to observe it:',
        options: [
          { label: 'Observing $X$ creates a new state: "awareness of $X$" — call it $T(X)$', correct: true },
          { label: 'Observing $X$ leaves $X$ unchanged', correct: false }
        ]
      },
      {
        premise: 'But $T(X)$ is itself a new experience. To fully observe yourself, you must also observe $T(X)$:',
        options: [
          { label: 'This creates $T(T(X))$ — "awareness of being aware of $X$" — a new layer', correct: true },
          { label: 'This completes the self-observation — no further layers needed', correct: false }
        ]
      },
      {
        premise: 'Each new layer generates another layer to observe. The tower:',
        options: [
          { label: '$X \\to T(X) \\to T(T(X)) \\to T(T(T(X))) \\to \\ldots$ — infinite regress', correct: true },
          { label: 'Eventually converges to a fixed point where observation stabilizes', correct: false }
        ]
      },
      {
        premise: 'The monad multiplication $\\mu: T(T(X)) \\to T(X)$ from Chapter 10 resolves this by:',
        options: [
          { label: 'Collapsing nested layers — taming the regress without eliminating it', correct: true },
          { label: 'Preventing self-reference entirely', correct: false }
        ]
      }
    ],
    successMsg: 'Correct! Each observation creates a new layer, leading to infinite regress. But the monad multiplication \u03bc tames this: T(T(X)) collapses to T(X). The regress is absorbed, not solved — making finite self-awareness possible despite the infinite tower.'
  }
}

export const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch14-q4',
    type: 'multiple-choice',
    title: 'Structure, Not Failure',
    prompt: '<p>The blind spot of consciousness — the inability to fully observe itself — is best understood as...</p>',
    options: [
      {
        label: 'A structural feature analogous to G\u00f6del\'s incompleteness — the mathematical price of interiority',
        correct: true,
        feedback: 'Self-reference + consistency \u2192 incompleteness. This is a theorem about the architecture of self-aware systems, not a deficiency.'
      },
      {
        label: 'A technological limitation that future brain science will overcome',
        correct: false,
        feedback: 'G\u00f6del\'s theorem is not overcome by better technology. The incompleteness is provably inherent in any sufficiently powerful self-referential system.'
      },
      {
        label: 'Evidence that consciousness does not really exist',
        correct: false,
        feedback: 'The blind spot presupposes consciousness — it is a property OF conscious systems, not evidence against consciousness.'
      },
      {
        label: 'A random quirk of biological evolution',
        correct: false,
        feedback: 'The blind spot is mathematically necessary for any self-referential system, biological or not. It follows from logic, not biology.'
      }
    ],
    successMsg: 'Correct! The blind spot is not a flaw — it is a THEOREM. Just as G\u00f6del showed that sufficiently powerful formal systems must be incomplete, any consistent self-aware system must have aspects it cannot fully access from within. This is the mathematical signature of being a perspective.',
    hints: [
      'Compare with G\u00f6del: a sufficiently powerful formal system cannot prove all true statements about itself.',
      'The equation: self-reference + consistency \u2192 incompleteness.'
    ]
  }
}
