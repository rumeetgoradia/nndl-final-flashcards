// A small, safe authoring format: LaTeX, paragraphs, lists, emphasis, links and images.
// Raw HTML is always text; only KaTeX generates trusted markup (with trust:false).
export const MATH_PATTERN = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g;

export function safeUrl(value) {
  try {
    const url = new URL(value, 'https://flashcards.invalid/');
    return ['https:', 'http:'].includes(url.protocol) ? value : null;
  } catch { return null; }
}

export function parseRichText(source) {
  const equations = [];
  const text = String(source).replace(MATH_PATTERN, (raw, a, b, c, d) => {
    equations.push({type:'math', value:a ?? b ?? c ?? d, display:a !== undefined || b !== undefined});
    return `\uE000${equations.length - 1}\uE001`;
  });
  function inline(value) {
    const pattern = /\uE000(\d+)\uE001|!\[([^\]]*)\]\(([^\s)]+)\)|\[([^\]]+)\]\(([^\s)]+)\)|\*\*([^\n]+?)\*\*|\*([^*\n]+?)\*|`([^`\n]+)`|\n/g;
    const nodes = []; let start = 0;
    for (const match of value.matchAll(pattern)) {
      if (match.index > start) nodes.push({type:'text',value:value.slice(start,match.index)});
      if (match[1] !== undefined) nodes.push(equations[Number(match[1])]);
      else if (match[2] !== undefined) nodes.push({type:'image',alt:match[2],url:safeUrl(match[3])});
      else if (match[4] !== undefined) nodes.push({type:'link',children:inline(match[4]),url:safeUrl(match[5])});
      else if (match[6] !== undefined) nodes.push({type:'strong',children:inline(match[6])});
      else if (match[7] !== undefined) nodes.push({type:'em',children:inline(match[7])});
      else if (match[8] !== undefined) nodes.push({type:'code',value:match[8]});
      else nodes.push({type:'break'});
      start = match.index + match[0].length;
    }
    if (start < value.length) nodes.push({type:'text',value:value.slice(start)});
    return nodes;
  }
  const blocks = [];
  for (const section of text.split(/\n\s*\n/).filter(Boolean)) {
    const lines = section.split('\n');
    let paragraph = [], list = null;
    function flush() {
      if (paragraph.length) { blocks.push({type:'paragraph',children:inline(paragraph.join('\n'))}); paragraph = []; }
      if (list) { blocks.push(list); list = null; }
    }
    for (const line of lines) {
      const item = line.match(/^\s*(?:([-*])|\d+[.)])\s+(.+)$/);
      if (item) {
        const ordered = !item[1];
        if (paragraph.length || (list && list.ordered !== ordered)) flush();
        list ||= {type:'list',ordered,items:[]}; list.items.push(inline(item[2]));
      } else {
        if (list) flush();
        paragraph.push(line);
      }
    }
    flush();
  }
  return blocks;
}

export function plainText(source) {
  const mathText = value => value
    .replace(/\\(?:mathbb|operatorname|text|mathrm)\{([^{}]*)\}/g, '$1')
    .replace(/\\(?:bigl|bigr|left|right)\b/g, '')
    .replace(/\\([A-Za-z]+)/g, (_, name) => ({phi:'φ',lambda:'λ',mu:'μ',sigma:'σ',epsilon:'ε',times:'×',top:'ᵀ',prime:'′',in:'∈',sum:'∑',partial:'∂',sqrt:'√',log:'log',tanh:'tanh'}[name] || name))
    .replace(/[{}]/g, '');
  const visit = nodes => nodes.map(n => n.type === 'math' ? mathText(n.value) : n.value ?? n.alt ?? (n.children ? visit(n.children) : '')).join('');
  return parseRichText(source).map(b => b.type === 'list' ? b.items.map(visit).join(' ') : visit(b.children)).join(' ');
}

export function renderRichText(root, source, {inlineOnly = false, onError = () => {}} = {}) {
  root.replaceChildren(); root.classList.add('rich-text');
  function append(parent, nodes) {
    for (const n of nodes) {
      if (n.type === 'text') { parent.append(document.createTextNode(n.value)); continue; }
      if (n.type === 'math') {
        const el = document.createElement('span'); el.className = n.display && !inlineOnly ? 'math-display' : 'math-inline';
        try { el.innerHTML = window.katex.renderToString(n.value, {throwOnError:true,displayMode:n.display && !inlineOnly,trust:false}); }
        catch (error) { el.textContent = n.value; onError('A formula could not be rendered. '+error.message); }
        parent.append(el); continue;
      }
      if (n.type === 'image') {
        if (inlineOnly || !n.url) { parent.append(document.createTextNode(n.alt)); continue; }
        const image = document.createElement('img'); image.src = n.url; image.alt = n.alt; image.loading = 'lazy'; image.className = 'card-image';
        const fallback = document.createElement('span'); fallback.className = 'image-fallback'; fallback.hidden = true;
        fallback.textContent = `Image unavailable: ${n.alt}`;
        image.addEventListener('error', () => { image.hidden = true; fallback.hidden = false; });
        parent.append(image, fallback); continue;
      }
      if (n.type === 'break') { parent.append(inlineOnly ? document.createTextNode(' ') : document.createElement('br')); continue; }
      const tag = n.type === 'link' ? (!inlineOnly && n.url ? 'a' : 'span') : n.type;
      const el = document.createElement(tag);
      if (tag === 'a') { el.href = n.url; el.rel = 'noopener noreferrer'; }
      if (n.type === 'code') el.textContent = n.value;
      else append(el,n.children);
      parent.append(el);
    }
  }
  for (const block of parseRichText(source)) {
    if (inlineOnly) {
      if (root.childNodes.length) root.append(document.createTextNode(' '));
      if (block.type === 'list') block.items.forEach((item,i) => { if (i) root.append(document.createTextNode(' · ')); append(root,item); });
      else append(root,block.children);
    } else if (block.type === 'list') {
      const list = document.createElement(block.ordered ? 'ol' : 'ul');
      for (const item of block.items) { const li = document.createElement('li'); append(li,item); list.append(li); }
      root.append(list);
    } else {
      const p = document.createElement('p'); append(p,block.children); root.append(p);
    }
  }
}
