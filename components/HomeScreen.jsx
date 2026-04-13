'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { APP_NAME, APP_TAGLINE, TOPICS } from '../lib/trivia-data';
import { clearSession, createSession, loadSession } from '../lib/game-state';
import { getThemeForStep } from '../lib/themes';

function StatPill({ label, value }) {
  return (
    <div className="stat-pill">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [savedSession, setSavedSession] = useState(null);
  const launchTheme = useMemo(() => getThemeForStep(0), []);

  useEffect(() => {
    setSavedSession(loadSession());
  }, []);

  const answeredCount = savedSession ? Object.keys(savedSession.answers).length : 0;
  const totalCount = savedSession?.order?.length ?? 0;
  const hasActiveRun = savedSession && !savedSession.finished && answeredCount < totalCount;

  const startFresh = () => {
    clearSession();
    const session = createSession();
    setSavedSession(session);
    startTransition(() => {
      router.push('/play/0');
    });
  };

  const resumeRun = () => {
    if (!savedSession) {
      startFresh();
      return;
    }

    startTransition(() => {
      router.push(`/play/${savedSession.currentStep}`);
    });
  };

  return (
    <main className="screen-shell" style={launchTheme.style}>
      <div className="backdrop-grid" />
      <div className="floating-note note-a" />
      <div className="floating-note note-b" />
      <div className="floating-note note-c" />

      <section className="hero-card">
        <div className="hero-copy">
          <div className="eyebrow">UX Trivia Deck</div>
          <h1>{APP_NAME}</h1>
          <p className="hero-tagline">{APP_TAGLINE}</p>
          <p className="hero-body">
            Inspired by the fast, playful cadence of NutriPlay, but rebuilt for product teams:
            design systems, navigation choices, onboarding, interaction patterns, and IA lessons
            pulled from FAANG and top-startup product blogs.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={startFresh} disabled={isPending}>
              {isPending ? 'Shuffling notes...' : 'Start a New Run'}
            </button>
            {hasActiveRun ? (
              <button className="secondary-button" onClick={resumeRun} disabled={isPending}>
                Resume at card {savedSession.currentStep + 1}
              </button>
            ) : null}
          </div>

          <div className="stats-row">
            <StatPill label="Questions" value="14" />
            <StatPill label="Lives" value="5 🗒️" />
            <StatPill label="Bonus" value="+1 every 5 streak" />
          </div>
        </div>

        <div className="hero-stack">
          <div className="stack-card stack-one">
            <span className="stack-kicker">Pattern</span>
            <strong>Progressive disclosure</strong>
            <small>Reduce early cognitive load</small>
          </div>
          <div className="stack-card stack-two">
            <span className="stack-kicker">IA</span>
            <strong>Clear labels beat clever labels</strong>
            <small>Recognition should outrun recall</small>
          </div>
          <div className="stack-card stack-three">
            <span className="stack-kicker">System</span>
            <strong>Reuse wins</strong>
            <small>Consistency compounds across screens</small>
          </div>
        </div>
      </section>

      <section className="info-panel">
        <div>
          <h2>What’s inside</h2>
          <p>
            Each question lives on its own color-shifting page, with sticky-note palettes cycling as
            you move through the deck.
          </p>
        </div>
        <div className="topic-list">
          {TOPICS.map((topic) => (
            <span key={topic} className="topic-chip">
              {topic}
            </span>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <span>Built with Next.js for straightforward Vercel deployment.</span>
        <Link href="https://nutri-play.vercel.app" target="_blank" rel="noreferrer">
          Concept reference
        </Link>
      </footer>
    </main>
  );
}
