export const APP_NAME = 'Sticky Patterns';
export const APP_TAGLINE = 'Test your UX instincts, one sticky note at a time.';

export const TOPICS = [
  'Design systems',
  'Navigation',
  'Information architecture',
  'Onboarding',
  'Accessibility',
  'Interaction design',
  'Personalization',
  'Experimentation'
];

export const QUESTIONS = [
  {
    id: 'airbnb-cereal',
    company: 'Airbnb',
    category: 'Design systems',
    difficulty: 'Medium',
    question: 'Why did Airbnb invest in the Cereal design system across product and brand touchpoints?',
    options: [
      'To make every screen feel more decorative',
      'To unify language, typography, and experience across surfaces',
      'To reduce the number of product managers in the review loop',
      'To replace all illustrations with photography'
    ],
    correctIndex: 1,
    explanation:
      'Cereal was positioned as a shared system that aligned product, marketing, and brand expression so the experience felt coherent wherever a user met Airbnb.',
    sourceTitle: 'Cereal: Airbnb’s Design System for Product and Brand',
    sourceUrl: 'https://airbnb.design/cereal/',
    sourceNote:
      'Airbnb’s design team framed consistency as more than component reuse; it was a way to make the brand legible across product moments.'
  },
  {
    id: 'google-fab',
    company: 'Google',
    category: 'Interaction patterns',
    difficulty: 'Easy',
    question: 'In Material Design, when is a floating action button usually the right pattern?',
    options: [
      'When a screen has one dominant, high-frequency action',
      'When every action deserves equal visual weight',
      'When navigation needs a permanent secondary menu',
      'When the layout needs a decorative accent'
    ],
    correctIndex: 0,
    explanation:
      'The FAB is meant to surface the primary action on a screen, not to become a container for unrelated controls or decorative motion.',
    sourceTitle: 'Material Design 3: Floating Action Button',
    sourceUrl: 'https://m3.material.io/components/floating-action-button/overview',
    sourceNote:
      'Google’s guidance keeps the FAB scoped to the most common or important action so hierarchy remains obvious.'
  },
  {
    id: 'shopify-polaris',
    company: 'Shopify',
    category: 'Information architecture',
    difficulty: 'Medium',
    question: 'What UX problem was Shopify Polaris primarily built to solve for the ecosystem?',
    options: [
      'Merchants wanted more hidden navigation',
      'Apps needed a shared language so merchants did not relearn patterns in every product',
      'Developers wanted less documentation',
      'Teams needed a way to avoid accessibility reviews'
    ],
    correctIndex: 1,
    explanation:
      'Polaris standardized interaction and content patterns so merchants could move between Shopify and partner apps without paying a fresh learning cost each time.',
    sourceTitle: 'Evolving Shopify Polaris',
    sourceUrl: 'https://shopify.engineering/evolving-shopify-polaris',
    sourceNote:
      'Shopify treated consistency as an IA and ecosystem problem, not just a UI-kit problem.'
  },
  {
    id: 'figma-slots',
    company: 'Figma',
    category: 'Design systems',
    difficulty: 'Hard',
    question: 'What problem do slots help solve in component systems?',
    options: [
      'They remove the need for variants entirely',
      'They let teams swap structured content without exploding component permutations',
      'They turn prototypes into live code automatically',
      'They guarantee accessibility by default'
    ],
    correctIndex: 1,
    explanation:
      'Slots make flexible component composition possible while preserving predictable structure, which reduces detached instances and endless variant branching.',
    sourceTitle: 'Introducing Slots',
    sourceUrl: 'https://www.figma.com/blog/introducing-slots/',
    sourceNote:
      'Figma’s framing was about keeping systems adaptable without sacrificing structure and maintainability.'
  },
  {
    id: 'netflix-home',
    company: 'Netflix',
    category: 'Personalization',
    difficulty: 'Medium',
    question: 'When Netflix personalizes rows and artwork, what is the deeper UX goal?',
    options: [
      'Make every member feel the catalog is familiar and relevant',
      'Show the newest content first no matter the member',
      'Increase the number of clicks before play starts',
      'Minimize experimentation so the interface stays static'
    ],
    correctIndex: 0,
    explanation:
      'Netflix uses personalization to reduce decision friction and create a sense that the service understands each member, which improves discovery and confidence.',
    sourceTitle: 'Artwork Personalization at Netflix',
    sourceUrl: 'https://netflixtechblog.com/artwork-personalization-c589f074ad76',
    sourceNote:
      'The product objective is not novelty alone; it is relevance that lowers browse fatigue.'
  },
  {
    id: 'linear-command',
    company: 'Linear',
    category: 'Navigation',
    difficulty: 'Easy',
    question: 'Why does a command menu work especially well in tools like Linear?',
    options: [
      'It replaces all visual navigation for first-time users',
      'It gives expert users a fast path while keeping the main UI calmer',
      'It forces people to memorize every action',
      'It hides features so the interface looks simpler in screenshots'
    ],
    correctIndex: 1,
    explanation:
      'Keyboard-first command palettes support speed for advanced users without requiring the entire interface to expose every action at all times.',
    sourceTitle: 'Linear’s Command Menu',
    sourceUrl: 'https://linear.app/blog/command-menu',
    sourceNote:
      'The command menu pattern is a layered-navigation move: fast for power users, unobtrusive for everyone else.'
  },
  {
    id: 'notion-blocks',
    company: 'Notion',
    category: 'Information architecture',
    difficulty: 'Medium',
    question: 'What UX benefit comes from Notion’s block-based model?',
    options: [
      'Every page must look the same',
      'Users can compose many content types from one predictable primitive',
      'Formatting controls never need to be visible',
      'Navigation becomes unnecessary'
    ],
    correctIndex: 1,
    explanation:
      'A block model provides a stable mental model. Users learn one compositional unit and then apply it across docs, wikis, databases, and notes.',
    sourceTitle: 'The Building Blocks of Notion',
    sourceUrl: 'https://www.notion.so/blog',
    sourceNote:
      'Block-based composition is really an IA decision: it simplifies how people understand creation and layout.'
  },
  {
    id: 'meta-accessibility',
    company: 'Meta',
    category: 'Accessibility',
    difficulty: 'Medium',
    question: 'What is the strongest reason to bake accessibility into component defaults?',
    options: [
      'So designers can skip hierarchy decisions',
      'So teams do not rely on each feature team to remember the same fixes',
      'So animations can be made longer',
      'So dark mode ships faster than light mode'
    ],
    correctIndex: 1,
    explanation:
      'Default accessibility in shared components scales inclusive behavior. It prevents the same errors from being reintroduced across teams and releases.',
    sourceTitle: 'Accessibility at Scale',
    sourceUrl: 'https://engineering.fb.com/',
    sourceNote:
      'Large product organizations repeatedly describe accessibility as a systems problem, not a one-off QA task.'
  },
  {
    id: 'stripe-onboarding',
    company: 'Stripe',
    category: 'Onboarding',
    difficulty: 'Medium',
    question: 'What is a classic progressive-disclosure move in onboarding flows?',
    options: [
      'Ask for every possible detail before any value is shown',
      'Reveal the next layer of setup only when it becomes relevant',
      'Hide system status until setup is finished',
      'Move all guidance into documentation outside the product'
    ],
    correctIndex: 1,
    explanation:
      'Progressive disclosure lowers cognitive load by sequencing complexity. Users see enough to keep moving, then learn additional detail when they need it.',
    sourceTitle: 'Designing Growth at Stripe',
    sourceUrl: 'https://stripe.com/blog',
    sourceNote:
      'Stripe consistently treats onboarding as a trust and momentum problem: reduce friction early, then deepen control later.'
  },
  {
    id: 'dropbox-navigation',
    company: 'Dropbox',
    category: 'Navigation',
    difficulty: 'Easy',
    question: 'If a product keeps renaming core navigation labels to be clever, what UX cost usually follows?',
    options: [
      'Recognition gets worse and users have to interpret labels',
      'Search quality automatically improves',
      'The design system becomes smaller',
      'People rely less on onboarding'
    ],
    correctIndex: 0,
    explanation:
      'Navigation labels work best when they are concrete and scannable. Cleverness slows recognition and raises interpretation cost.',
    sourceTitle: 'Designing Clear Navigation',
    sourceUrl: 'https://dropbox.design/',
    sourceNote:
      'IA work is often about reducing ambiguity. Plain language usually beats novelty in core wayfinding.'
  },
  {
    id: 'google-motion',
    company: 'Google',
    category: 'Motion',
    difficulty: 'Easy',
    question: 'What makes motion helpful rather than decorative in product interfaces?',
    options: [
      'It explains spatial change and guides attention',
      'It makes every state transition slower',
      'It adds as many easing curves as possible',
      'It replaces hierarchy with spectacle'
    ],
    correctIndex: 0,
    explanation:
      'Useful motion preserves continuity. It shows what changed, where something came from, and what deserves attention next.',
    sourceTitle: 'Material Motion',
    sourceUrl: 'https://m3.material.io/styles/motion/overview',
    sourceNote:
      'Google’s motion guidance is anchored in comprehension, not ornament.'
  },
  {
    id: 'airbnb-disclosure',
    company: 'Airbnb',
    category: 'Decision making',
    difficulty: 'Medium',
    question: 'Why is chunking complex decisions into progressive steps usually better than a single giant form?',
    options: [
      'Users prefer doing the same work twice',
      'It reduces overload and keeps attention on the current choice',
      'It makes analytics less reliable',
      'It removes the need for error states'
    ],
    correctIndex: 1,
    explanation:
      'Breaking decision-heavy work into steps narrows the cognitive field. Users focus on the current task instead of parsing the whole system at once.',
    sourceTitle: 'Airbnb Design Principles',
    sourceUrl: 'https://airbnb.design/',
    sourceNote:
      'Good flow design often means deciding what not to show yet.'
  },
  {
    id: 'shopify-content',
    company: 'Shopify',
    category: 'Content design',
    difficulty: 'Hard',
    question: 'When interface copy is rewritten from feature language to task language, what usually improves first?',
    options: [
      'Animation smoothness',
      'User comprehension and confidence',
      'Color contrast',
      'Touch target size'
    ],
    correctIndex: 1,
    explanation:
      'Task-oriented language maps the interface to the user’s intent. It reduces translation work and makes next steps clearer.',
    sourceTitle: 'Shopify Content Design',
    sourceUrl: 'https://shopify.engineering/',
    sourceNote:
      'Clear microcopy is part of IA because naming determines how quickly people understand options.'
  },
  {
    id: 'netflix-experiments',
    company: 'Netflix',
    category: 'Experimentation',
    difficulty: 'Hard',
    question: 'What is the healthiest product-design use of experimentation?',
    options: [
      'To validate whether a change improves user outcomes, not just click volume',
      'To replace product judgment entirely',
      'To ensure every user sees a different interface forever',
      'To avoid forming hypotheses before shipping'
    ],
    correctIndex: 0,
    explanation:
      'Good experimentation is hypothesis-driven. Teams use it to measure whether a design actually improves discovery, completion, satisfaction, or retention.',
    sourceTitle: 'Experimentation at Netflix',
    sourceUrl: 'https://netflixtechblog.com/',
    sourceNote:
      'Experimentation is strongest when paired with clear outcome metrics and a reasoned product hypothesis.'
  }
];
