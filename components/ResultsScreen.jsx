'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { QUESTIONS } from '../lib/trivia-data';
import { clearSession, createSession, getAccuracy, loadSession } from '../lib/game-state';
import { getThemeForStep } from '../lib/themes';

function getPersona(accuracy) {
  if (accuracy >= 90) {
    return 'Systems thinker';
  }
  if (accuracy >= 75) {
    return 'Pattern spotter';
  }
  if (accuracy >= 60) {
    return 'Flow fixer';
  }
  return 'Curious wireframer';
}

export default function ResultsScreen() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [session, setSession] = useState(null);
  const finalTheme = useMemo(() => getThemeForStep(7), []);

  useEffect(() => {
    setSession(loadSession());
  }, []);

  if (!session) {
    return (
      <main className="screen-shell" style={finalTheme.style}>
        <div className="empty-state">
          <h1>No completed run found.</h1>
          <p>Start a deck to generate results and source rollups.</p>
          <Link href="/" className="primary-button">
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  const accuracy = getAccuracy(session);
  const attempts = Object.keys(session.answers ?? {}).length;
  const missed = attempts - session.correctCount;
  const remaining = session.order.length - attempts;
  const persona = getPersona(accuracy);
  const coveredCompanies = Array.from(
    new Set(
      session.order
        .map((questionId) => QUESTIONS.find((item) => item.id === questionId)?.company)
        .filter(Boolean)
    )
  );

  return (
    <main className="screen-shell" style={finalTheme.style}>
      <div className="backdrop-grid" />
      <section className="results-card animate-lift">
        <div className="eyebrow">Run Complete</div>
        <h1>{persona}</h1>
        <p className="results-body">
          You finished with {session.correctCount} correct answers, {missed} misses, and {session.lives}{' '}
          sticky-note lives left.
          {remaining > 0 ? ` ${remaining} cards were left in the deck when the run ended.` : ''}
        </p>

        <div className="results-stats">
          <div className="result-stat">
            <span>Accuracy</span>
            <strong>{accuracy}%</strong>
          </div>
          <div className="result-stat">
            <span>Best streak</span>
            <strong>{session.bestStreak}</strong>
          </div>
          <div className="result-stat">
            <span>Attempted</span>
            <strong>{attempts}</strong>
          </div>
        </div>

        <div className="coverage-panel">
          <h2>Covered sources</h2>
          <div className="topic-list">
            {coveredCompanies.map((company) => (
              <span key={company} className="topic-chip">
                {company}
              </span>
            ))}
          </div>
        </div>

        <div className="results-actions">
          <button
            className="primary-button"
            disabled={isPending}
            onClick={() => {
              clearSession();
              createSession();
              startTransition(() => {
                router.push('/play/0');
              });
            }}
          >
            {isPending ? 'Reloading...' : 'Play again'}
          </button>
          <button
            className="secondary-button"
            onClick={() => {
              clearSession();
              router.push('/');
            }}
          >
            Back home
          </button>
        </div>

        <div className="source-list">
          {session.order.slice(0, 5).map((questionId) => {
            const question = QUESTIONS.find((item) => item.id === questionId);
            if (!question) {
              return null;
            }

            return (
              <a key={question.id} href={question.sourceUrl} target="_blank" rel="noreferrer" className="source-link">
                {question.company}: {question.sourceTitle}
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
