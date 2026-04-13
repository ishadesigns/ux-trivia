'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import StickyLives from './StickyLives';
import {
  answerQuestion,
  clearSession,
  getAccuracy,
  getQuestionAtStep,
  loadSession
} from '../lib/game-state';
import { getThemeForStep } from '../lib/themes';

function StatCard({ label, value }) {
  return (
    <div className="mini-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function QuestionScreen({ step }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [session, setSession] = useState(null);
  const [answerState, setAnswerState] = useState(null);
  const theme = useMemo(() => getThemeForStep(step), [step]);

  useEffect(() => {
    const nextSession = loadSession();
    setSession(nextSession);
  }, [step]);

  useEffect(() => {
    if (!session || session.finished) {
      return;
    }

    if (step > session.currentStep) {
      router.replace(`/play/${session.currentStep}`);
    }
  }, [router, session, step]);

  const currentQuestion = session ? getQuestionAtStep(session, step) : null;
  const answered =
    currentQuestion && session?.answers ? session.answers[currentQuestion.id] ?? null : null;
  const accuracy = session ? getAccuracy(session) : 0;

  const handleAnswer = (selectedIndex) => {
    if (!session || !currentQuestion || answered) {
      return;
    }

    const result = answerQuestion(session, step, selectedIndex);
    setSession(result.session);
    setAnswerState(result);
  };

  const handleContinue = () => {
    if (!session || !currentQuestion) {
      return;
    }

    const nextStep = step + 1;
    const total = session.order.length;
    const freshSession = loadSession();

    if (!freshSession) {
      startTransition(() => {
        router.push('/');
      });
      return;
    }

    if (freshSession.finished || nextStep >= total) {
      startTransition(() => {
        router.push('/results');
      });
      return;
    }

    startTransition(() => {
      router.push(`/play/${nextStep}`);
    });
  };

  if (!session || !currentQuestion) {
    return (
      <main className="screen-shell" style={theme.style}>
        <div className="empty-state">
          <h1>There isn’t an active trivia run.</h1>
          <p>Start a new deck to generate your question order and sticky-note lives.</p>
          <Link href="/" className="primary-button">
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  const selectedIndex = answered?.selectedIndex ?? null;
  const isLocked = Boolean(answered);
  const result = answerState ?? {
    isCorrect: answered?.isCorrect,
    bonusLifeAwarded: answered?.bonusLifeAwarded
  };

  return (
    <main className="screen-shell" style={theme.style}>
      <div className="backdrop-grid" />
      <div className="question-header">
        <Link href="/" className="back-link">
          Sticky Patterns
        </Link>
        <button
          className="ghost-button"
          onClick={() => {
            clearSession();
            router.push('/');
          }}
        >
          Reset run
        </button>
      </div>

      <section className="question-shell">
        <div className="status-bar">
          <StickyLives lives={session.lives} streak={session.streak} />
          <div className="status-stats">
            <StatCard label="Score" value={session.correctCount} />
            <StatCard label="Accuracy" value={`${accuracy}%`} />
            <StatCard label="Card" value={`${step + 1}/${session.order.length}`} />
          </div>
        </div>

        <article className="question-card animate-lift">
          <div className="question-meta">
            <span className="meta-chip">{currentQuestion.category}</span>
            <span className="meta-chip">{currentQuestion.company}</span>
            <span className="meta-chip">{currentQuestion.difficulty}</span>
          </div>

          <h1>{currentQuestion.question}</h1>
          <p className="question-prompt">
            Pick the best answer based on product and design decisions described by the source.
          </p>

          <div className="options-grid">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctIndex;
              const isSelected = index === selectedIndex;
              const className = [
                'option-card',
                isLocked && isCorrect ? 'option-card-correct' : '',
                isLocked && isSelected && !isCorrect ? 'option-card-wrong' : ''
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={option}
                  className={className}
                  disabled={isLocked}
                  onClick={() => handleAnswer(index)}
                >
                  <span className="option-index">{String.fromCharCode(65 + index)}</span>
                  <span className="option-copy">{option}</span>
                  {isLocked && isCorrect ? <span className="option-mark">✓</span> : null}
                  {isLocked && isSelected && !isCorrect ? <span className="option-mark">✕</span> : null}
                </button>
              );
            })}
          </div>

          {isLocked ? (
            <div className="answer-panel">
              <div className={result.isCorrect ? 'answer-banner answer-good' : 'answer-banner answer-bad'}>
                {result.isCorrect ? 'Correct call.' : 'Not quite.'}
                {result.bonusLifeAwarded ? ' You earned a bonus 🗒️.' : ''}
              </div>

              <div className="answer-copy">
                <h2>Why this matters</h2>
                <p>{currentQuestion.explanation}</p>
              </div>

              <div className="answer-copy">
                <h2>Source note</h2>
                <p>{currentQuestion.sourceNote}</p>
              </div>

              <div className="source-row">
                <a href={currentQuestion.sourceUrl} target="_blank" rel="noreferrer">
                  Read source
                </a>
                <button className="primary-button small-button" onClick={handleContinue} disabled={isPending}>
                  {session.finished || step + 1 >= session.order.length ? 'See results' : 'Next card'}
                </button>
              </div>
            </div>
          ) : null}
        </article>
      </section>
    </main>
  );
}
