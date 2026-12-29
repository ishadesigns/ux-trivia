'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { BY_ID, topicFor } from '../lib/trivia-data';
import { answer, finished, loadRun, saveRun } from '../lib/game-state';
import { paperFor } from '../lib/themes';
import { Brand, Icon } from './Art';
import { SaveNote, Source } from './Notebook';
import StickyLives from './StickyLives';

export function Confetti() {
  return <span aria-hidden="true" className="confetti">{Array.from({length: 18}, (_, i) =>
    <i key={i} style={{'--angle': (i * 20) + 'deg', '--radius': (42 + i % 5 * 10) + 'px', '--delay': (i % 3 * 0.05) + 's'}} />
  )}</span>;
}

export function EmptyRun({ ready }) {
  return <main className="empty center" role="status">{ready ? <>
    <h1>Ready for a run?</h1><Link className="primary" href="/">Choose a topic <Icon name="arrow" /></Link>
  </> : <Brand />}</main>;
}

export default function QuestionScreen({ step }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [run, setRun] = useState();
  const [celebrate, setCelebrate] = useState(false);
  const panel = useRef(null);
  const heading = useRef(null);
  const feedback = useRef(null);
  const result = run?.answers[step];
  const end = run && finished(run);

  useEffect(() => {
    const next = loadRun();
    if (next && (step < 0 || step > next.answers.length || step >= next.order.length)) {
      router.replace(finished(next) ? '/results' : '/play/' + next.answers.length);
      return;
    }
    setRun(next);
    window.scrollTo(0, 0);
  }, [step, router]);

  useEffect(() => {
    if (!run) return;
    const focus = result ? feedback : heading;
    focus.current?.focus({ preventScroll: true });
    if (result && panel.current?.getBoundingClientRect().bottom > window.innerHeight) {
      panel.current.scrollIntoView({ block: 'end' });
    }
  }, [run, result]);

  function choose(pick) {
    if (!run || result || pending) return;
    const updated = answer(run, step, pick);
    saveRun(updated);
    setCelebrate(pick === 0);
    setRun(updated);
  }

  useEffect(() => {
    if (!run || result) return;
    function shortcut(e) {
      if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat && /^[123]$/.test(e.key)) {
        choose(run.choices[step][Number(e.key) - 1]);
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  });

  if (!run) return <EmptyRun ready={run === null} />;
  const card = BY_ID.get(run.order[step]);
  const right = result?.pick === 0;
  const lost = run.lives === 0;
  const total = run.order.length;
  const go = () => startTransition(() => router.replace(end ? '/results' : '/play/' + (step + 1)));

  return <main className={'play ' + paperFor(step)}>
    <header className="mast wrap">
      <Link href="/"><Brand /></Link>
      <Link href="/" className="exit">{end ? 'Home' : 'Save & exit'} <Icon name="close" size={17} /></Link>
    </header>
    <div className="deck">
      <div className="game-line">
        <b>Card {step + 1} <span>of {total}</span></b>
        <StickyLives lives={run.lives} streak={run.streak} />
      </div>
      <div className="progress" aria-hidden="true">
        {run.order.map((id, i) => <span className={run.answers[i] ? (run.answers[i].pick === 0 ? 'hit' : 'miss') : step === i ? 'current' : ''} key={id} />)}
      </div>
      <article className="question arrive" ref={panel}>
        <div className="paper">
          <div className="category"><Icon name={topicFor(card.topic).icon} size={19}/>{topicFor(card.topic).name}</div>
          <h1 ref={heading} tabIndex="-1">{card.question}</h1>
        </div>
        {!result ? <div className="choices">
          {run.choices[step].map((pick, i) =>
            <button key={pick} onClick={() => choose(pick)} aria-keyshortcuts={String(i+1)}><span>{i+1}</span>{card.options[pick]}</button>)}
        </div> : <div className="feedback">
          <div className="verdict">
            <h2 tabIndex="-1" ref={feedback}>
              {celebrate && <Confetti />}
              <span aria-hidden="true">{right ? '🎉' : lost ? '😢' : '😕'}</span>
              {lost ? 'Game over' : result.bonus ? 'Correct! +1 life' : right ? 'That’s right!' : 'Not quite'}
            </h2>
            <SaveNote key={card.id} card={card}/>
          </div>
          {!right && <p className="picked">You chose “{card.options[result.pick]}”</p>}
          <p className="answer"><Icon name="check" size={18}/>{card.options[0]}</p>
          <p className="reason">{card.explanation}</p>
          <div className="next-row">
            <div><Source card={card}/><small>{card.publisher}</small></div>
            <button className="primary" disabled={pending} onClick={go}>{end ? 'See results' : 'Next card'}<Icon name="arrow" size={19}/></button>
          </div>
        </div>}
      </article>
      {!result && <p className="hint">Pick the best next move <span>·</span> {run.correct} correct</p>}
    </div>
  </main>;
}
