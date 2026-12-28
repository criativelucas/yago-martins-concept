// Um alfabeto que estica: as hastes crescem, as barras e as curvas ficam do mesmo tamanho.
// Cada letra é uma função da altura e devolve peças simples, pintadas uma por cima da outra.
const n = v => +v.toFixed(1);
export const JEITO = { w: 100, s: 38, b: 34, R: 30, r: 9 }; // largura, haste, barra, curva de fora, curva de dentro
const ALTO = 200; // abaixo disso a letra achata inteira em vez de encurtar a haste

export function letra(ch, H, { w, s, b, R, r } = JEITO) {
  const cx = (x, y, l, a) => `M${n(x)} ${n(y)}h${n(l)}v${n(a)}h${n(-l)}Z`, pol = (...p) => 'M' + p.map(q => n(q[0]) + ' ' + n(q[1])).join('L') + 'Z';
  // arco com duas pernas. k = 1 abre para baixo, -1 para cima; e, d: comprimento de cada perna
  const arco = (y, k, e, d, Le = R) => {
    const Y = v => n(y + k * v), f = k > 0 ? 1 : 0, A = (q, fl, x, yy) => q ? `A${n(q)} ${n(q)} 0 0 ${fl} ${n(x)} ${yy}` : '';
    return `M0 ${Y(e)}V${Y(Le)}${A(Le, f, Le, Y(0))}H${n(w - R)}${A(R, f, w, Y(R))}V${Y(d)}H${n(w - s)}V${Y(b + r)}${A(r, 1 - f, w - s - r, Y(b))}H${n(s + r)}${A(r, 1 - f, s, Y(b + r))}V${Y(e)}Z`;
  };
  const m = H / 2, c = Math.min(H * .3, b + 46), W = w * 1.4, A = w * 1.08, haste = (x = 0, y = 0, a = H) => cx(x, y, s, a), barra = (y, l = w, x = 0) => cx(x, y, l, b);
  switch (ch) {
    case 'I': return [haste()];
    case 'L': return [haste(), barra(H - b, w * .86)];
    case 'T': return [barra(0, w * .96), haste(w * .48 - s / 2)];
    case 'E': return [haste(), barra(0, w * .86), barra(m - b / 2, w * .78), barra(H - b, w * .86)];
    case 'F': return [haste(), barra(0, w * .86), barra(m - b / 2, w * .78)];
    case 'H': return [haste(), haste(w - s), barra(m - b / 2)];
    case 'O': return [arco(0, 1, m + 1, m + 1), arco(H, -1, m + 1, m + 1)];
    case 'D': return [arco(0, 1, m + 1, m + 1, 0), arco(H, -1, m + 1, m + 1, 0)];
    case 'U': return [haste(0, 0, m + 2), haste(w - s, 0, m + 2), arco(H, -1, m + 1, m + 1)];
    case 'C': return [arco(0, 1, m + 1, c), arco(H, -1, m + 1, c)];
    case 'G': return [arco(0, 1, m + 1, c), arco(H, -1, m + 1, m - 6), barra(m + 6, w * .5, w * .5)];
    case 'S': { const y0 = c, y1 = H - c, k = (y1 - y0) * .5; return [arco(0, 1, y0 + 1, c), arco(H, -1, c, c + 1), `M0 ${n(y0)}C0 ${n(y0 + k)} ${n(w - s)} ${n(y1 - k)} ${n(w - s)} ${n(y1)}H${w}C${w} ${n(y1 - k)} ${n(s)} ${n(y0 + k)} ${n(s)} ${n(y0)}Z`]; }
    case 'P': return [arco(0, 1, m, m, 0), haste(), pol([s - 3, m - 2], [w, m - 2], [w - 16, m + b], [s - 3, m + b])];
    case 'R': return [arco(0, 1, m, m, 0), haste(), pol([s - 3, m - 2], [w, m - 2], [w - 12, m + b / 2], [w - 12, m + b], [s - 3, m + b]), pol([w - s - 6, m + b / 2 - 3], [w - 10, m + b / 2 - 3], [w, m + b + 14], [w, H], [w - s, H], [w - s, m + b + 14])];
    case 'B': return [arco(0, 1, m + 1, m - 4, 0), arco(H, -1, m + 1, m - 4, 0), barra(m - b / 2, w - 10)];
    case 'A': return [pol([0, H], [A * .27, 0], [A * .52, 0], [A * .52, b], [s, H]), pol([A, H], [A * .73, 0], [A * .48, 0], [A * .48, b], [A - s, H]), cx(A * .16, H * .74, A * .68, b * .8)];
    case 'N': return [haste(), haste(w - s), pol([0, 0], [s, 0], [w, H], [w - s, H])];
    case 'M': return [haste(), haste(W - s), pol([0, 0], [s, 0], [W / 2, H * .5], [W - s, 0], [W, 0], [W / 2 + s * .3, H * .8], [W / 2 - s * .3, H * .8])];
    case 'W': return [haste(), haste(W - s), pol([0, H], [s, H], [W / 2, H * .5], [W - s, H], [W, H], [W / 2 + s * .3, H * .2], [W / 2 - s * .3, H * .2])];
    case 'V': return [pol([0, 0], [s, 0], [w * .56, H], [w * .28, H]), pol([w, 0], [w - s, 0], [w * .44, H], [w * .72, H])];
    case 'K': return [haste(), pol([s - 1, m + 6], [w - s * 1.1, 0], [w, 0], [s - 1, m + 60]), pol([s * .9, m - 4], [s * 1.7, m - 22], [w, H], [w - s * 1.1, H])];
    case 'J': return [haste(w - s, 0, m + 2), arco(H, -1, c, m + 1)];
    case 'Q': return [...letra('O', H, { w, s, b, R, r }), pol([w * .44, H - 78], [w * .82, H - 78], [w + 4, H], [w - s, H])];
    case 'Z': return [barra(0), barra(H - b), pol([w - s * 1.15, b - 1], [w, b - 1], [s * 1.15, H - b + 1], [0, H - b + 1])];
    case 'X': return [pol([0, 0], [s * 1.05, 0], [w, H], [w - s * 1.05, H]), pol([w, 0], [w - s * 1.05, 0], [0, H], [s * 1.05, H])];
    case 'Y': return [pol([0, 0], [s, 0], [w / 2 + s / 2, H * .6], [w / 2 + s / 2, H], [w / 2 - s / 2, H], [w / 2 - s / 2, H * .66]), pol([w, 0], [w - s, 0], [w / 2 - s / 2, H * .6], [w / 2 + s / 2, H * .66])];
    default: return [];
  }
}
export const largura = (ch, w = JEITO.w) => ({ I: JEITO.s, L: w * .86, E: w * .86, F: w * .86, T: w * .96, A: w * 1.08, M: w * 1.4, W: w * 1.4, ' ': w * .34 })[ch] ?? w;

// acentos, desenhados numa faixa de 28 de altura em volta de x = m
const marca = (ac, m) => ({ '\u0301': `M${m - 14} 28L${m + 2} 0H${m + 34}L${m + 10} 28Z`, '\u0300': `M${m + 14} 28L${m - 2} 0H${m - 34}L${m - 10} 28Z`, '\u0302': `M${m - 34} 28L${m - 12} 0H${m + 12}L${m + 34} 28H${m + 10}L${m} 15L${m - 10} 28Z`, '\u0303': `M${m - 36} 26C${m - 30} -4 ${m - 8} -2 ${m + 4} 8C${m + 14} 16 ${m + 20} 12 ${m + 22} 2H${m + 38}C${m + 34} 30 ${m + 10} 32 ${m - 4} 20C${m - 14} 12 ${m - 20} 16 ${m - 22} 26Z`, '\u0327': `M${m - 6} 0H${m + 14}L${m + 10} 8C${m + 26} 12 ${m + 22} 30 ${m - 2} 30H${m - 20}V20H${m - 4}C${m + 4} 20 ${m + 4} 14 ${m - 10} 14Z` })[ac] ?? '';
const CEDILHA = '\u0327', folga = ac => !ac ? [0, 0] : ac === CEDILHA ? [0, 32] : [40, 0]; // quanto o acento tira do alto e do pé

// Pinta uma letra centrada em `meio`, do topo ao pé.
// f de 0 a 1 engrossa a haste até a letra virar bloco. a de 0 a 1 molda: 0 é uma barra lisa, 1 é a letra aberta
export function pintar(c, { ch, acento, meio, k }, topo, pe, f = 0, a = 1) {
  let H = (pe - topo) / k; if (H < 6) return;
  const simples = 'IELFT'.includes(ch), w = JEITO.s + (JEITO.w - JEITO.s) * a, s0 = simples ? JEITO.s : Math.min(JEITO.s, w / 2), j = { w, s: s0 + Math.max(0, w / 2 - s0) * f, b: JEITO.b + Math.min(H, 4e3) * .2 * f, R: Math.min(JEITO.R, w / 2) * (1 - f) * a, r: Math.min(JEITO.r, w / 2 - (simples ? 0 : s0)) * (1 - f) }, [al, ba] = a > .6 ? folga(acento) : [0, 0], B = Math.max(ALTO, H - al - ba), larg = Math.max(JEITO.s, largura(ch, w));
  c.save(); c.translate(meio - larg * k / 2, topo); c.scale(k, k * Math.min(1, H / (ALTO + al + ba)));
  if (al || ba) { c.save(); c.translate(0, ba ? B + 2 : 0); c.fill(new Path2D(marca(acento, larg / 2))); c.restore(); c.translate(0, al); }
  for (const d of letra(ch, B, j)) c.fill(new Path2D(d));
  if (a < .8 && 'CGSPRXYB'.includes(ch)) { const v = B * Math.min(1, 1.25 - a * 1.5625); c.fillRect(0, (B - v) / 2, larg, v); } // letras com vão de lado: a barra derrete das pontas para o meio
  c.restore();
}
export const RESPIRO = 9, soletrar = t => [...t.toUpperCase()].map(q => { const [ch, acento] = q.normalize('NFD'); return { ch, acento, w: largura(ch) }; });
// O mesmo alfabeto parado, em SVG, para lombadas e nomes. A cor vem do texto em volta
export function svg(t, alto = 260, classe = '') {
  let x = 0, d = ''; for (const { ch, acento, w } of soletrar(t)) { const [al, ba] = folga(acento), H = alto - al - ba; d += `<g transform="translate(${n(x)} ${al})">${letra(ch, H).map(p => `<path d="${p}"/>`).join('')}</g>`; if (acento) d += `<path transform="translate(${n(x)} ${ba ? alto - ba + 2 : 0})" d="${marca(acento, w / 2)}"/>`; x += w + RESPIRO; }
  return `<svg class="${classe}" viewBox="0 0 ${n(x - RESPIRO)} ${alto}" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">${d}</svg>`;
}
