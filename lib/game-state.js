import { QUESTIONS } from './trivia-data';

const STORAGE_KEY = 'sticky-patterns-session';
const MAX_LIVES = 5;

function shuffle(items) {
  const clone = [...items];

  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }

  return clone;
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function createSession() {
  const order = shuffle(QUESTIONS.map((question) => question.id));
  const session = {
    order,
    answers: {},
    currentStep: 0,
    lives: MAX_LIVES,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    finished: false,
    finishedReason: null,
    createdAt: new Date().toISOString()
  };

  saveSession(session);
  return session;
}

export function loadSession() {
  if (!canUseStorage()) {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function saveSession(session) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function getQuestionAtStep(session, step) {
  const questionId = session?.order?.[step];
  return QUESTIONS.find((question) => question.id === questionId) ?? null;
}

export function getAccuracy(session) {
  if (!session) {
    return 0;
  }

  const attempts = Object.keys(session.answers ?? {}).length;
  if (!attempts) {
    return 0;
  }

  return Math.round((session.correctCount / attempts) * 100);
}

export function answerQuestion(session, step, selectedIndex) {
  const question = getQuestionAtStep(session, step);
  if (!question) {
    return {
      session,
      isCorrect: false,
      bonusLifeAwarded: false
    };
  }

  if (session.answers[question.id]) {
    return {
      session,
      isCorrect: session.answers[question.id].isCorrect,
      bonusLifeAwarded: session.answers[question.id].bonusLifeAwarded
    };
  }

  const isCorrect = selectedIndex === question.correctIndex;
  let streak = isCorrect ? session.streak + 1 : 0;
  let lives = isCorrect ? session.lives : Math.max(0, session.lives - 1);
  let bonusLifeAwarded = false;

  if (isCorrect && streak > 0 && streak % 5 === 0) {
    lives = Math.min(MAX_LIVES, lives + 1);
    bonusLifeAwarded = true;
  }

  const updatedSession = {
    ...session,
    answers: {
      ...session.answers,
      [question.id]: {
        selectedIndex,
        isCorrect,
        bonusLifeAwarded
      }
    },
    currentStep: step + 1,
    streak,
    bestStreak: Math.max(session.bestStreak, streak),
    lives,
    correctCount: isCorrect ? session.correctCount + 1 : session.correctCount
  };

  if (lives === 0) {
    updatedSession.finished = true;
    updatedSession.finishedReason = 'out-of-lives';
  }

  if (step + 1 >= session.order.length) {
    updatedSession.finished = true;
    updatedSession.finishedReason = updatedSession.finishedReason ?? 'completed';
  }

  saveSession(updatedSession);

  return {
    session: updatedSession,
    isCorrect,
    bonusLifeAwarded
  };
}
