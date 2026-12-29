import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, TOPICS, BY_ID } from './trivia-data.js';
import { answer, newRun, loadRun, saveRun, finished, RUN_SIZE } from './game-state.js';

test('every case has a unique ID, three options, a reading and a follow-up', () => {
  assert.equal(BY_ID.size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 3);
    assert.equal(new Set(q.options).size, 3);
    assert.equal(new URL(q.url).protocol, 'https:');
    assert.ok(q.probe && q.question && q.explanation && q.title && q.publisher);
  }
});

test('focused and mixed decks are complete, unique and balanced', () => {
  for (const topic of ['all', ...TOPICS.map(t => t.id)]) {
    for (let i = 0; i < 30; i++) {
      const run = newRun(topic);
      assert.equal(run.order.length, RUN_SIZE);
      assert.equal(new Set(run.order).size, RUN_SIZE);
      const topics = new Set(run.order.map(id => BY_ID.get(id).topic));
      assert.equal(topics.size, topic === 'all' ? TOPICS.length : 1);
      if (topic !== 'all') assert.ok(topics.has(topic));
      for (const choices of run.choices) assert.deepEqual([...choices].sort(), [0,1,2]);
    }
  }
});

test('streak restores a lost life and resets on a miss', () => {
  let run = answer(newRun(), 0, 2);
  for (let i = 1; i <= 5; i++) run = answer(run, i, 0);
  assert.equal(run.lives, 5);
  assert.equal(run.answers[5].bonus, true);
  const next = answer(run, 6, 1);
  assert.equal(next.streak, 0);
  assert.equal(next.best, 5);
  assert.equal(next.correct, 5);
});

test('cannot skip, double count, overfill lives or answer after a loss', () => {
  let run = newRun();
  assert.equal(answer(run, 1, 0), run);
  assert.equal(answer(run, 0, 4), run);
  for (let i = 0; i < 5; i++) run = answer(run, i, 0);
  assert.equal(run.answers[4].bonus, false);
  assert.equal(answer(run, 4, 2), run);
  for (let i = 5; i < 10; i++) run = answer(run, i, 1);
  assert.equal(run.lives, 0);
  assert.ok(finished(run));
  run = newRun();
  for (let i = 0; i < 5; i++) run = answer(run, i, 1);
  assert.equal(answer(run, 5, 0), run);
  assert.equal(run.answers.length, 5);
});

test('saved progress round trips and obsolete IDs are rejected', () => {
  let run = newRun();
  for (let i = 0; i < RUN_SIZE; i++) run = answer(run, i, 0);
  assert.ok(finished(run));
  saveRun(run);
  assert.deepEqual(loadRun(), run);
  saveRun({...run, order: Array(RUN_SIZE).fill('obsolete')});
  assert.equal(loadRun(), null);
});
