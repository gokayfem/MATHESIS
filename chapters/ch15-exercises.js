// ch15-exercises.js — Quiz exercises for Chapter 15: Synthesis

export const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch15-q1',
    type: 'drag-drop',
    title: 'The Journey So Far',
    prompt: '<p>Match each concept to its chapter theme:</p>',
    targetLabel: 'Correct chapter theme',
    items: [
      { id: 'sets', label: 'The vocabulary of collection', correct: 'ch01' },
      { id: 'godel', label: 'Self-referential systems have inherent limits', correct: 'ch05' },
      { id: 'monads', label: 'Taming recursive self-application', correct: 'ch10' },
      { id: 'phi', label: 'Quantifying integration with $\\Phi$', correct: 'ch13' }
    ],
    successMsg: 'Correct! Sets (Ch.1) gave us the vocabulary. G\u00f6del (Ch.5) proved self-referential limits. Monads (Ch.10) tamed recursion. IIT (Ch.13) quantified integration with \u03a6.',
    failMsg: 'Review the arc: Sets \u2192 Functions \u2192 Infinity \u2192 Paradox \u2192 G\u00f6del \u2192 Categories \u2192 Functors \u2192 Natural Transforms \u2192 Adjunctions \u2192 Monads \u2192 Topology \u2192 Information \u2192 Integration \u2192 Blind Spot \u2192 Synthesis.'
  }
}

export const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch15-q2',
    type: 'multiple-choice',
    title: 'The Pattern of Revolutions',
    prompt: '<p>According to the text, the recurring pattern across scientific revolutions (Pythagoras, Newton, Einstein, quantum mechanics) is:</p>',
    options: [
      {
        label: 'Each revolution takes something that was OUTSIDE the formalism and puts it INSIDE \u2014 the next step is to internalize the subject itself',
        correct: true,
        feedback: 'Pythagoras internalized geometry into number. Newton internalized motion into calculus. Einstein internalized the observer\'s frame. Next: consciousness itself.'
      },
      {
        label: 'Each revolution makes the universe simpler',
        correct: false,
        feedback: 'Revolutions often reveal deeper complexity. Quantum mechanics is far more complex than classical physics.'
      },
      {
        label: 'Each revolution eliminates the need for the previous one',
        correct: false,
        feedback: 'Scientific revolutions build on each other \u2014 they extend and generalize, not replace.'
      },
      {
        label: 'Each revolution proves the universe is deterministic',
        correct: false,
        feedback: 'Quantum mechanics introduced fundamental indeterminism. The pattern is about internalization, not determinism.'
      }
    ],
    successMsg: 'Correct! The deep pattern: externalize \u2192 internalize. Each revolution brings something previously outside the formalism inside it. The next frontier: bringing the experiencing subject itself \u2014 consciousness \u2014 inside the mathematics.',
    hints: [
      'Think about what each revolution "brought inside": geometry, motion, the observer\'s frame, measurement...',
      'What remains outside the current formalism? The subject \u2014 the experiencer.'
    ]
  }
}

export const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch15-q3',
    type: 'multiple-choice',
    title: 'The Proposed Equation',
    prompt: '<p>In the equation $\\mathcal{I} \\times \\mathcal{E} \\geq k$, the three terms represent:</p>',
    options: [
      {
        label: '$\\mathcal{I}$ = integrated information ($\\Phi$), $\\mathcal{E}$ = experiential manifold (topology of qualia-space), $k$ = consciousness threshold',
        correct: true,
        feedback: 'Integration times experience exceeds a fundamental threshold \u2014 below it, mechanism without interiority; above it, consciousness.'
      },
      {
        label: '$\\mathcal{I}$ = intelligence, $\\mathcal{E}$ = energy, $k$ = Boltzmann constant',
        correct: false,
        feedback: 'These are terms from physics and AI, not from this framework. I is integration (\u03a6), not intelligence.'
      },
      {
        label: '$\\mathcal{I}$ = input, $\\mathcal{E}$ = output, $k$ = processing speed',
        correct: false,
        feedback: 'The equation is about integration and experiential structure, not input-output processing.'
      },
      {
        label: '$\\mathcal{I}$ = imagination, $\\mathcal{E}$ = emotion, $k$ = an arbitrary number',
        correct: false,
        feedback: 'The terms have precise mathematical definitions rooted in IIT and topology, not psychological constructs.'
      }
    ],
    successMsg: 'Correct! The equation echoes Heisenberg\'s uncertainty principle: there is a fundamental bound on the product of integration (how irreducibly unified the system is) and experiential richness (the topological shape of qualia-space). Below the threshold k, no inner light.',
    hints: [
      '$\\mathcal{I}$ comes from IIT \u2014 it is \u03a6, the measure of integration.',
      '$\\mathcal{E}$ comes from our topology chapters \u2014 the shape of experience-space.'
    ]
  }
}

export const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch15-q4',
    type: 'proof-step',
    title: 'Why Complete Self-Knowledge Is Impossible',
    prompt: '<p>Trace the G\u00f6delian argument for why consciousness cannot fully know itself:</p>',
    steps: [
      {
        premise: 'A complete theory of consciousness would need to:',
        options: [
          { label: 'Model itself completely \u2014 it must include a model of the modeler', correct: true },
          { label: 'Model only external objects \u2014 self-knowledge is not required', correct: false }
        ]
      },
      {
        premise: 'A system powerful enough to model itself completely would be:',
        options: [
          { label: 'A self-referential formal system capable of encoding its own statements', correct: true },
          { label: 'A simple input-output machine with no self-reference', correct: false }
        ]
      },
      {
        premise: 'By G\u00f6del\'s incompleteness theorem, such a system must be:',
        options: [
          { label: 'Either incomplete (containing truths it cannot prove) or inconsistent', correct: true },
          { label: 'Both complete and consistent \u2014 G\u00f6del only applies to arithmetic', correct: false }
        ]
      },
      {
        premise: 'Therefore, a consistent conscious system:',
        options: [
          { label: 'Has aspects of itself it cannot fully access from within \u2014 the blind spot is a theorem', correct: true },
          { label: 'Can eventually achieve complete self-knowledge with enough computation', correct: false }
        ]
      }
    ],
    successMsg: 'Correct! The argument: complete self-model \u2192 self-referential system \u2192 G\u00f6del applies \u2192 incomplete or inconsistent. A consistent consciousness MUST have a blind spot. This is not a limitation to overcome \u2014 it is the mathematical price of being a perspective.'
  }
}
