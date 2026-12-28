// Tudo que vem depois da abertura. A mesma regra em toda parte: barras que crescem, puxadas de duas em duas.
import { svg } from './letras.js';
import { letreiro } from './letreiro.js';
import { PERGUNTAS, QUADROS, LIVROS, lista } from './dados.js';
const raiz = document.documentElement, $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mini = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// ---- tocador: o vídeo só carrega quando alguém pede
const toca = $('#tocador'); let titulo = '';
function tocar(id, nome) { titulo = nome; $('b', toca).textContent = nome; $('a', toca).href = `https://www.youtube.com/watch?v=${id}`; const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`; f.title = nome; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; $('.tela', toca).replaceChildren(f); toca.showModal(); }
toca.addEventListener('close', () => $('.tela', toca).replaceChildren()); toca.addEventListener('click', e => { if (e.target === toca || e.target.matches('button')) toca.close(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-video]'); if (b) tocar(b.dataset.video, b.dataset.titulo); });

// ---- perguntas: uma dúvida, três doses
{ const casa = $('#perguntas'), carta = $('.carta', casa), h = $('h2', carta), doses = $$('[data-dose]', casa), ol = $('.doses', casa); let i = 0;
  const servir = () => {
    const p = PERGUNTAS[i], liv = LIVROS.find(l => l.id === p.l), [a, b, c] = doses; h.textContent = p.q;
    a.dataset.video = p.v[0]; a.dataset.titulo = p.q; $('b', a).textContent = 'Ver minha resposta'; $('span', a).textContent = p.v[1]; a.style.setProperty('--foto', `url(${mini(p.v[0])})`);
    b.href = lista(p.s[2]); $('b', b).textContent = p.s[0]; $('span', b).innerHTML = `<i>${p.s[1]}</i> vídeos`; $('b', c).textContent = liv.titulo; $('span', c).textContent = 'Meu livro'; c.dataset.livro = liv.id; c.style.setProperty('--foto', `url(${liv.capa})`);
    if (!parado) { ol.classList.remove('cresce'); void ol.offsetWidth; ol.classList.add('cresce'); }
  };
  const proxima = lado => {
    if (!parado) { const vai = carta.cloneNode(true); vai.setAttribute('aria-hidden', 'true'); vai.removeAttribute('aria-live'); carta.after(vai); vai.animate([{ transform: 'rotate(-1.6deg)' }, { transform: `translate(${lado * 115}%, -14%) rotate(${lado * 22}deg)`, opacity: .9 }], { duration: 460, easing: 'cubic-bezier(.5,0,.8,.5)' }).onfinish = () => vai.remove(); carta.animate([{ transform: 'rotate(2.4deg) scale(.97)' }, { transform: 'rotate(-1.6deg)' }], { duration: 420, delay: 60, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' }); }
    i = (i + 1) % PERGUNTAS.length; servir();
  };
  $('.outra', casa).addEventListener('click', () => proxima(-1)); let x0 = null; carta.addEventListener('pointerdown', e => { x0 = e.clientX; }); addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) proxima(Math.sign(e.clientX - x0)); x0 = null; });
  servir(); ol.classList.remove('cresce'); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ol.classList.add(parado ? 'pronta' : 'cresce'); o.disconnect(); } }, { threshold: .35 }).observe(ol);
}

// ---- quadros: seis faixas, uma aberta
{ const casa = $('.faixas');
  casa.innerHTML = QUADROS.map((q, i) => `<article class="faixa" style="--f:${q.fundo};--l:${q.letra};--b:${q.botao}"><h3><button type="button" aria-expanded="false" aria-controls="q${i}" aria-label="${q.nome.replace('|', ' ')}">${svg(q.nome.replace('|', ' '), 240)}</button></h3>
    <div class="dentro" id="q${i}"><div><div class="nome">${q.nome.split('|').map(p => svg(p)).join('')}</div><p>${q.dito}</p>
    <ul>${q.v.map(([id, t, d]) => `<li><button type="button" data-video="${id}" data-titulo="${t.replace(/"/g, '&quot;')}"><span><img src="${mini(id)}" alt="" loading="lazy" width="480" height="270"><i>${d}</i></span>${t}</button></li>`).join('')}</ul><a class="botao" href="${lista(q.lista)}" target="_blank" rel="noopener">${q.ver}</a></div></div></article>`).join('');
  const F = $$('.faixa', casa), abrir = n => F.forEach((f, i) => { const on = i === n; f.classList.toggle('on', on); $('h3 button', f).setAttribute('aria-expanded', on); $('.dentro', f).inert = !on; }); let espera;
  F.forEach((f, i) => { $('h3 button', f).addEventListener('click', () => abrir(i)); f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && innerWidth > innerHeight) { clearTimeout(espera); espera = setTimeout(() => abrir(i), 90); } }); f.addEventListener('pointerleave', () => clearTimeout(espera)); }); abrir(0);
}

// ---- livros: lombadas em pé, como letras
{ const casa = $('.estante'), painel = $('.aberto'), capa = $('.capa img'), alturas = [78, 88, 70, 82, 66, 74, 62, 90, 84, 68, 86, 76, 72, 80, 71, 67, 63, 73, 79, 69, 92, 75, 81];
  casa.innerHTML = LIVROS.map((l, i) => `<button type="button" class="lombada" aria-pressed="false" aria-label="${l.titulo}" style="--f:${l.fundo};--l:${l.letra};--h:${alturas[i]};--n:${l.lombada.length}">${svg(l.lombada, 240)}</button>`).join('');
  const B = $$('.lombada', casa); let atual = -1;
  const puxar = (n, rolar = true) => { if (n === atual) return; atual = n; const l = LIVROS[n]; B.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); $('h2', painel).textContent = l.titulo; $('.sobre', painel).textContent = l.texto; $('.botao', painel).href = l.link; painel.style.setProperty('--f', l.fundo); capa.src = l.capa; capa.alt = `Capa de ${l.titulo}`; if (!parado) $('.capa', painel).animate([{ transform: 'translateY(34%) rotate(5deg) scaleY(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,1.25,.35,1)' }); if (rolar) casa.scrollTo({ left: B[n].offsetLeft - casa.clientWidth / 2 + B[n].offsetWidth / 2, behavior: parado ? 'auto' : 'smooth' }); };
  B.forEach((b, i) => b.addEventListener('click', () => puxar(i))); puxar(0, false);
  if (!parado) { casa.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const m = B.map(b => b.offsetLeft + b.offsetWidth / 2 - casa.scrollLeft), x = e.clientX - casa.getBoundingClientRect().left; let k = 0; for (let j = 0; j < m.length - 1; j++) if (Math.abs((m[j] + m[j + 1]) / 2 - x) < Math.abs((m[k] + m[k + 1]) / 2 - x)) k = j; B.forEach((b, j) => b.style.setProperty('--p', [1, .4, .13][j < k ? k - j : j > k + 1 ? j - k - 1 : 0] ?? 0)); }); casa.addEventListener('pointerleave', () => B.forEach(b => b.style.setProperty('--p', 0))); }
  document.addEventListener('click', e => { const a = e.target.closest('[data-livro]'); if (a) puxar(LIVROS.findIndex(l => l.id === a.dataset.livro)); });
}

// ---- letreiros, dentes entre as partes e cor do topo
$$('canvas.letreiro').forEach(t => letreiro(t, { PRAZER: (u, s) => .93 + .06 * Math.sin(u * 8 - s * .5), PERGUNTE: (u, s) => .8 + .16 * Math.sin(u * 8 + s * .4)}[t.dataset.texto] ?? ((u, s) => Math.min(1, .74 + .3 * Math.exp(-(((u - .47) / .16) ** 2)) + .09 * Math.sin(u * 8 - s * .45)))));
$$('.pente').forEach(s => { const d = document.createElement('div'); d.className = 'dentes'; d.ariaHidden = 'true'; let r = 7; d.innerHTML = Array.from({ length: 26 }, () => { r = r * 16807 % 2147483647; return `<i style="--a:${(.25 + .75 * (r % 1000) / 1000).toFixed(2)}"></i>`; }).join(''); s.prepend(d); });
// O topo toma a cor da parte em que está. Descendo, sai da frente; subindo, volta com fundo para não brigar com o texto
const partes = $$('main > section'), topo = $('header'); let y0 = scrollY;
const tingir = () => {
  const s = partes.filter(q => q.getBoundingClientRect().top <= 46).at(-1) ?? partes[0], inicio = s.id === 'abertura', dentro = !inicio && s.getBoundingClientRect().top < -24, claro = inicio ? !parado && scrollY / (s.offsetHeight - innerHeight) > .24 : 'tinta' in s.dataset;
  raiz.classList.toggle('claro', claro); if (Math.abs(scrollY - y0) > 6) { topo.classList.toggle('fora', scrollY > y0 && dentro); y0 = scrollY; } topo.style.background = dentro ? (claro ? 'url(img/grao.png) 0 0/130px, #F1E2B6' : getComputedStyle(s).backgroundColor) : '';
};
addEventListener('scroll', tingir, { passive: true }); addEventListener('resize', tingir); tingir();
$$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').hidePopover()));
