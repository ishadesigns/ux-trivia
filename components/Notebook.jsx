'use client';

import { useEffect, useRef, useState } from 'react';
import { BY_ID, topicFor } from '../lib/trivia-data';
import { loadNotes, saveNotes } from '../lib/game-state';
import { Icon } from './Art';

export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose}
    onClick={event => { if (event.target === ref.current) onClose(); }}>
    <div className="modal-body">
      <div className="modal-heading"><h2 id="dialog-title">{title}</h2>
        <button className="icon-button" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>;
}

export function Source({ card, full = false }) {
  return <a className="source" target="_blank" rel="noopener noreferrer" href={card.url}
    title={card.title} aria-label={'Read source in a new tab. ' + card.publisher + ' — ' + card.title}>
    {full ? card.publisher + ' · ' + card.title : 'Read source'} <Icon name="up" size={16} />
  </a>;
}

export function StudyCard({ card, children, open = false }) {
  const topic = topicFor(card.topic);
  return <details className={'study ' + topic.color} open={open}>
    <summary><span>{card.question}</span><Icon name="down" size={18} /></summary>
    <p><b>{card.options[0]}</b></p><p>{card.explanation}</p>
    <p className="probe"><b>Talk it through</b> {card.probe}</p>
    <Source card={card} full />{children}
  </details>;
}

export function Notebook({ card, onClose, onSave }) {
  const [notes, setNotes] = useState(loadNotes);
  const [persisted, setPersisted] = useState(true);
  const [removeId, setRemoveId] = useState(null);
  const ids = card ? [card.id] : Object.keys(notes).reverse();

  function update(next) {
    setNotes(next);
    setPersisted(saveNotes(next));
    window.dispatchEvent(new Event('notes-changed'));
    onSave?.(next);
  }
  function remove(id) {
    const next = { ...notes };
    delete next[id];
    update(next);
    setRemoveId(null);
    if (card) onClose();
  }
  return <Dialog title={card ? 'Your note' : 'My notes'} onClose={onClose}>
    {ids.length === 0 ? <div className="empty">
      <Icon name="book" size={34} /><h3>Save a card for later</h3>
      <p>Choose “Save note” after any answer to keep the card, add your own thoughts and practice the follow-up question.</p>
    </div> : <>
      <p className="subtle" role="status">{persisted ? 'Saved on this device. Keep participant details out of your notes.' : 'Storage unavailable. Notes will only last for this tab.'}</p>
      {ids.map(id => <StudyCard key={id} card={BY_ID.get(id)} open={!!card || ids.length === 1}>
        <label className="editor">My take
          <textarea rows="3" value={notes[id] ?? ''} placeholder="What would you say in an interview?"
            onChange={e => update({ ...notes, [id]: e.target.value })} />
        </label>
        {removeId === id ? <div className="confirm">Remove this card and your writing?
          <button onClick={() => setRemoveId(null)}>Keep</button>
          <button onClick={() => remove(id)}>Remove</button>
        </div> : <button className="remove" onClick={() => setRemoveId(id)}>Remove note</button>}
      </StudyCard>)}
    </>}
  </Dialog>;
}

export function SaveNote({ card }) {
  const [saved, setSaved] = useState(false);
  const [editing, setEditing] = useState(false);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(card.id in loadNotes());
    sync();
    window.addEventListener('notes-changed', sync);
    return () => window.removeEventListener('notes-changed', sync);
  }, [card.id]);

  function keep() {
    if (saved) return setEditing(true);
    setTemporary(!saveNotes({ ...loadNotes(), [card.id]: '' }));
    setSaved(true);
  }
  return <>
    <button className="save-note" onClick={keep}>
      <Icon name="book" filled={saved} size={17} />
      {saved ? (temporary ? 'Edit in tab' : 'Edit note') : 'Save note'}
    </button>
    {editing && <Notebook card={card} onClose={() => setEditing(false)} onSave={notes => setSaved(card.id in notes)} />}
  </>;
}
