'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { QUESTIONS, TOPICS, topicFor } from '../lib/trivia-data';
import { finished, loadRun, newRun, RUN_SIZE, saveRun } from '../lib/game-state';
import { Brand, Desk, Icon } from './Art';
import { Dialog, Notebook } from './Notebook';

const mixed = { id: 'all', name: 'All topics', color: 'lemon', icon: 'mix', detail: 'A shuffled mix from every topic.' };

function Topic({ item, selected, onClick }) {
  return <button className={'topic ' + item.color} aria-pressed={selected} onClick={onClick}>
    <span className="sticker"><Icon name={item.icon} size={23}/></span>
    <span><b>{item.name}</b><small>{item.detail}</small></span>
    <Icon name={selected ? 'check' : 'arrow'} size={18} />
  </button>;
}

function Copyright() {
  const [year, setYear] = useState(null);
  useEffect(() => {
    const tick = () => setYear(new Date().getFullYear());
    tick();
    const timer = setInterval(tick, 60000);
    return () => clearInterval(timer);
  }, []);
  return <span>© {year} Isha Kumari</span>;
}

export default function HomeScreen() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [modal, setModal] = useState('');
  const [topic, setTopic] = useState(mixed);
  const [run, setRun] = useState(null);
  useEffect(() => {
    const refresh = () => setRun(loadRun());
    refresh();
    window.addEventListener('pageshow', refresh);
    return () => window.removeEventListener('pageshow', refresh);
  }, []);

  function launch(item) {
    saveRun(newRun(item.id));
    startTransition(() => router.push('/play/0'));
  }
  function close() { setModal(''); }
  const active = run && !finished(run);
  return <main className="home wrap">
    <header className="mast"><Brand />
      <nav>
        <button onClick={() => setModal('help')}><Icon name="help" size={18} /> How to play</button>
        <button onClick={() => setModal('notes')}><Icon name="book" size={18} /> My notes</button>
      </nav>
    </header>
    <section className="hero">
      <div className="intro">
        <div className="eyebrow"><span className="label-dot" /> UX research trivia</div>
        <h1>Make research <span>stick.<svg viewBox="0 0 180 20" aria-hidden="true">
          <path d="M4 14Q79 0 174 10Q96 6 41 17" stroke="#f4be22" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </svg></span></h1>
        <p>When would you trust an AI summary? What would you ask next? Practice real UX research decisions, one card at a time.</p>
        <div className="launch">
          <button className="select-topic" aria-haspopup="dialog" onClick={() => setModal('topics')}>
            <Icon name={topic.icon} size={19}/>{topic.name}<Icon name="down" size={16} />
          </button>
          <button className="primary" disabled={pending} onClick={() => launch(topic)}>
            {pending ? 'Shuffling…' : 'Start a new run'} <Icon name="arrow" />
          </button>
        </div>
        <div className="rules">
          <span><Icon name="stack" size={16} />{RUN_SIZE} cards</span>
          <span><Icon name="heart" size={16} />5 lives</span>
          <span><Icon name="fire" size={16} />5 in a row earns a life</span>
        </div>
        {active && <Link className="resume" href={'/play/' + run.answers.length}>
          Resume {topicFor(run.topic)?.name ?? 'all topics'} · Card {run.answers.length + 1} of {RUN_SIZE} <Icon name="arrow" size={16}/>
        </Link>}
        {run && finished(run) && <Link className="resume" href="/results">Review last run <Icon name="arrow" size={16}/></Link>}
      </div>
      <Desk />
    </section>
    <section className="inside">
      <div className="section-title"><h2>What’s inside</h2><span>{QUESTIONS.length} cards across {TOPICS.length} topics</span></div>
      <div className="topics">
        {TOPICS.map(item => <Topic key={item.id} item={item} selected={topic.id === item.id}
          onClick={() => { setTopic(item); setModal('focus'); }} />)}
      </div>
    </section>
    <section className="story">
      <h2>Why sticky notes?</h2>
      <div><p>I think better with a pen in my hand. After an interview, I like to give each observation its own sticky note. Moving two of them next to each other can change the whole story. That’s often how I figure out what to write.</p>
      <p>I built Sticky Patterns to bring that part of my research process online. When I learn something new, I turn it into a decision I can practice. I hope you’ll add your own notes, too.</p>
      <span className="hand">— Isha</span></div>
    </section>
    <footer><Copyright /><a href="https://github.com/ishadesigns/ux-trivia" target="_blank" rel="noreferrer">GitHub <Icon name="up" size={15}/></a></footer>

    {modal === 'topics' && <Dialog title="Choose a topic" onClose={close}>
      <div className="picker">{[mixed, ...TOPICS].map(item =>
        <Topic key={item.id} item={item} selected={topic.id === item.id} onClick={() => { setTopic(item); close(); }} />
      )}</div>
    </Dialog>}
    {modal === 'focus' && <Dialog title={topic.name} onClose={close}>
      <p>{topic.detail}</p>
      <p className="subtle">10 shuffled scenarios · 5 lives</p>
      <button className="primary" disabled={pending} onClick={() => launch(topic)}>Start a new run <Icon name="arrow" /></button>
    </Dialog>}
    {modal === 'help' && <Dialog title="How to play" onClose={close}>
      <ol className="steps">
        <li><b>Pick a topic or mix all six.</b> Each run has ten cards. Starting a new run replaces your last one.</li>
        <li><b>Choose the best next move.</b> Tap an answer or press 1, 2 or 3. Each miss costs a life. Five correct in a row restores one, up to five.</li>
        <li><b>Check the reasoning.</b> Each practice scenario links to a reading. Save a card, then choose Edit note to add your take.</li>
        <li><b>Review your run.</b> Finish the deck or run out of lives to see your answers and practice follow-up questions.</li>
      </ol>
      <button className="primary" onClick={close}>Got it <Icon name="check"/></button>
    </Dialog>}
    {modal === 'notes' && <Notebook onClose={close}/>}
  </main>;
}
