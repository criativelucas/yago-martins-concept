// A abertura: o cartaz do canal, com letras que esticam. O pé fica parado; o topo segue o mouse, os dedos ou a rolagem.
import { pintar, soletrar, RESPIRO } from './letras.js';
import { puxar } from './letreiro.js';
const raiz = document.documentElement, $ = q => document.querySelector(q), tela = $('#letras'), c = tela.getContext('2d'), palco = $('#abertura'), foto = $('#yago'), faixa = $('#faixa');
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches, prende = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = v => (v = prende(v), v * v * (3 - 2 * v)), mistura = (a, b, t) => a + (b - a) * t;
const freia = v => 1 - (1 - prende(v)) ** 4, desliza = v => (v = prende(v), v < .5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2);
const TITULO = 'DOIS DEDOS DE TEOLOGIA', CREME = '#F1E2B6';
const CENA = { dedos: .15, leque: .72, molde: 1.05, sobe: 1.6, fim: 2.55 }; // a entrada, em segundos
let W = 1, H = 1, dpr = 1, alto = false, teto = 0, chao = 0, linhas = [], cor = CREME, agora = { texto: TITULO, cor: CREME }, troca = 0, antes = 0, tempo = 0, T = -1, p = 0, quieto = 9, vista = true;
const pontas = new Map(); // mouse ou dedos na tela: id -> { x, y }

// ---- montar as linhas. Tela deitada: uma linha. Tela em pé: duas, encaixadas uma na outra
function compor(texto, nova) {
  const palavras = texto.split(' '); let partes = [texto];
  if (alto && palavras.length > 1) { const meio = [...palavras.keys()].slice(1).map(i => [palavras.slice(0, i).join(' '), palavras.slice(i).join(' ')]); partes = meio.sort((a, b) => Math.abs(a[0].length - a[1].length) - Math.abs(b[0].length - b[1].length))[0]; }
  const margem = alto ? 16 : W * .017;
  linhas = partes.map(t => {
    const l = soletrar(t), tot = l.reduce((a, q) => a + q.w + RESPIRO, -RESPIRO), k = (W - margem * 2) / tot; let x = margem;
    return l.map(q => { const o = { ...q, x, k, l: q.w * k, meio: x + q.w * k / 2, h: 0, v: 0 }; x += (q.w + RESPIRO) * k; return o; }).filter(q => q.ch !== ' ');
  });
  if (!nova) linhas.flat().forEach(q => { q.h = null; }); // mudou só o tamanho da janela: já nasce no lugar
}

function medir() {
  W = palco.clientWidth; H = $('#cena').clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); alto = H > W * 1.05; tela.width = W * dpr; tela.height = H * dpr;
  chao = Math.round(alto ? H * .60 : H * .782); teto = alto ? 104 : Math.max(92, H * .112); raiz.style.setProperty('--chao', chao + 'px'); compor(agora.texto);
}

// ---- a silhueta de repouso: a mesma onda do esboço, andando devagar
const morro = (u, m, l) => Math.exp(-(((u - m) / l) ** 2));
const onda = (u, t) => prende(.95 - .43 * morro(u, .2 + .03 * Math.sin(t * .31), .11) + .05 * Math.sin(u * 7 - t * .5) - .24 * morro(u, .63 + .025 * Math.sin(t * .23 + 2), .055) - .40 * morro(u, 1, .07), .2, 1);

let olhar = 0, atento = 0, fala = { x: .8, y: .9, ate: 0, f: 0 };

function quadro(ms) {
  requestAnimationFrame(quadro); const dt = Math.min((ms - antes) / 1000, .04); antes = ms; if (T >= 0) T += Math.min((ms - (quadro.ms ?? ms)) / 1000, .1); quadro.ms = ms; if (parado || scrollY > 40) T = Math.max(T, 9); raiz.classList.toggle('fim', T > CENA.fim); if (!vista) return; tempo += dt; quieto += dt;

  p = parado ? 0 : prende(scrollY / (palco.offsetHeight - H)); const sobe = suave(p / .55), cheio = suave((p - .32) / .46), t = parado ? 3 : tempo;
 
  // trocar de texto: as letras descem, mudam e sobem
  if (troca && (troca += dt) > .24) { cor = agora.cor; compor(agora.texto, true); troca = 0; }
  const some = troca > 0, vao = chao - teto, bloco = (1 - desliza((T - CENA.sobe) / 1.05)) * H * .66, chaoAgora = mistura(Math.min(H + 2, chao + bloco), H + 30, sobe), tetoAgora = mistura(teto, -60, sobe);
  // quando ninguém mexe, o cartaz conversa sozinho
  if (!parado && quieto > 2.4 && T > 5 && !some && p < .05) { if (tempo > fala.ate) fala = { x: .06 + Math.random() * .88, y: .72 + Math.random() * .28, ate: tempo + .5 + Math.random() * 1.1, f: 1 }; } else fala.f = 0;
  atento += ((T > 2.2 && pontas.size && !some && [...pontas.values()].some(m => m.y < chao) ? 1 : 0) - atento) * (1 - Math.exp(-dt * 6)); // com alguém mexendo, o resto baixa e os dois dedos aparecem
  const base = linhas.at(-1), dois = linhas.length > 1;
  linhas.forEach((l, i) => {
    const ultima = i === linhas.length - 1, A = l.map((q, j) => { const u = q.meio / W, o = onda(u, t) * (1 - .2 * atento); return dois ? (ultima ? vao * mistura(.40, .57, o) : 1) : vao * o; });
    if (dois && !ultima) { l.alvo = A; return; }
    if (!some && p < .4 && T > 2.2) { for (const m of pontas.values()) if (m.y > teto * .6 && m.y < chao) puxar(l, m.x, prende(chao - m.y + 8, 30, dois ? vao * .82 : vao * 1.02), 1 - sobe, A); if (!pontas.size && fala.f) puxar(l, fala.x * W, vao * (dois ? fala.y * .72 : fala.y), .8, A); }
    l.alvo = A;
  });
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.fillStyle = p > .3 ? CREME : cor;
  // entrada: duas barras sobem do pé da tela, as outras saem de trás delas em leque e cada uma se molda na sua letra
  const barra = l => l.reduce((m, q, i) => i < l.length - 1 && Math.abs((q.meio + l[i + 1].meio) / 2 - W / 2) < Math.abs((l[m].meio + l[m + 1].meio) / 2 - W / 2) ? i : m, 0);
  const nascer = (l, q, i) => {
    const m = l.par ??= barra(l), lado = i <= m ? 0 : 1, longe = Math.abs(q.meio / W - .5) * 2, g = desliza((T - CENA.leque - longe * .1) / .62), t0 = CENA.molde + longe * .42, larguraBarra = 38 * q.k;
    q.cx = mistura(W / 2 + (lado ? 1 : -1) * larguraBarra * .62, q.meio, g); q.abre = desliza((T - t0) / .55); q.solta = T > t0;
    q.dedo = mistura(chao - H - 4, vao * (lado ? .86 : .74), freia((T - CENA.dedos - lado * .13) / .62)); return q;
  };
  const mola = (q, alvo, livre = true) => {
    if (some) alvo = 0; if (parado || q.h === null) { q.h = alvo; q.v = 0; } else if (!livre) { q.h = q.dedo; q.v = 0; }
    else { const K = some ? 520 : 170, C = some ? 44 : 19; for (let s = 0; s < 2; s++) { q.v += ((alvo - q.h) * K - q.v * C) * dt / 2; q.h += q.v * dt / 2; } } return q.h;
  };
  const topos = base.map((q, i) => { nascer(base, q, i); return mistura(chao - mola(q, base.alvo[i], q.solta), tetoAgora, sobe); });
  if (dois) linhas[0].forEach((q, i) => { // a linha de cima desce até encostar na de baixo
    nascer(linhas[0], q, i); let pe = chaoAgora; base.forEach((r, n) => { if (r.x < q.x + q.l && r.x + r.l > q.x) pe = Math.min(pe, topos[n]); });
    if (T < CENA.molde) return; const cima = mistura(chao - q.dedo, teto + vao * .05 * (1 + Math.sin(t * .6 + q.meio * .02)), q.abre), a = some ? 1 - troca / .24 : 1; pintar(c, { ...q, meio: q.cx }, mistura(cima, -60, sobe), mistura(cima, pe - 9 * (1 - sobe), a), cheio, q.abre); // a barra se corta: a parte de baixo vira a segunda linha, a de cima fica
  });
  base.forEach((q, i) => pintar(c, { ...q, meio: q.cx }, topos[i], chaoAgora, cheio, q.abre));
  if (cheio > .7) { c.globalAlpha = suave((cheio - .7) / .3); c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  // a foto e a faixa saem de cena por baixo
  const m = pontas.get('mouse'), mx = m && !parado && T > CENA.fim ? m.x / W - .5 : 0; olhar += (mx - olhar) * (1 - Math.exp(-dt * 2.5));
  foto.style.transform = `translate3d(calc(-50% + ${(olhar * -10).toFixed(2)}px), ${(bloco + suave(p / .5) * H * .85).toFixed(1)}px, 0)`; palco.style.setProperty('--luz', suave((T - CENA.sobe - .3) / .9).toFixed(3)); faixa.style.transform = `translate3d(0, ${(bloco + suave(p / .42) * (H - chao) * 1.1).toFixed(1)}px, 0)`; palco.style.setProperty('--sai', (1 - prende(p / .22)).toFixed(3));
}


// ---- mãos
const pular = () => { if (T < CENA.fim) T = CENA.fim; }; for (const ev of ['wheel', 'touchmove', 'pointerdown']) addEventListener(ev, pular, { passive: true }); addEventListener('keydown', pular); // quem tem pressa não espera
const caixa = e => ({ x: e.clientX, y: e.clientY - $('#cena').getBoundingClientRect().top });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { pontas.set('mouse', caixa(e)); quieto = 0; } }, { passive: true });
raiz.addEventListener('pointerleave', () => pontas.delete('mouse'));
const dedos = e => { for (const k of [...pontas.keys()]) if (k !== 'mouse') pontas.delete(k); for (const q of e.touches) pontas.set(q.identifier, caixa(q)); quieto = 0; };
for (const ev of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) palco.addEventListener(ev, dedos, { passive: true });

// ---- os quadros: passar por cima troca o cartaz inteiro
function vestir(a) {
  const novo = a ? { texto: a.dataset.nome, cor: a.dataset.letra } : { texto: TITULO, cor: CREME }; if (novo.texto === agora.texto) return; agora = novo; quieto = 0;
  if (a) { palco.style.setProperty('--fundo', a.dataset.fundo); palco.style.setProperty('--brilho', a.dataset.brilho); } else { palco.style.removeProperty('--fundo'); palco.style.removeProperty('--brilho'); }
  if (parado) { cor = novo.cor; compor(novo.texto); } else troca = troca || .001;
}
faixa.querySelectorAll('a').forEach(a => { a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && vestir(a)); a.addEventListener('focus', () => a.matches(':focus-visible') && vestir(a)); a.addEventListener('blur', () => vestir(null)); });
faixa.addEventListener('pointerleave', () => vestir(null));

new IntersectionObserver(([e]) => { vista = e.isIntersecting; }).observe(palco);
addEventListener('resize', () => { if (Math.abs(palco.clientWidth - W) > 1 || Math.abs($('#cena').clientHeight - H) > 1) medir(); });
medir(); requestAnimationFrame(quadro);
foto.decode().catch(() => {}).then(() => { T = Math.max(T, 0); });
window.__yago = { get T() { return T; }, set T(v) { T = v; }, pontas, vestir: i => vestir(i == null ? null : faixa.querySelectorAll('a')[i]), calar: () => { quieto = -1e9; }, get p() { return p; } };
