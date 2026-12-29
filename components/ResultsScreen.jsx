'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { BY_ID, topicFor } from '../lib/trivia-data';
import { finished, loadRun, newRun, saveRun } from '../lib/game-state';
import { Brand, Icon } from './Art';
import { Notebook, SaveNote, StudyCard } from './Notebook';
import { Confetti, EmptyRun } from './QuestionScreen';

export default function ResultsScreen() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [run, setRun] = useState();
  const [notes, setNotes] = useState(false);
  useEffect(() => {
    const saved = loadRun();
    if (saved && !finished(saved)) router.replace('/play/' + saved.answers.length);
    else setRun(saved);
    window.scrollTo(0, 0);
  }, [router]);
  if (!run) return <EmptyRun ready={run === null} />;

  const lost = !run.lives;
  const count = run.answers.length;
  const review = run.answers.map(({pick}, i) => ({pick, card: BY_ID.get(run.order[i])}))
    .sort((a,b) => Number(!!b.pick) - Number(!!a.pick));
  function replay() {
    saveRun(newRun(run.topic));
    startTransition(() => router.replace('/play/0'));
  }

  return <main className="results wrap">
    <header className="mast"><Link href="/"><Brand /></Link>
      <button onClick={() => setNotes(true)}><Icon name="book" size={18}/> My notes</button>
    </header>
    <div className="deck">
      <section className={'result arrive ' + (lost ? 'peach' : 'lemon')}>
        <div className="eyebrow">{topicFor(run.topic)?.name ?? 'All topics'}</div>
        <h1>{!lost && <Confetti/>}<span aria-hidden="true">{lost ? '😢' : '🥳'}</span> {lost ? 'Game over' : 'Run complete!'}</h1>
        <p>{lost ? 'Out of lives. Take another look at the tricky ones below.' : run.correct === count ? 'A perfect run! Try the follow-up questions out loud.' : 'Go over the ones you missed, then try a new run.'}</p>
        <div className="score">
          <span><b>{run.correct}/{count}</b>Correct</span>
          <span><b>{Math.round(run.correct/count*100)}%</b>Accuracy</span>
          <span><b>{run.best}</b>Best streak</span>
        </div>
        <div className="actions">
          <button className="primary" onClick={replay} disabled={pending}>Play again <Icon name="arrow"/></button>
          <Link className="source" href="/">Change topic</Link>
        </div>
      </section>
      <div className="section-title"><h2>Review your run</h2><span>{count} of {run.order.length} played</span></div>
      {review.map(({card, pick}) => <div className="review" key={card.id}>
        <div><b className={pick ? 'wrong' : ''}>{pick ? 'Missed' : 'Correct'}</b><SaveNote card={card}/></div>
        <StudyCard card={card}>
          {pick !== 0 && <p className="picked">You chose “{card.options[pick]}”</p>}
        </StudyCard>
      </div>)}
    </div>
    {notes && <Notebook onClose={() => setNotes(false)} />}
  </main>;
}
