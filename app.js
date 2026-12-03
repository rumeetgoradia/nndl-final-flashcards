import { filterCards, readPriorities, savePriorities, togglePriority, nextAfterRemoval, shuffle } from './deck.js';
import { diagramFor } from './diagrams.js';

const $ = s => document.querySelector(s);
const titles = { 10: 'RNNs and memory', 11: 'Attention', 12: 'Transformers', 13: 'Efficient variants and MoE', 14: 'Adaptation', 15: 'Autoregressive models and GANs', 16: 'Autoencoders and VAEs' };
const practiceTitles = ['GAN losses', 'RNN gradients', 'Attention and language models', 'VAEs', 'Linear attention', 'Model adaptation', 'Mixture of experts', 'Conditional GANs', 'Sparse autoencoders', 'Causal convolution'];
const state = { cards: [], order: [], deck: [], priorities: new Set(), currentId: null, revealed: 0, hint: false };
let storage;
function math(root, text) {
  root.replaceChildren();
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  for (const part of parts) {
    if (part.startsWith('$')) {
      const display = part.startsWith('$$');
      const node = document.createElement('span'); node.className = display ? 'math-display' : 'math-inline';
      try { node.innerHTML = window.katex.renderToString(part.slice(display ? 2 : 1, display ? -2 : -1), { throwOnError: true, displayMode: display, trust: false }); }
      catch (error) { node.textContent = part; showError('A formula could not be rendered. '+error.message); }
      root.append(node);
    } else root.append(document.createTextNode(part));
  }
}
function node(tag, cls, text) {
  const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el;
}
function showError(message) { $('#error').textContent = message; $('#error').hidden = false; }
function storageWarning() { $('#storage-message').textContent = 'Priority changes work for this session, but browser storage is unavailable or could not be read. Refreshing may lose these changes.'; $('#storage-message').hidden = false; }
function options() { return { lecture: $('#lecture').value, practice: $('#practice').value, type: $('#type').value, query: $('#search').value, onlyPriority: $('#priority-only').checked }; }
function resetReveal() { state.revealed = 0; state.hint = false; }
function open(id, focus = true) { state.currentId = id; resetReveal(); render(); if (focus && id) $('#question').focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }
function applyFilters() {
  state.deck = filterCards(state.order, options(), state.priorities);
  state.currentId = null; resetReveal(); render();
}
function toggle(id) {
  const oldDeck = state.deck;
  state.priorities = togglePriority(state.priorities, id);
  if (!savePriorities(storage, state.priorities)) storageWarning();
  state.deck = filterCards(state.order, options(), state.priorities);
  if (state.currentId) {
    const next = nextAfterRemoval(oldDeck, state.deck, state.currentId);
    if (next !== state.currentId) resetReveal();
    state.currentId = next;
  }
  render();
}
function priorityButton(card) {
  const active = state.priorities.has(card.id);
  const b = node('button', 'priority-button', active ? 'Prioritized' : 'Prioritize');
  b.type = 'button'; b.setAttribute('aria-pressed', String(active));
  b.setAttribute('aria-label', `${active ? 'Remove priority from' : 'Prioritize'} ${card.id}`);
  b.addEventListener('click', () => toggle(card.id)); return b;
}
function renderGrid() {
  const grid = $('#grid'); grid.replaceChildren();
  for (const c of state.deck) {
    const article = node('article', 'grid-card'); article.dataset.id = c.id;
    const openButton = node('button', 'open-card'); openButton.type = 'button';
    openButton.append(node('span', 'metadata', `Lecture ${c.lecture} · ${c.type}`));
    const q = node('span', 'question-text'); math(q, c.question); openButton.append(q);
    if (c.practice.length) openButton.append(node('span', 'practice-reference', `Practice ${c.practice.join(', ')}`));
    openButton.addEventListener('click', () => open(c.id));
    const bottom = node('div', 'grid-bottom'); bottom.append(node('span', 'metadata', c.id), priorityButton(c));
    article.append(openButton, bottom); grid.append(article);
  }
}
function reveal() {
  const c = state.cards.find(c => c.id === state.currentId); if (!c) return;
  state.revealed = Math.min(state.revealed + 1, c.steps?.length || 1); renderReview(c);
}
function renderReview(c) {
  const i = state.deck.findIndex(x => x.id === c.id);
  $('#source').textContent = `Lecture ${c.lecture} · ${c.type} · ${c.id}`;
  $('#position').textContent = `${i + 1} / ${state.deck.length}`;
  const jump = $('#jump'); jump.replaceChildren();
  for (const [index, card] of state.deck.entries()) {
    const option = node('option', '', `${index + 1}. ${card.id} · ${card.question}`);
    option.value = card.id; jump.append(option);
  }
  jump.value = c.id;
  $('#practice-links').hidden = !c.practice.length;
  $('#practice-links').textContent = c.practice.length ? `Practice exam · ${c.practice.join(', ')}` : '';
  math($('#question'), c.question);
  $('#setup').hidden = !c.setup;
  if (c.setup) { const label = node('strong', '', 'Setup'); const text = node('div'); math(text, c.setup); $('#setup').replaceChildren(label, text); }
  $('#hint-button').hidden = !c.hint; $('#hint-button').textContent = state.hint ? 'Hide hint' : 'Show hint'; $('#hint-button').setAttribute('aria-expanded', String(state.hint));
  $('#hint').hidden = !c.hint || !state.hint;
  if (c.hint && state.hint) math($('#hint'), c.hint);
  const old = $('#priority'); const p = priorityButton(c); p.id = 'priority'; old.replaceWith(p);
  const area = $('#answer'); area.replaceChildren();
  const steps = c.steps || [c.answer];
  for (let j = 0; j < state.revealed; j++) {
    const block = node('div', 'answer-block'); block.append(node('strong', '', steps.length > 1 ? `Step ${j + 1}` : 'Answer'));
    const text = node('div'); math(text, steps[j]); block.append(text); area.append(block);
  }
  if (state.revealed >= steps.length && c.context) {
    const context = node('div', 'context'); context.append(node('strong', '', 'Why / example'));
    const text = node('div'); math(text, c.context); context.append(text); area.append(context);
  }
  if (state.revealed >= steps.length && c.diagram) { const diagram = diagramFor(c.diagram); if (diagram) area.append(diagram); }
  $('#reveal').hidden = state.revealed >= steps.length;
  $('#reveal').textContent = state.revealed ? 'Reveal next step' : c.steps ? 'Reveal first step' : 'Reveal answer';
  $('#full-answer').hidden = steps.length < 2 || state.revealed >= steps.length;
  $('#hide-answer').hidden = !state.revealed;
  $('#previous').disabled = state.deck.length < 2; $('#next').disabled = state.deck.length < 2;
}
function render() {
  const c = state.deck.find(c => c.id === state.currentId);
  const empty = !state.deck.length;
  $('#total').textContent = `${state.cards.length} cards`;
  $('#count').textContent = `${state.deck.length} matching card${state.deck.length === 1 ? '' : 's'}`;
  $('#priority-count').textContent = `(${state.priorities.size})`;
  $('#start-review').disabled = empty;
  $('#browse').hidden = !!c || empty; $('#review').hidden = !c; $('#empty').hidden = !empty;
  if (c) renderReview(c); else if (!empty) renderGrid();
}
function move(delta) {
  if (!state.currentId || !state.deck.length) return;
  const i = state.deck.findIndex(c => c.id === state.currentId);
  open(state.deck[(i + delta + state.deck.length) % state.deck.length].id);
}
for (const id of ['lecture', 'practice', 'type', 'priority-only']) $('#'+id).addEventListener('change', applyFilters);
$('#search').addEventListener('input', applyFilters);
$('#all-cards').addEventListener('click', () => open(null, false));
$('#previous').addEventListener('click', () => move(-1)); $('#next').addEventListener('click', () => move(1));
$('#reveal').addEventListener('click', reveal);
$('#full-answer').addEventListener('click', () => { const c = state.cards.find(c => c.id === state.currentId); if (!c) return; state.revealed = c.steps?.length || 1; renderReview(c); });
$('#hide-answer').addEventListener('click', () => { const c = state.cards.find(c => c.id === state.currentId); if (!c) return; resetReveal(); renderReview(c); $('#question').focus({preventScroll:true}); });
$('#start-review').addEventListener('click', () => { if (state.deck.length) open(state.deck[0].id); });
$('#jump').addEventListener('change', () => open($('#jump').value));
$('#hint-button').addEventListener('click', () => { state.hint = !state.hint; renderReview(state.cards.find(c => c.id === state.currentId)); });
$('#shuffle').addEventListener('click', () => { state.order = shuffle(state.order); applyFilters(); });
$('#reset-order').addEventListener('click', () => { state.order = [...state.cards]; applyFilters(); });
$('#clear-filters').addEventListener('click', () => { $('#lecture').value = 'all'; $('#practice').value = 'all'; $('#type').value = 'all'; $('#search').value = ''; $('#priority-only').checked = false; applyFilters(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && state.currentId && !e.target.closest('input,select,textarea')) { e.preventDefault(); open(null, false); return; }
  if (e.target.closest('input,select,textarea,button,summary,a') || e.ctrlKey || e.metaKey || e.altKey || !state.currentId) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
  if (e.key === ' ') { e.preventDefault(); reveal(); }
  if (e.key.toLowerCase() === 'p') { e.preventDefault(); toggle(state.currentId); }
});
try {
  const response = await fetch('./cards.json'); if (!response.ok) throw new Error(`Deck request returned ${response.status}`);
  state.cards = await response.json(); state.order = [...state.cards];
  try { storage = window.localStorage; } catch { storage = null; }
  const saved = readPriorities(storage, new Set(state.cards.map(c => c.id)));
  state.priorities = saved.ids; if (!saved.available) storageWarning();
  for (const [n, title] of Object.entries(titles)) { const option = node('option', '', `${n} · ${title}`); option.value = n; $('#lecture').append(option); }
  practiceTitles.forEach((title, index) => { const option = node('option', '', `${index + 1} · ${title}`); option.value = index + 1; $('#practice').append(option); });
  applyFilters();
} catch (error) { $('#browse').hidden = true; showError(`The deck could not load. ${error.message}. Serve this folder over HTTP rather than opening index.html directly.`); }
