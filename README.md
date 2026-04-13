# Sticky Patterns

Sticky Patterns is a UX trivia game inspired by the interaction cadence of NutriPlay, but rewritten around product design systems, information architecture, onboarding, accessibility, and design choices drawn from FAANG and top-startup product blogs.

## Links

- Live app: https://ux-trivia-sooty.vercel.app
- GitHub: https://github.com/ishadesigns/ux-trivia

## Stack

- Next.js App Router
- React 19
- Plain CSS with rotating sticky-note color themes
- Client-side local storage for game state

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

Production deployment currently lives at:

- https://ux-trivia-sooty.vercel.app

```bash
npx vercel
```

For a production deployment:

```bash
npx vercel --prod
```

## Game behavior

- 5 sticky-note lives at the start of each run
- Lose 1 life on a wrong answer
- Earn 1 life back for every streak of 5 correct answers in a row
- Each trivia card uses a different sticky-note-inspired color palette
- Session state persists in `localStorage` so an in-progress run can be resumed
