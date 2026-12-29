import { BY_ID, QUESTIONS, TOPICS, topicFor } from './trivia-data.js';

export const MAX_LIVES = 5;
export const RUN_SIZE = 10;
const RUN_KEY = 'sticky-patterns-run-v2';
const NOTES_KEY = 'sticky-patterns-notes-v1';

// Still let someone play in a tab where persistent storage is unavailable.
const memory = new Map();
const temporary = new Set();
function read(key) {
  if (temporary.has(key)) return memory.get(key);
  try {
    return JSON.parse(window.localStorage.getItem(key));
  } catch {
    return memory.get(key);
  }
}
function write(key, value) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    temporary.delete(key);
    return true;
  } catch {
    temporary.add(key);
    return false;
  }
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function newRun(topic = 'all') {
  const draw = (id, n) => shuffle(QUESTIONS.filter(q => q.topic === id)).slice(0, n);
  // Two AI research, two human + AI, two evals, two field, one systems, one strategy.
  const cards = topic === 'all'
    ? shuffle(TOPICS.flatMap(t => draw(t.id, ['systems', 'strategy'].includes(t.id) ? 1 : 2)))
    : draw(topic, RUN_SIZE);
  return {
    topic,
    order: cards.map(q => q.id),
    choices: cards.map(q => shuffle(q.options.map((_, index) => index))),
    answers: [], lives: MAX_LIVES, streak: 0, best: 0, correct: 0
  };
}

export function saveRun(run) { return write(RUN_KEY, run); }
export function loadRun() {
  const run = read(RUN_KEY);
  if (!run || (run.topic !== 'all' && !topicFor(run.topic)) ||
    !Array.isArray(run.order) || run.order.length !== RUN_SIZE ||
    !run.order.every(id => BY_ID.has(id)) || !Array.isArray(run.choices) ||
    run.choices.length !== RUN_SIZE || !run.choices.every(a => Array.isArray(a) && [...a].sort().join() === '0,1,2') ||
    !Array.isArray(run.answers) || run.answers.length > RUN_SIZE ||
    !run.answers.every(a => [0,1,2].includes(a?.pick))) return null;
  return run;
}

export function finished(run) {
  return run.lives === 0 || run.answers.length === run.order.length;
}

export function answer(run, step, pick) {
  if (finished(run) || step !== run.answers.length || !run.choices[step].includes(pick)) return run;
  const right = pick === 0;
  const streak = right ? run.streak + 1 : 0;
  const bonus = right && streak % 5 === 0 && run.lives < MAX_LIVES;
  return {
    ...run,
    answers: [...run.answers, { pick, bonus }],
    lives: run.lives + Number(bonus) - Number(!right),
    streak, best: Math.max(run.best, streak), correct: run.correct + Number(right)
  };
}

export function loadNotes() {
  return Object.fromEntries(Object.entries(read(NOTES_KEY) || {})
    .filter(([id, note]) => BY_ID.has(id) && typeof note === 'string'));
}

export function saveNotes(notes) { return write(NOTES_KEY, notes); }
