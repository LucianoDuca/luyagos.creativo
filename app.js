// Estudio Creativo L&A · interacciones

// LinkedIn de cada una: pegar acá la URL de su perfil.
// Si queda vacío, el botón lleva a la búsqueda de su nombre en LinkedIn.
const LINKEDIN = {
  luciana: '',
  agostina: ''
};
const NOMBRES = { luciana: 'Luciana Aranda', agostina: 'Agostina Lopez' };
const INSTAGRAM_DM = 'https://ig.me/m/luyagos.creativo';

document.querySelectorAll('[data-linkedin]').forEach(a => {
  const k = a.dataset.linkedin;
  a.href = LINKEDIN[k] || 'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(NOMBRES[k]);
});

document.getElementById('anio').textContent = new Date().getFullYear();

// menú del celular
const ham = document.getElementById('hamburguesa');
const menu = document.getElementById('menu');
const velo = document.getElementById('velo');
function menuAbierto(si) {
  menu.classList.toggle('abierto', si);
  velo.classList.toggle('visible', si);
  document.body.classList.toggle('menu-abierto', si);
  ham.setAttribute('aria-expanded', si);
  ham.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
}
ham.addEventListener('click', () => menuAbierto(!menu.classList.contains('abierto')));
velo.addEventListener('click', () => menuAbierto(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuAbierto(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') menuAbierto(false); });
matchMedia('(min-width: 921px)').addEventListener('change', e => { if (e.matches) menuAbierto(false); });

// sección activa en el menú
const enlaces = [...menu.querySelectorAll('a[href^="#"]')];
const obsSec = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => obsSec.observe(s));

// puntitos del carrusel de servicios (celular)
const tarjetas = document.querySelector('.tarjetas');
const puntos = [...document.querySelectorAll('.puntos i')];
tarjetas.addEventListener('scroll', () => {
  const t = tarjetas.children[0];
  if (!t) return;
  const i = Math.round(tarjetas.scrollLeft / (t.offsetWidth + 16));
  puntos.forEach((p, k) => p.classList.toggle('activo', k === Math.min(i, puntos.length - 1)));
}, { passive: true });

// aparecer al hacer scroll
const obs = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      const hermanos = [...e.target.parentElement.querySelectorAll(':scope > .revelar')];
      e.target.style.transitionDelay = Math.max(0, hermanos.indexOf(e.target)) * 90 + 'ms';
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach(el => obs.observe(el));

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// pétalos de fondo
if (!quieto) {
  const cont = document.querySelector('.petalos');
  const formas = ['✿', '♡', '✦', '❀'];
  for (let i = 0; i < (innerWidth < 640 ? 8 : 14); i++) {
    const p = document.createElement('span');
    p.className = 'petalo';
    p.textContent = formas[i % formas.length];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = 10 + Math.random() * 14 + 'px';
    p.style.animationDuration = 14 + Math.random() * 16 + 's';
    p.style.animationDelay = -Math.random() * 30 + 's';
    cont.appendChild(p);
  }

  // chispitas que siguen al mouse
  let ultimo = 0;
  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const ahora = performance.now();
    if (ahora - ultimo < 70) return;
    ultimo = ahora;
    const c = document.createElement('span');
    c.className = 'chispa';
    c.textContent = Math.random() > .5 ? '✦' : '♡';
    c.style.left = e.clientX + 'px';
    c.style.top = e.clientY + 'px';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 900);
  });
}

// test "¿Qué necesita tu marca?"
const PREGUNTAS = [
  { t: '¿En qué momento está tu marca?', o: [
    ['Recién arranca, todavía no tiene cara', 'identidad'],
    ['Ya existe, pero no se ve como quiero', 'identidad'],
    ['Se ve linda, pero no me trae clientes', 'estrategia'],
    ['No tengo tiempo para las redes', 'contenido'] ] },
  { t: '¿Qué te gustaría que pase en 3 meses?', o: [
    ['Que me reconozcan a primera vista', 'identidad'],
    ['Tener un plan claro de qué publicar', 'estrategia'],
    ['Redes activas sin que me quite el sueño', 'contenido'],
    ['Saber por dónde empezar', 'asesoria'] ] },
  { t: '¿Cómo preferís trabajar?', o: [
    ['Que lo hagan por mí, de punta a punta', 'contenido'],
    ['Juntas, con un plan que yo pueda seguir', 'estrategia'],
    ['Una charla para ordenar ideas', 'asesoria'],
    ['Empezar por la base: la marca', 'identidad'] ] }
];
const RESULTADOS = {
  identidad: ['Identidad de marca', 'Tu marca necesita una cara propia: logo, colores y voz que se reconozcan en todos lados.'],
  estrategia: ['Estrategia', 'Ya tenés marca: ahora necesita un plan para llegar a las personas correctas.'],
  contenido: ['Redes y contenido', 'Necesitás redes constantes y lindas, sin que te consuman todo el tiempo.'],
  asesoria: ['Asesoría 1 a 1', 'Lo primero es ordenar ideas: una charla con nosotras y salís con próximos pasos.']
};
const app = document.getElementById('test-app');
let paso = 0, votos = {};

function pintar() {
  if (paso < PREGUNTAS.length) {
    const q = PREGUNTAS[paso];
    app.innerHTML = `<div class="pregunta aparecer">
      <div class="progreso"><span style="width:${(paso / PREGUNTAS.length) * 100}%"></span></div>
      <h3>${q.t}</h3>
      <div class="opciones">${q.o.map((o, i) => `<button class="opcion" data-i="${i}">${o[0]}</button>`).join('')}</div>
    </div>`;
    app.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
      const k = q.o[b.dataset.i][1];
      votos[k] = (votos[k] || 0) + 1;
      paso++; pintar();
    }));
  } else {
    const gana = Object.entries(votos).sort((a, b) => b[1] - a[1])[0][0];
    const [titulo, texto] = RESULTADOS[gana];
    app.innerHTML = `<div class="resultado aparecer">
      <div class="progreso"><span style="width:100%"></span></div>
      <p>Tu marca necesita…</p>
      <div class="grande">${titulo}</div>
      <p>${texto}</p>
      <div class="acciones">
        <a class="btn" href="${INSTAGRAM_DM}" target="_blank" rel="noopener">Contanos tu proyecto ♡</a>
        <button class="btn btn-borde" id="otra-vez">Hacerlo de nuevo</button>
      </div>
    </div>`;
    document.getElementById('otra-vez').addEventListener('click', () => { paso = 0; votos = {}; pintar(); });
  }
}
pintar();
