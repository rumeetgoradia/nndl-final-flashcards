import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { filterCards, readPriorities, savePriorities, togglePriority, nextAfterRemoval, shuffle, STORAGE_KEY } from '../deck.js';
import { MATH_PATTERN, parseRichText, plainText, safeUrl } from '../rich-text.js';
const cards = JSON.parse(fs.readFileSync(new URL('../cards.json', import.meta.url)));
const inventory = fs.readFileSync(new URL('../docs/inventory.md', import.meta.url), 'utf8');
const katexScope = {}; vm.runInNewContext(fs.readFileSync(new URL('../vendor/katex/katex.min.js', import.meta.url), 'utf8'), katexScope);
const ids = new Set(cards.map(c => c.id));
test('all 174 inventory IDs have finished card content', () => {
  const expected = [...inventory.matchAll(/^- \*\*(L\d{2}-\d{2}) ·/gm)].map(m => m[1]);
  assert.equal(cards.length, 174); assert.equal(ids.size, 174);
  assert.deepEqual(cards.map(c => c.id), expected);
  for (const c of cards) { assert.ok(c.question.length > 10); assert.ok(c.answer.length > 30); assert.ok(c.source); if (c.type === 'Calculate') { assert.ok(c.setup, c.id); assert.ok(c.hint, c.id); } }
});
test('every practice subpart is represented in the inventory crosswalk', () => {
  const rows = [...inventory.matchAll(/^\| (\d+[a-z]) \|/gm)].map(m => m[1]);
  assert.equal(rows.length, 32); assert.equal(new Set(rows).size, 32);
  const counts = [4,3,4,2,4,3,3,3,3,3];
  const alignments = new Set(cards.flatMap(c => c.practice));
  counts.forEach((n,i) => { for (let j=0;j<n;j++) assert.ok(alignments.has(`${i+1}${String.fromCharCode(97+j)}`), `${i+1}${String.fromCharCode(97+j)}`); });
});
test('all math is syntactically valid KaTeX', () => {
  for (const c of cards) for (const text of [c.question,c.answer,c.setup || '',c.hint || '',c.context || '',...(c.steps || [])]) {
    const equations = [...text.matchAll(MATH_PATTERN)];
    for (const match of equations) assert.doesNotThrow(() => katexScope.katex.renderToString(match[1] ?? match[2] ?? match[3] ?? match[4], {throwOnError:true,trust:false}), c.id);
    assert.equal((text.match(/\$/g)||[]).length % 2, 0, c.id);
  }
});
test('rich text preserves math inside emphasis and lists without parsing formula underscores', () => {
  const blocks = parseRichText('**Given:** $Q,K$\n\n- First $h_t$\n- Second *value*\n\n$$QK^\\top\\nV$$');
  assert.equal(blocks[0].children[0].type,'strong');
  assert.equal(blocks[1].type,'list');
  assert.equal(blocks[1].items[0][1].value,'h_t');
  assert.equal(blocks[2].children[0].display,true);
  assert.deepEqual(parseRichText('\\(x_1\\) and \\[x_2\\]')[0].children.filter(n=>n.type==='math').map(n=>n.display),[false,true]);
});
test('rich text treats raw HTML as text and rejects executable link/image URLs', () => {
  assert.equal(parseRichText('<img src=x onerror=alert(1)>')[0].children[0].type,'text');
  for (const url of ['javascript:alert','data:text/html,test','file:///etc/passwd']) assert.equal(safeUrl(url),null);
  assert.equal(safeUrl('assets/vae-forward.svg'),'assets/vae-forward.svg');
  assert.equal(parseRichText('![Diagram](assets/vae-forward.svg)')[0].children[0].type,'image');
});
test('native jump labels and search have readable math without authoring delimiters', () => {
  assert.equal(plainText('**Shapes:** $\\phi(Q)$ and $n\\times d$'),'Shapes: φ(Q) and n× d');
  assert.ok(filterCards(cards,{query:'φ(Q)'}).some(c=>c.id==='L13-02'));
});
test('all authored image assets exist and all displayed fields keep math inside delimiters', () => {
  for (const c of cards) for (const text of [c.question,c.answer,c.setup || '',c.hint || '',c.context || '',...(c.steps || [])]) {
    for (const m of text.matchAll(/!\[[^\]]*\]\((assets\/[^)]+)\)/g)) assert.ok(fs.existsSync(new URL('../'+m[1],import.meta.url)),c.id);
    const prose = text.replace(MATH_PATTERN,'');
    assert.ok(!/[₀-₉ᵀ²μσελφ×]|\bO\([^)]+\)/.test(prose),c.id+': '+prose);
  }
});
test('drawing cards have diagram implementations', () => {
  const source = fs.readFileSync(new URL('../diagrams.js', import.meta.url),'utf8');
  for (const c of cards.filter(c => c.type === 'Draw')) { assert.ok(c.diagram, c.id); assert.ok(source.includes(`'${c.diagram}'`), c.id); }
});
test('filters combine lecture, type, search, and priority', () => {
  const priorities = new Set(['L10-20','L15-07']);
  assert.deepEqual(filterCards(cards,{lecture:'10',type:'Calculate',query:'zero input',onlyPriority:true},priorities).map(c=>c.id),['L10-20']);
  assert.equal(filterCards(cards,{query:'impossible-word-xyz'}).length,0);
});
test('practice filter matches whole question numbers and combines with other filters', () => {
  const q1 = filterCards(cards, {practice:'1'});
  assert.ok(q1.length > 0);
  assert.ok(q1.every(c => c.practice.some(ref => /^1[a-d]$/.test(ref))));
  assert.ok(!q1.some(c => c.practice.includes('10a')));
  assert.deepEqual(filterCards(cards,{practice:'4',lecture:'16',query:'L16-25'}).map(c=>c.id),['L16-25']);
  assert.equal(filterCards(cards,{practice:'4',lecture:'10'}).length,0);
});
test('search includes supporting context and stable card IDs', () => {
  assert.deepEqual(filterCards(cards,{query:'L15-28'}).map(c=>c.id),['L15-28']);
  const example = [{id:'sample',lecture:16,type:'Recall',question:'Question',answer:'Answer',source:'Source',practice:[],context:'Unique supporting phrase'}];
  assert.equal(filterCards(example,{query:'unique supporting phrase'}).length,1);
});
test('priority survives serialization, reorder, and wording changes', () => {
  let value; const storage={getItem:()=>value,setItem:(_k,v)=>{value=v;}};
  let p=togglePriority(new Set(),'L10-20'); assert.ok(savePriorities(storage,p));
  const recovered=readPriorities(storage,ids); assert.ok(recovered.ids.has('L10-20'));
  const reversed=[...cards].reverse().map(c=>({...c,question:'Reworded'}));
  assert.deepEqual(filterCards(reversed,{onlyPriority:true},recovered.ids).map(c=>c.id),['L10-20']);
  p=togglePriority(p,'L10-20'); assert.equal(p.size,0); assert.equal(STORAGE_KEY,'nndl-final-flashcards:priority:v1');
});
test('unavailable or malformed storage cannot break the deck', () => {
  assert.equal(readPriorities(null,ids).available,false);
  assert.equal(readPriorities({getItem:()=>'{broken'},ids).ids.size,0);
  assert.equal(readPriorities({getItem:()=>'{}'},ids).ids.size,0);
  assert.equal(readPriorities({getItem:()=>'["unknown",12,"L10-01"]'},ids).ids.size,1);
  assert.equal(savePriorities({setItem:()=>{throw Error('quota');}},new Set()),false);
});
test('removing a current priority moves to its successor and handles the final card', () => {
  const old=cards.slice(0,3);
  assert.equal(nextAfterRemoval(old,[old[0],old[2]],old[1].id),old[2].id);
  assert.equal(nextAfterRemoval(old,[],old[1].id),null);
  assert.equal(nextAfterRemoval(old,[old[0],old[1]],old[2].id),old[0].id);
});
test('shuffle preserves IDs without mutating the source deck', () => {
  const before=cards.map(c=>c.id); const next=shuffle(cards,()=>0.1);
  assert.deepEqual(cards.map(c=>c.id),before); assert.equal(new Set(next.map(c=>c.id)).size,cards.length);
});
