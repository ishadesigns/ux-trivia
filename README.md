# Sticky Patterns

[Play Sticky Patterns](https://ux-trivia-sooty.vercel.app) · [Source on GitHub](https://github.com/ishadesigns/ux-trivia)

A sticky-note game for practicing UX research decisions. Choose a topic or shuffle a mixed run. After answering, read the reasoning, open the source or keep a card in My notes. Each saved card has a follow-up prompt to practice out loud.

## What’s in the deck

60 original scenarios across AI in research, human–AI interaction, AI evaluation, fieldwork and interviews, design systems, and research strategy. Cases are fictional. The 25 linked readings support the underlying methods and include engineering write-ups, research papers, case studies and design guidance.

Each run draws 10 unique cards. A mixed run covers all six topics with six cards on AI research, human–AI interaction and evaluation. Start with five lives. Each miss costs one life and every fifth consecutive correct answer restores one lost life. Review shows only attempted cards, with misses first.

Use the mouse, touch or number keys 1–3. The run and notebook stay in browser storage. No account, analytics, generation service or AI API is required. Clearing site data also clears the notebook. Avoid entering participant information.

## Development

Use Node.js 22.12+ and npm. Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).

- `npm test` checks content, deck rules, scoring, replay protection and persistence.
- `npm run build` creates the production build with Next.js App Router.
- `npm start` serves that build locally.

Cards and sources live in `lib/trivia-data.js`. Give each case a stable unique ID, a topic, a reading, a scenario, three choices (best first), an explanation and a follow-up prompt. Choices are shuffled once per run. Fonts are bundled locally via Fontsource.

Built by Isha Kumari.
