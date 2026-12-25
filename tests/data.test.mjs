import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(import.meta.dirname, '..');
const data = require(path.join(rootDir, 'js', 'data.js'));

test('TRIVIA_BANK contains 6 sectors with 7 valid questions each', () => {
  const expectedSectors = ['trek', 'milhist', 'weather', 'subnaval', 'scifilit', 'cinema'];
  assert.deepEqual(Object.keys(data.TRIVIA_BANK), expectedSectors);

  for (const sec of expectedSectors) {
    const questions = data.TRIVIA_BANK[sec];
    assert.equal(questions.length, 7, `Sector ${sec} should have 7 questions`);
    for (const [idx, q] of questions.entries()) {
      assert.ok(q.tier >= 1 && q.tier <= 4, `${sec}[${idx}] tier must be 1..4`);
      assert.ok(typeof q.q === 'string' && q.q.trim().length > 10, `${sec}[${idx}] must have question text`);
      assert.ok(Array.isArray(q.opts) && q.opts.length === 4, `${sec}[${idx}] must have 4 options`);
      assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, `${sec}[${idx}] ans must be 0..3`);
      assert.ok(typeof q.explain === 'string' && q.explain.trim().length > 10, `${sec}[${idx}] must have explanation`);
    }
  }
});

test('CHECKPOINT_FRAMES covers all 4 inter-rung trivia gates', () => {
  for (let i = 1; i <= 4; i++) {
    const frame = data.CHECKPOINT_FRAMES[i];
    assert.ok(frame, `Missing checkpoint frame ${i}`);
    assert.ok(frame.title && frame.speaker && frame.intro && frame.passLine && frame.failLine);
  }
});

test('RUNGS defines 5 ordered descent levels', () => {
  assert.equal(data.RUNGS.length, 5);
  data.RUNGS.forEach((rung, idx) => {
    assert.equal(rung.id, idx + 1);
    assert.ok(rung.depth && rung.name);
    assert.equal(rung.marker.length, 2);
  });
});

test('Every hotspot referenced in js/scenes.js exists in CLUE_DB with clean copy', () => {
  const scenesSource = fs.readFileSync(path.join(rootDir, 'js', 'scenes.js'), 'utf8');
  const hotspotMatches = [...scenesSource.matchAll(/renderHotspot\([^,]+,\s*[^,]+,\s*'([^']+)'/g)];
  assert.ok(hotspotMatches.length > 0, 'Expected hotspots in js/scenes.js');

  for (const [, clueId] of hotspotMatches) {
    const clue = data.CLUE_DB[clueId];
    assert.ok(clue, `Hotspot clue '${clueId}' is missing from CLUE_DB`);
    assert.equal(clue.title, clue.title.trim(), `Clue '${clueId}' title should not have leading/trailing whitespace`);
    assert.ok(clue.desc.trim().length > 10);
    assert.ok(clue.note.trim().length > 10);
  }
});

test('All static entry files exist and index.html references modular assets', () => {
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="css/styles.css"'));
  assert.ok(indexHtml.includes('src="js/data.js"'));
  assert.ok(indexHtml.includes('src="js/audio.js"'));
  assert.ok(indexHtml.includes('src="js/scenes.js"'));
  assert.ok(indexHtml.includes('src="js/game.js"'));
  assert.ok(!indexHtml.includes('cdn.tailwindcss.com'), 'Should not rely on Tailwind Play CDN in production');
});
