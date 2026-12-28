// Um letreiro menor, para as outras partes: as barras sobem, viram letras e o mouse puxa duas por vez.
import { pintar, soletrar, RESPIRO } from './letras.js';
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches, prende = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mistura = (a, b, t) => a + (b - a) * t;
const freia = v => 1 - (1 - prende(v)) ** 4, desliza = v => (v = prende(v), v < .5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2);
const mouse = { x: 0, y: -1e4 }; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { mouse.y = -1e4; });

// o par de letras vizinhas mais perto de um ponto: são os dois dedos
export function puxar(l, x, alvo, forca, altura) {
  let i = 0; for (let j = 0; j < l.length - 1; j++) if (Math.abs((l[j].meio + l[j + 1].meio) / 2 - x) < Math.abs((l[i].meio + l[i + 1].meio) / 2 - x)) i = j;
  l.forEach((q, j) => { const d = j < i ? i - j : j > i + 1 ? j - i - 1 : 0, w = [1, .42, .14][d] ?? 0; altura[j] = mistura(altura[j], alvo, w * forca); });
}

export function letreiro(tela, onda = u => .86 + .12 * Math.sin(u * 7)) {
  const c = tela.getContext('2d'), texto = tela.dataset.texto; let W = 1, H = 1, dpr = 1, l = [], T = parado ? 9 : -1, tempo = Math.random() * 9, antes = 0, vista = false, perto = 0;
  const medir = () => {
    W = tela.clientWidth; H = tela.clientHeight; if (!W || !H) return; dpr = Math.min(devicePixelRatio || 1, 2); tela.width = W * dpr; tela.height = H * dpr;
    const q = soletrar(texto), m = Math.max(16, W * .017), k = (W - m * 2) / q.reduce((a, o) => a + o.w + RESPIRO, -RESPIRO); let x = m; l = q.map(o => { const r = { ...o, k, meio: x + o.w * k / 2, h: null, v: 0 }; x += (o.w + RESPIRO) * k; return r; }).filter(o => o.ch !== ' '); if (!vista) pinta(0);
  };
  function pinta(dt) {
    const cx = tela.getBoundingClientRect(), mx = mouse.x - cx.left, my = mouse.y - cx.top, toca = !parado && T > 1.1 && my > -40 && my < H; perto += ((toca ? 1 : 0) - perto) * (1 - Math.exp(-dt * 6));
    const A = l.map(q => H * onda(q.meio / W, parado ? 0 : tempo) * (1 - .16 * perto)); if (toca) puxar(l, mx, prende(H - my + 8, H * .16, H), 1, A);
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.fillStyle = getComputedStyle(tela).color;
    l.forEach((q, i) => { const longe = Math.abs(q.meio / W - .5) * 2, t0 = .5 + longe * .4, abre = desliza((T - t0) / .5);
      if (parado || (q.h === null && T > 2)) { q.h = A[i]; q.v = 0; } else if (T < t0) { q.h = H * .78 * freia((T - longe * .3) / .6); q.v = 0; } else for (let s = 0; s < 2; s++) { q.v += ((A[i] - q.h) * 170 - q.v * 19) * dt / 2; q.h += q.v * dt / 2; }
      if (q.h > 1) pintar(c, q, H - q.h, H, 0, abre); });
  }
  const quadro = ms => { if (!vista) return; requestAnimationFrame(quadro); const dt = Math.min((ms - antes) / 1000, .04); antes = ms; tempo += dt; if (T >= 0) T += dt; pinta(dt); };
  new IntersectionObserver(es => { const e = es.at(-1); if (T < 0 && e.intersectionRatio > .25) T = 0; if (e.isIntersecting && !vista) { vista = true; antes = performance.now(); requestAnimationFrame(quadro); } else if (!e.isIntersecting) vista = false; }, { threshold: [0, .3] }).observe(tela);
  new ResizeObserver(medir).observe(tela);
}
