export const STORAGE_KEY = 'nndl-final-flashcards:priority:v1';
export function filterCards(cards, { lecture = 'all', practice = 'all', type = 'all', query = '', onlyPriority = false } = {}, priorities = new Set()) {
  const q = query.trim().toLocaleLowerCase();
  return cards.filter(c => (lecture === 'all' || c.lecture === Number(lecture)) && (practice === 'all' || c.practice.some(ref => parseInt(ref, 10) === Number(practice))) && (type === 'all' || c.type === type) && (!onlyPriority || priorities.has(c.id)) && (!q || [c.id, c.question, c.answer, c.setup || '', c.context || '', c.source, ...(c.steps || []), ...c.practice].join(' ').toLocaleLowerCase().includes(q)));
}
export function readPriorities(storage, validIds) {
  try {
    const raw = JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(raw)) return { ids: new Set(), available: true };
    return { ids: new Set(raw.filter(id => typeof id === 'string' && validIds.has(id))), available: true };
  } catch { return { ids: new Set(), available: false }; }
}
export function savePriorities(storage, priorities) {
  try { storage.setItem(STORAGE_KEY, JSON.stringify([...priorities])); return true; }
  catch { return false; }
}
export function togglePriority(priorities, id) {
  const next = new Set(priorities);
  next.has(id) ? next.delete(id) : next.add(id);
  return next;
}
export function nextAfterRemoval(oldDeck, newDeck, currentId) {
  if (!newDeck.length) return null;
  if (newDeck.some(c => c.id === currentId)) return currentId;
  const oldIndex = oldDeck.findIndex(c => c.id === currentId);
  return newDeck[Math.max(0, oldIndex) % newDeck.length].id;
}
export function shuffle(cards, random = Math.random) {
  const result = [...cards];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
