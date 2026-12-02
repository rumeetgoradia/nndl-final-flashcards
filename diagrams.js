const diagrams = {
  'L10-02': { rows: [['Rolled: input x → recurrent unit h → output y', 'The loop returns h to the same recurrent unit.'], ['Unrolled: x₁ → h₁ → h₂ → h₃', 'x₂ enters h₂; x₃ enters h₃. The recurrent weights are shared.']] },
  'L10-13': { rows: [['Source + end token → Encoder → Final source state'], ['Start token → Decoder → First target → Next target → End token']] },
  'L10-34': { rows: [['Forward: h₁ → h₂ → h₃'], ['Backward: b₁ ← b₂ ← b₃'], ['At token 2: concatenate [h₂ ; b₂]']] },
  'L11-02': { rows: [['Source tokens → Recurrent encoder → Annotations a₁, a₂, a₃'], ['Decoder state (query) + annotations → Attention → Context'], ['Context + decoder state → Next target token']] },
  'L12-06': { rows: [['Token + position vectors → Self-attention → Feed-forward'], ['Each sublayer: output = input + sublayer(input)', 'Normalization is also included in the block.']] },
  'L12-07': { rows: [['Shifted target vectors → Masked self-attention'], ['→ Cross-attention → Feed-forward'], ['Encoder outputs provide cross-attention keys and values.', 'Residual connections and normalization surround the sublayers.']] },
  'L14-13': { rows: [['Question → Retriever → Relevant document passages'], ['Question + passages → Language model → Answer']] },
  'L15-21': { rows: [['Horse image x → G → Zebra version → F → Recovered horse'], ['Compare recovered horse with original x.', 'Zebra discriminator judges G output; horse discriminator judges F output.'], ['Reverse cycle: zebra y → F → Horse version → G → Recovered zebra']] },
  'L16-01': { rows: [['Input x → Encoder → Code z → Decoder → Reconstruction x̂'], ['Compare x̂ with x; update encoder and decoder.']] }
};
// Semantic HTML diagrams wrap on narrow screens and remain readable to screen readers.
export function diagramFor(id) {
  const d = diagrams[id];
  if (!d) return null;
  const figure = document.createElement('figure');
  figure.className = 'diagram';
  const caption = document.createElement('figcaption'); caption.textContent = 'Architecture'; figure.append(caption);
  if (id === 'L10-02') {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<svg viewBox="0 0 650 285" role="img" aria-label="Rolled RNN with a recurrent loop, and three unrolled uses of the same recurrent weights">
      <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10" style="fill:#607080;stroke:none"/></marker></defs>
      <text x="20" y="25" font-size="16">Rolled</text>
      <rect x="235" y="45" width="140" height="44" rx="4"/><text x="260" y="73" font-size="16">Recurrent h</text>
      <text x="110" y="73" font-size="16">Input x</text><path d="M175 67 H232" marker-end="url(#arrow)"/>
      <path d="M375 67 H445" marker-end="url(#arrow)"/><text x="455" y="73" font-size="16">Output y</text>
      <path d="M340 45 V14 H270 V43" marker-end="url(#arrow)"/>
      <text x="390" y="25" font-size="14">Previous state returns</text>
      <text x="20" y="135" font-size="16">Unrolled</text>
      <rect x="70" y="165" width="120" height="44" rx="4"/><text x="119" y="193" font-size="17">h₁</text>
      <rect x="265" y="165" width="120" height="44" rx="4"/><text x="314" y="193" font-size="17">h₂</text>
      <rect x="460" y="165" width="120" height="44" rx="4"/><text x="509" y="193" font-size="17">h₃</text>
      <path d="M190 187 H262" marker-end="url(#arrow)"/><path d="M385 187 H457" marker-end="url(#arrow)"/>
      <text x="208" y="177" font-size="14">Wₕ</text><text x="403" y="177" font-size="14">Wₕ</text>
      <text x="120" y="251" font-size="16">x₁</text><path d="M130 230 V212" marker-end="url(#arrow)"/>
      <text x="315" y="251" font-size="16">x₂</text><path d="M325 230 V212" marker-end="url(#arrow)"/>
      <text x="510" y="251" font-size="16">x₃</text><path d="M520 230 V212" marker-end="url(#arrow)"/>
      <text x="180" y="280" font-size="14">Same recurrent weights at every transition</text>
    </svg>`;
    figure.append(wrapper); return figure;
  }
  for (const lines of d.rows) {
    const group = document.createElement('div'); group.className = 'diagram-row';
    for (const line of lines) {
      const p = document.createElement('p');
      if (line.includes(' → ')) {
        p.className = 'diagram-flow';
        line.split(' → ').forEach((text,i) => {
          if (i) { const arrow = document.createElement('span'); arrow.className='diagram-arrow'; arrow.textContent='→'; p.append(arrow); }
          const box = document.createElement('span'); box.className='diagram-node'; box.textContent=text; p.append(box);
        });
      } else p.textContent = line;
      group.append(p);
    }
    figure.append(group);
  }
  return figure;
}
