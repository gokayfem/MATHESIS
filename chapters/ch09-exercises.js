// ch09-exercises.js — Quiz exercises for Chapter 9: Adjunctions

export const quiz1 = {
  type: 'exercise',
  config: {
    id: 'ch09-q1',
    type: 'multiple-choice',
    title: 'Defining Adjunctions',
    prompt: '<p>An adjunction $F \\dashv G$ between categories $\\mathcal{C}$ and $\\mathcal{D}$ is defined by...</p>',
    options: [
      {
        label: 'A natural bijection $\\text{Hom}(F(A), B) \\cong \\text{Hom}(A, G(B))$',
        correct: true,
        feedback: 'This natural bijection is the defining property of an adjunction.'
      },
      {
        label: 'An isomorphism $F \\circ G \\cong \\text{id}$',
        correct: false,
        feedback: 'This would make F and G inverse equivalences, which is much stronger than an adjunction.'
      },
      {
        label: 'A natural transformation $F \\Rightarrow G$',
        correct: false,
        feedback: 'F and G go in opposite directions, so a natural transformation between them is not well-typed.'
      },
      {
        label: 'An equality $F = G$',
        correct: false,
        feedback: 'F and G are functors between different categories in opposite directions — they cannot be equal.'
      }
    ],
    successMsg: 'Correct! The adjunction is defined by this natural bijection between hom-sets — for every morphism F(A) → B in D, there is a unique corresponding morphism A → G(B) in C.',
    hints: [
      'The key word is "natural bijection" between sets of morphisms.',
      'F goes from C to D, and G goes from D to C. The bijection relates morphisms in both categories.'
    ]
  }
}

export const quiz2 = {
  type: 'exercise',
  config: {
    id: 'ch09-q2',
    type: 'multiple-choice',
    title: 'Naturality of the Bijection',
    prompt: '<p>In the adjunction $F \\dashv G$, the bijection $\\text{Hom}(F(A), B) \\cong \\text{Hom}(A, G(B))$ is called "natural." This means...</p>',
    options: [
      {
        label: 'The bijection is compatible with morphisms — it commutes with pre- and post-composition in both $A$ and $B$',
        correct: true,
        feedback: 'Naturality ensures the bijection is systematic, not a coincidence for particular objects.'
      },
      {
        label: 'The bijection exists only for specific choices of $A$ and $B$',
        correct: false,
        feedback: 'Naturality means the bijection works for ALL objects A and B, not just specific ones.'
      },
      {
        label: 'The bijection is unique among all possible bijections',
        correct: false,
        feedback: 'While the adjunction determines one specific bijection, "natural" refers to compatibility with morphisms, not uniqueness.'
      },
      {
        label: 'The bijection preserves the number of elements in each hom-set',
        correct: false,
        feedback: 'A bijection always preserves cardinality. Naturality is about compatibility with composition.'
      }
    ],
    successMsg: 'Correct! "Natural" means the bijection is coherent across the entire category — changing A or B via morphisms on either side produces compatible results. This is the content of being a natural isomorphism of bifunctors.',
    hints: [
      'Think about what "natural" means in the context of natural transformations.',
      'Naturality is about systematic behavior — the bijection respects the categorical structure.'
    ]
  }
}

export const quiz3 = {
  type: 'exercise',
  config: {
    id: 'ch09-q3',
    type: 'drag-drop',
    title: 'Unit and Counit',
    prompt: '<p>Match each natural transformation to its type signature and role in the adjunction $F \\dashv G$:</p>',
    targetLabel: 'Correct characterization',
    items: [
      { id: 'eta-type', label: '$\\eta: \\text{id}_\\mathcal{C} \\Rightarrow G \\circ F$', correct: 'unit-sig' },
      { id: 'eps-type', label: '$\\varepsilon: F \\circ G \\Rightarrow \\text{id}_\\mathcal{D}$', correct: 'counit-sig' },
      { id: 'eta-role', label: 'Embeds an object into the round-trip image', correct: 'unit-role' },
      { id: 'eps-role', label: 'Extracts the essential information back', correct: 'counit-role' }
    ],
    successMsg: 'Correct! The unit η embeds (A → GF(A)) and the counit ε extracts (FG(B) → B). Together they satisfy the triangle identities.',
    failMsg: 'Not quite. Remember: η (unit) goes from identity to GF and embeds. ε (counit) goes from FG to identity and extracts.'
  }
}

export const quiz4 = {
  type: 'exercise',
  config: {
    id: 'ch09-q4',
    type: 'proof-step',
    title: 'Triangle Identity',
    prompt: '<p>Verify the first triangle (zig-zag) identity: $\\varepsilon_{F(A)} \\circ F(\\eta_A) = \\text{id}_{F(A)}$</p>',
    steps: [
      {
        premise: 'Start with $F(A)$ in category $\\mathcal{D}$. Apply the unit to $A$:',
        options: [
          { label: '$\\eta_A: A \\to G(F(A))$ in $\\mathcal{C}$', correct: true },
          { label: '$\\varepsilon_A: F(G(A)) \\to A$ in $\\mathcal{D}$', correct: false }
        ]
      },
      {
        premise: 'Apply $F$ to $\\eta_A$ to get a morphism in $\\mathcal{D}$:',
        options: [
          { label: '$F(\\eta_A): F(A) \\to F(G(F(A)))$', correct: true },
          { label: '$G(\\eta_A): G(A) \\to G(G(F(A)))$', correct: false }
        ]
      },
      {
        premise: 'Now apply the counit at $F(A)$ to collapse the round-trip:',
        options: [
          { label: '$\\varepsilon_{F(A)}: F(G(F(A))) \\to F(A)$', correct: true },
          { label: '$\\eta_{F(A)}: F(A) \\to G(F(F(A)))$', correct: false }
        ]
      },
      {
        premise: 'The composite $\\varepsilon_{F(A)} \\circ F(\\eta_A)$ is:',
        options: [
          { label: '$\\text{id}_{F(A)}$ — the round-trip is invisible', correct: true },
          { label: '$F(\\eta_A)$ — the counit has no effect', correct: false }
        ]
      }
    ],
    successMsg: 'Correct! The first triangle identity says that embedding via the unit and then extracting via the counit returns you exactly where you started. The zig-zag is invisible — no information is gained or lost in transit.'
  }
}
