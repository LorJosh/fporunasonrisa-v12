'use strict';
const TEL = '573173679192';
const nf = new Intl.NumberFormat('es-CO');
const $ = (s, r = document) => r.querySelector(s);

// Menú móvil: se cierra al elegir, con Escape o al tocar fuera
const menu = $('.menu');
document.addEventListener('click', (e) => { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });

menu.addEventListener('focusout', (e) => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });

// Las animaciones solo corren a la vista y se pueden pausar
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const pausas = document.querySelectorAll('.pausa');
const ver = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('viva', e.isIntersecting)), { threshold: 0.15 });
document.querySelectorAll('.barco, .olas, .mapa, .casas').forEach((el) => ver.observe(el));
const mostrarPausa = () => pausas.forEach((b) => { b.hidden = quieto.matches; });
mostrarPausa();
quieto.addEventListener('change', mostrarPausa);
pausas.forEach((b) => b.addEventListener('click', () => {
  const p = document.documentElement.classList.toggle('pausado');
  pausas.forEach((x) => { x.textContent = p ? 'Reanudar movimiento' : 'Pausar movimiento'; });
}));

// En el teléfono las cargas se deslizan y la lancha levanta la que se está viendo
const pista = $('.cuatro');
if (pista) {
  const movil = matchMedia('(max-width: 599px)');
  const carga = $('.carga');
  const cual = () => {
    const max = pista.scrollWidth - pista.clientWidth;
    if (movil.matches && max > 0) carga.dataset.ver = Math.round(pista.scrollLeft / max * 3) + 1; else delete carga.dataset.ver;
  };
  const modo = () => {
    if (movil.matches) { pista.tabIndex = 0; pista.setAttribute('role', 'group'); pista.setAttribute('aria-label', 'Lo que viaja en la lancha, desliza para ver más'); }
    else for (const a of ['tabindex', 'role', 'aria-label']) pista.removeAttribute(a);
    cual();
  };
  pista.addEventListener('scroll', cual, { passive: true });
  movil.addEventListener('change', modo);
  modo();
  for (const a of document.querySelectorAll('.lancha a')) a.addEventListener('click', (e) => {
    if (!movil.matches) return;
    e.preventDefault();
    const art = $(a.getAttribute('href'));
    art.tabIndex = -1;
    art.focus({ preventScroll: true });
    art.scrollIntoView({ block: 'nearest', inline: 'start', behavior: quieto.matches ? 'auto' : 'smooth' });
  });
}

// La lista de comunidades y el mapa se resaltan juntos
for (const li of document.querySelectorAll('.coms li')) {
  const par = [li, $(`.pto[data-com="${li.dataset.com}"]`)];
  for (const el of par) {
    el.addEventListener('pointerenter', () => par.forEach((x) => x.classList.add('on')));
    el.addEventListener('pointerleave', () => par.forEach((x) => x.classList.remove('on')));
  }
}

const DESTINO = { fondo: 'Apadrinamiento', vivienda: 'Viviendas Dignas', salud: 'Misión Médica' };
const monto = (d) => Number(d.get('monto') === 'otro' ? d.get('otro').replace(/\D/g, '') : d.get('monto'));
const val = (d, k) => d.get(k).trim();
const soy = (n) => (n ? `Hola, soy ${n}. ` : 'Hola. ');

// Cada formulario arma su mensaje; nada se envía a un servidor
const MENSAJE = {
  aporte(d) {
    const m = monto(d);
    return `${soy(val(d, 'nombre'))}Quiero hacer un aporte ${d.get('frecuencia') === 'mensual' ? 'mensual' : 'único'}${m ? ` de $\u00a0${nf.format(m)}` : ''} para ${DESTINO[d.get('destino')]}.${d.get('certificado') ? ' ¿Pueden darme certificado de donación?' : ''} ¿Me comparten los datos para hacerlo?`;
  },
  salud: (d) => `${soy(val(d, 'v-nombre'))}Quiero ser parte de la Misión Médica ${d.get('modo')}. Mi área es: ${d.get('v-area').toLowerCase()}.${val(d, 'v-ciudad') ? ` Estoy en ${val(d, 'v-ciudad')}.` : ''} ¿Cómo sigo?`,
  empresa: (d) => `${soy(val(d, 'e-nombre'))}${val(d, 'e-empresa') ? `Escribo de ${val(d, 'e-empresa')}. ` : ''}Nos interesa apoyar ${d.get('e-linea')}. ¿Podemos conversar?`,
};

const marcar = (input, mal) => {
  if (mal) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  document.getElementById(`${input.id}-e`).hidden = !mal;
  return mal;
};

for (const form of document.querySelectorAll('form[data-wa]')) {
  const caja = form.parentElement, previa = $('[data-previa]', caja), estado = $('.estado', caja);
  const texto = () => MENSAJE[form.dataset.wa](new FormData(form));
  const { otro } = form.elements;

  if (otro) {
    const q = new URLSearchParams(location.search);
    for (const k of ['destino', 'monto', 'frecuencia']) {
      const r = [...form.elements[k]].find((x) => x.value === q.get(k));
      if (r) r.checked = true;
    }
  }
  const pintar = () => {
    if (otro) $('#otro-c').hidden = form.elements.monto.value !== 'otro';
    previa.textContent = texto();
    estado.textContent = '';
  };

  form.addEventListener('input', (e) => {
    if (e.target === otro) { const n = otro.value.replace(/\D/g, '').slice(0, 10); otro.value = n && nf.format(n); }
    if (e.target.hasAttribute('aria-invalid')) marcar(e.target, false);
    pintar();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const malos = [...form.querySelectorAll('input[required]')].filter((i) => marcar(i, i.value.trim().length < 2));
    if (otro && marcar(otro, form.elements.monto.value === 'otro' && monto(new FormData(form)) < 10000)) malos.unshift(otro);
    if (malos.length) return malos[0].focus();
    window.open(`https://wa.me/${TEL}?text=${encodeURIComponent(texto())}`, '_blank', 'noopener');
    estado.textContent = 'Abrimos WhatsApp en otra pestaña. Si no apareció, copia el mensaje y envíalo al +57 317 367 9192.';
  });
  $('[data-copiar]', caja).addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(texto()); estado.textContent = 'Mensaje copiado.'; }
    catch { getSelection().selectAllChildren(previa); estado.textContent = 'El mensaje quedó seleccionado: cópialo desde ahí.'; }
  });
  pintar();
  $('[type=submit]', form).disabled = false;
  addEventListener('pageshow', pintar); // el navegador puede restaurar valores al volver atrás
}
