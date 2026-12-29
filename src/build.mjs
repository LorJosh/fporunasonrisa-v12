// Genera las 4 páginas HTML. Uso: node src/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const mapa = JSON.parse(readFileSync(new URL('mapa.json', import.meta.url)));
const SITE = 'https://lorjosh.github.io/fporunasonrisa-v12/';
const TEL = '573173679192';
const wa = (t) => `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;

// anchos disponibles y proporción alto/ancho de cada foto
const FOTOS = { mesa: [[768, 1200, 1920], 0.5625], almuerzo: [[560, 1000], 0.563], consulta: [[560, 1000], 0.745], aula: [[560, 1000], 0.563], obra: [[640, 1200], 0.75], alba: [[768, 1200, 1920], 0.5625], 'casa-ladrillo': [[640, 1200], 0.5625], doctora: [[768, 1200], 0.5625], espera: [[768, 1200, 1920], 0.5625], companeras: [[560, 1000], 0.563], voluntaria: [[513], 1.333], lancha: [[519], 0.798], 'casa-madera': [[560, 1000], 0.745], voluntario: [[556], 1.23], comedor: [[560, 1000], 0.563], dominical: [[519], 0.798] };
const foto = (k, alt, sizes, extra = 'loading="lazy"') => {
  const [ws, r] = FOTOS[k], w = ws.at(-1);
  return `<img src="img/${k}-${w}.webp" srcset="${ws.map((n) => `img/${k}-${n}.webp ${n}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${Math.round(w * r)}" alt="${alt}" ${extra}>`;
};

const NAV = [['index.html#carga', 'Qué hacemos'], ['index.html#ruta', 'Dónde'], ['index.html#viviendas', 'Viviendas'], ['participar.html', 'Voluntarios y empresas'], ['transparencia.html', 'Transparencia']];
const enlaces = (pag) => NAV.map(([h, t]) => `<li><a href="${h}"${h === pag ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');

// Las tres cabezas del logo a bordo: BARCA navega en el mapa y barca adorna los encabezados
const BARCA = '<path d="M-30-10Q0 6 30-10Q22 16 0 16T-30-10Z"/><circle cx="-10" cy="-16" r="6" class="a"/><circle cx="0" cy="-12" r="6" class="b"/><circle cx="10" cy="-16" r="6" class="r"/>';
const barca = `<svg class="barca" viewBox="-50 -20 100 38" aria-hidden="true"><circle cx="-17" cy="-9" r="7.5" fill="#fff"/><circle cx="0" cy="-6" r="7.5" class="b"/><circle cx="17" cy="-9" r="7.5" class="r"/><path d="M-48-10Q0 10 48-10Q34 18 0 18T-48-10Z" fill="#1c2050"/><path d="M-48-10Q0 10 48-10Q0 15-48-10Z" fill="#fff"/></svg>`;
const layout = ({ pag, title, desc, main, base = '' }) => `<!DOCTYPE html>
<html lang="es-CO">
<head>
<meta charset="utf-8">
${base}<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; form-action 'self'; base-uri 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<!-- Borrador: quitar esta línea al publicar en fporunasonrisa.org -->
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:url" content="${SITE}${pag === 'index.html' ? '' : pag}">
<meta property="og:image" content="${SITE}img/mesa-1200.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&amp;family=Gabarito:wght@700;800&amp;display=swap">
<link rel="stylesheet" href="estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cab">
<a class="marca" href="index.html"><img src="img/logo.png" width="469" height="188" alt="Fundación Por Una Sonrisa, inicio"></a>
<nav class="nav" aria-label="Principal"><ul>${enlaces(pag)}</ul></nav>
<a class="btn" href="aportar.html"${pag === 'aportar.html' ? ' aria-current="page"' : ''}>Aportar</a>
<details class="menu"><summary>Menú</summary><nav aria-label="Menú móvil"><ul>${enlaces(pag)}</ul></nav></details>
</header>
<main id="contenido">
${main}
</main>
<footer class="pie">
<div class="caja pie-g">
<div><p class="pie-n">Fundación Por Una Sonrisa</p><p>Bahía Málaga, Buenaventura<br>Valle del Cauca, Colombia</p></div>
<ul>${enlaces('')}</ul>
<ul><li><a href="aportar.html">Aportar</a></li><li><a href="https://wa.me/${TEL}">WhatsApp +57&nbsp;317&nbsp;367&nbsp;9192</a></li><li><a href="transparencia.html#datos">Tus datos</a></li></ul>
</div>
<p class="caja nota">Propuesta de diseño en revisión. La Fundación debe confirmar cifras, textos y permisos de imagen antes de la publicación definitiva.</p>
</footer>
<script src="sitio.js"></script>
</body>
</html>
`;

/* ---------- Piezas ---------- */
const lancha = `<svg class="lancha" viewBox="0 0 1200 420" role="group" aria-label="Lancha cargada: elige un bulto para ver a dónde va">
<g class="bote">
<a href="#mercado" aria-label="El mercado"><rect class="toque" x="40" y="70" width="230" height="230"/><g class="c c1"><path d="M66 216V128q0-14 14-16l8-16h34l8 16q14 2 14 16v96z" fill="#fff"/><path d="M118 96h4l8 16q14 2 14 16v96h-22z" fill="#dfe3ee"/><path d="M88 96h34l4 9H84z" fill="#b9252c"/><path d="M160 156q-6-46 16-60 4 38 8 60zm26 0q-4-52 18-66 6 40 4 66zm26 0q2-48 26-56 0 34-6 56z" fill="#3f8f3c"/><path d="M152 150h100v90H152z" fill="#a8622b"/><path d="M152 150h100v18H152zm0 32h100v18H152z" fill="#c97f41"/></g></a>
<a href="#equipo-medico" aria-label="El equipo médico"><rect class="toque" x="345" y="70" width="230" height="230"/><g class="c c2"><path d="M420 146v-14q0-14 14-14h52q14 0 14 14v14" fill="none" stroke="#1c2050" stroke-width="10"/><rect x="376" y="144" width="168" height="126" rx="12" fill="#fff"/><path d="M516 144h16q12 0 12 12v114h-28z" fill="#dfe3ee"/><path d="M446 162h28v24h24v28h-24v24h-28v-24h-24v-28h24z" fill="#1d4fa8"/></g></a>
<a href="#cuadernos" aria-label="Los cuadernos"><rect class="toque" x="635" y="70" width="230" height="230"/><g class="c c3"><path d="M690 146l108-34 6 18-108 34-20 0z" fill="#e2702a"/><path d="M690 146l6 18-20 0z" fill="#f7dcb4"/><path d="M798 112l12-4q8 0 8 14l-14 8z" fill="#e58a94"/><rect x="668" y="162" width="152" height="30" rx="4" fill="#3f8f3c"/><rect x="680" y="168" width="140" height="18" fill="#fff"/><rect x="684" y="194" width="150" height="30" rx="4" fill="#1d4fa8"/><rect x="684" y="200" width="138" height="18" fill="#fff"/><rect x="672" y="226" width="160" height="40" rx="4" fill="#b9252c"/><rect x="684" y="232" width="148" height="18" fill="#fff"/></g></a>
<a href="#ladrillos" aria-label="Los ladrillos"><rect class="toque" x="900" y="70" width="230" height="230"/><g class="c c4">${[[912, 200], [980, 200], [1048, 200], [946, 166], [1014, 166], [980, 132]].map(([x, y]) => `<path d="M${x} ${y}h64v${y === 200 ? 46 : 31}h-64z" fill="#c8512f"/><path d="M${x} ${y + 24}h64v7h-64z" fill="#9c3a1f"/><path d="M${x + 9} ${y + 7}h12v11h-12zm17 0h12v11h-12zm17 0h12v11h-12z" fill="#7d2c16"/>`).join('')}</g></a>
<path d="M20 172Q600 350 1180 172Q1090 410 600 410Q110 410 20 172Z" fill="#1c2050"/>
<path d="M20 172Q600 350 1180 172L1166 200Q600 376 34 200Z" fill="#fff"/>
<path id="borda" d="M90 236Q600 408 1110 236" fill="none"/>
<text class="rotulo"><textPath href="#borda" startOffset="50%" text-anchor="middle">POR UNA SONRISA</textPath></text>
</g>
</svg>`;
const olas = `<svg class="olas" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18${'q50-24 100 0t100 0'.repeat(7)}V40H0z"/></svg>`;

// nombre, texto, desplazamiento de la etiqueta en el mapa
const COM = [
  ['La Sierpe', 'Aquí empezó el comedor escolar: en madera en 2016, en ladrillo y cerámica desde 2021.', -18, 26, 'end'],
  ['Miramar', 'Su comedor abrió el 4 de octubre de 2022 para estudiantes de las cuatro comunidades.', 20, 4, 'start'],
  ['La Plata', 'En la isla del mismo nombre. Sus estudiantes se benefician del comedor de Miramar.', 20, 10, 'start'],
  ['Mangaña', 'Al fondo de la bahía. Sus estudiantes también se benefician del comedor de Miramar.', -20, 6, 'end'],
];
const slug = (s) => s.toLowerCase().replace('ñ', 'n').replace(/\s/g, '-');
const [bx, by] = mapa.p.Buenaventura;
const mapaSvg = `<svg class="mapa" viewBox="110 10 870 750" role="img" aria-label="Mapa: la ruta en lancha sale de Buenaventura, bordea la costa del Pacífico y entra a Bahía Málaga hasta La Sierpe, Miramar, La Plata y Mangaña">
<path class="tierra" fill-rule="evenodd" d="${mapa.d}"/>
<path class="ruta" d="M868 562Q810 610 775 645T640 705Q540 720 430 712T285 630Q250 560 252 480T290 300Q330 235 400 245T452 288"/>
<path class="ruta" d="M425 252Q450 250 468 268M425 250Q440 200 480 186M425 250Q425 190 432 130T440 104"/>
<g class="pto puerto"><circle cx="${bx}" cy="${by}" r="10"/><text x="${bx + 72}" y="${by - 30}" text-anchor="end">Buenaventura</text></g>
${COM.map(([n, , dx, dy, a]) => { const [x, y] = mapa.p[n]; return `<g class="pto" data-com="${slug(n)}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x + dx}" y="${y + dy}" text-anchor="${a}">${n}</text></g>`; }).join('\n')}
<g class="viajera" aria-hidden="true">${BARCA}</g>
<text class="mar" x="135" y="640">Océano</text><text class="mar" x="135" y="672">Pacífico</text>
</svg>`;

const pausa = '<button class="pausa" type="button" hidden>Pausar movimiento</button>';
const casa = (c) => `<svg viewBox="0 0 40 40" class="${c}" aria-hidden="true"><use href="#casa"/></svg>`;
const casas = Array.from({ length: 75 }, (_, i) => casa(i < 8 ? 'si' : i === 8 ? 'sig' : 'no')).join('');

const chips = (name, ops, sel) => `<div class="chips">${ops.map(([v, t]) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${v === sel ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const M = (n) => [String(n), `$\u00a0${n.toLocaleString('es-CO')}`];
const faq = (qs) => qs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
const vista = (txt) => `<div class="vista"><p class="vista-t">Este es el mensaje que verás en tu WhatsApp</p><p class="globo" data-previa>${txt}</p><button class="btn claro" type="button" data-copiar>Copiar mensaje</button><p class="chico">Esta página no guarda ni envía tus datos: solo escribe el mensaje. Tú decides si lo mandas al +57 317 367 9192. <a href="transparencia.html#datos">Más sobre tus datos</a>.</p><p class="estado" role="status"></p></div>`;
const campo = (id, label, attrs, error) => `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="text" aria-describedby="${id}-e" ${attrs}><p class="error" id="${id}-e" hidden>${error}</p></div>`;
const lista = (id, label, ops) => `<div class="campo"><label for="${id}">${label}</label><select id="${id}" name="${id}">${ops.map((o) => `<option>${o}</option>`).join('')}</select></div>`;
const enviar = `<button class="btn grande" type="submit" disabled>Abrir WhatsApp con el mensaje</button><noscript><p>Este formulario necesita JavaScript. También puedes <a href="https://wa.me/${TEL}">escribir directamente por WhatsApp</a>.</p></noscript>`;
const T4 = '(min-width:1000px) 290px, (min-width:600px) 45vw, 92vw';

/* ---------- Inicio ---------- */
const inicio = `<section class="hero">
<div class="hero-f">
${foto('mesa', 'Tres niños en la mesa amarilla del comedor, con sus platos servidos; el primero sonríe y levanta el pulgar', '100vw', 'fetchpriority="high"')}
<svg class="sonrisa" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="fondo" d="M0 70Q50 118 100 70V101H0Z"/><path class="trazo" d="M0 70Q50 110 100 70Q50 124 0 70Z"/></svg>
</div>
<div class="caja hero-t">
<h1>Aquí todo llega en&nbsp;lancha.</h1>
<div><p class="intro">El mercado, los cuadernos, el equipo médico y los ladrillos cruzan hasta Bahía Málaga, en Buenaventura. Así acompañamos desde 2008 a <strong>141 niños de cuatro comunidades</strong>.</p>
<p class="acciones"><a class="btn grande" href="aportar.html">Me sumo</a><a class="enlace" href="#carga">Ver qué viaja</a></p></div>
</div>
</section>

<section class="carga" id="carga">
<div class="caja"><h2>Qué viaja en la lancha</h2></div>
<div class="caja barco">${lancha}</div>
<div class="agua">${olas}
<div class="caja">${pausa}</div>
<div class="caja cuatro">
<article id="mercado"><h3>El mercado</h3><p>Desayuno y almuerzo de lunes a viernes, todo el año. También en festivos, vacaciones y paros.</p>${foto('almuerzo', 'Una niña almuerza arroz, frijoles y pollo en la mesa amarilla del comedor', T4)}</article>
<article id="equipo-medico"><h3>El equipo médico</h3><p>Una o dos brigadas al año para niños y adultos, consulta virtual y un botiquín que se abastece cada mes.</p>${foto('consulta', 'Una mujer carga a un niño junto a un cartel pintado a mano que dice Aquí consulta médica', T4)}</article>
<article id="cuadernos"><h3>Los cuadernos</h3><p>Útiles, uniformes y refuerzo. Cada año, tres estudiantes ganan por mérito una beca que incluye portátil.</p>${foto('aula', 'Un estudiante lee su cuaderno en un salón de clases', T4)}</article>
<article id="ladrillos"><h3>Los ladrillos</h3><p>Casas con muros de ladrillo y piso de cerámica, levantadas con la mano de obra de la comunidad.</p>${foto('obra', 'Un hombre mide el piso de cerámica recién puesto, entre muros de ladrillo', T4)}</article>
</div>
<div class="caja domingo">${foto('dominical', 'Una mujer y dos niños escriben juntos, sentados en el piso', '(min-width:800px) 400px, 92vw')}<div><h3>Y los domingos, Escuela Dominical</h3><p>Manualidades y juegos para aprender sobre la palabra de Dios, con refrigerio y materiales para todos. La fe es la base de este proyecto.</p></div></div>
</div>
</section>

<section class="ruta-s" id="ruta">
<div class="caja ruta-g">
<div class="ruta-t"><h2>Cuatro comunidades, una bahía</h2>
<p>A estas comunidades se llega por mar: la lancha sale de Buenaventura, bordea la costa del Pacífico y entra a la bahía.</p></div>
<ul class="coms">${COM.map(([n, t]) => `<li data-com="${slug(n)}"><h3>${n}</h3><p>${t}</p></li>`).join('')}</ul>
<div class="ruta-m">${mapaSvg}
<figure>${foto('lancha', 'Varias personas descargan bultos de una lancha en la orilla', '(min-width:1000px) 290px, 92vw')}<figcaption>Descargue de la lancha Correo La Sierpe 2</figcaption></figure>
<p class="chico">Costa y ubicaciones: © <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>. El trazo de la ruta es ilustrativo.</p>${pausa}</div>
</div>
</section>

<section class="viv" id="viviendas">
<svg width="0" height="0" class="oculto" aria-hidden="true"><symbol id="casa" viewBox="0 0 40 40"><path class="muro" d="M7 18h26v18H7z"/><path class="techo" d="M2 19L20 5l18 14z"/><path class="puerta" d="M16 24h8v12h-8z"/></symbol></svg>
<div class="caja viv-g">
<div><h2>Ocho casas construidas. Hacen falta unas&nbsp;75.</h2>
<div class="casas" role="img" aria-label="75 casas dibujadas: 8 ya construidas, una marcada como la siguiente y el resto por construir">${casas}</div>
<ul class="leyenda"><li>${casa('si')}Construidas</li><li>${casa('sig')}La siguiente</li><li>${casa('no')}Por construir</li></ul></div>
<div class="viv-t">
<p>La humedad deteriora la madera, y muchas familias han vivido entre tablas, piso de tierra y tejas en mal estado. En las casas nuevas, los primeros niños conocieron el piso de cerámica y tienen espacios independientes.</p>
<p><a class="btn" href="aportar.html?destino=vivienda">Ayudar con la siguiente</a></p></div>
</div>
<div class="caja viv-f">
<figure class="gr">${foto('alba', 'Una mujer y tres niñas frente a una casa con muros de ladrillo', '(min-width:800px) 66vw, 92vw')}<figcaption>Alba Cecilia y sus tres niñas, frente a su casa de ladrillo</figcaption></figure>
<figure>${foto('casa-madera', 'Casa de tablas de madera y techo de zinc, con plantas en el balcón', '(min-width:800px) 32vw, 92vw')}<figcaption>Antes: tablas y tejas gastadas</figcaption></figure>
<figure>${foto('casa-ladrillo', 'Casa con muros de ladrillo, piso de cerámica y techo de zinc, con niñas asomadas a la ventana', '(min-width:800px) 32vw, 92vw')}<figcaption>Ahora: ladrillo y cerámica</figcaption></figure>
</div>
</section>

<section class="anos">
<div class="caja anos-g">
${foto('voluntario', 'Un hombre con la camiseta azul de la Fundación carga a un niño pequeño', '(min-width:800px) 420px, 92vw')}
<div><h2>Dieciocho años de ida y vuelta</h2>
<ol>
<li><b>2008</b><span>Nace la Fundación.</span></li>
<li><b>2016</b><span>La Sierpe estrena su primer comedor, en madera.</span></li>
<li><b>2021</b><span>Se construye uno mejor, en ladrillo y cerámica.</span></li>
<li><b>2022</b><span>Abre el comedor de Miramar.</span></li>
<li><b>Hoy</b><span>141 niños, cinco jornadas de salud realizadas y ocho casas construidas.</span></li>
</ol>
<p>Somos más de doce personas de distintas profesiones y trabajamos como voluntarias. <a href="participar.html">Hay lugar para ti</a>.</p></div>
</div>
</section>

<section class="banda">
<div class="caja banda-g">
<div><h2>¿Qué tal si juntos les devolvemos la esperanza?</h2><p class="intro">Tu aporte va a un fondo común que beneficia a los 141 niños, sin excepción.</p></div>
<form action="aportar.html" method="get"><fieldset><legend>¿Con cuánto quieres empezar?</legend>${chips('monto', [50000, 100000, 150000, 200000].map(M), '100000')}</fieldset>
<button class="btn grande" type="submit">Continuar</button><p class="chico">Todavía no pagas nada: en el siguiente paso eliges los detalles.</p></form>
</div>
</section>

<section class="caja faq"><h2>Antes de aportar</h2><div>
${faq([
  ['¿Cómo se paga?', 'Lo coordinas por WhatsApp con la Fundación. El pago en línea todavía no está disponible.'],
  ['¿Voy a apadrinar a un niño en particular?', 'No. Los aportes entran a un fondo común del que se benefician todos por igual. Así el apoyo de un niño no depende de una sola persona. <a href="transparencia.html#fondo">Ver los destinos del fondo</a>.'],
  ['¿Puedo cancelar un aporte mensual?', 'Sí. Escribe por el mismo WhatsApp para pausarlo o cancelarlo.'],
  ['¿Me dan certificado para la declaración de renta?', 'Pregúntalo antes de aportar. El descuento tributario depende de que la Fundación esté calificada en el Régimen Tributario Especial. <a href="transparencia.html#certificado">Qué preguntar</a>.'],
])}
</div></section>`;

/* ---------- Aportar ---------- */
const aportar = `<section class="banda pag"><div class="caja">${barca}<h1>Conviértete en superhéroe</h1><p class="intro">Así llama la Fundación a quienes apadrinan. Elige tu aporte y coordina los detalles por WhatsApp.</p></div></section>
<section class="caja form-g">
<form data-wa="aporte" novalidate>
<fieldset><legend>¿Qué quieres apoyar?</legend><div class="opciones">
${[['fondo', 'Apadrinamiento', 'Fondo común: alimentación, educación, salud y Escuela Dominical.'], ['vivienda', 'Viviendas Dignas', 'La siguiente casa de ladrillo para una familia.'], ['salud', 'Misión Médica', 'Brigadas, medicamentos y botiquín.']].map(([v, t, d], i) => `<label class="opcion"><input type="radio" name="destino" value="${v}"${i ? '' : ' checked'}><span><b>${t}</b>${d}</span></label>`).join('')}
</div></fieldset>
<fieldset><legend>¿Cada cuánto?</legend>${chips('frecuencia', [['mensual', 'Cada mes'], ['unica', 'Una sola vez']], 'mensual')}</fieldset>
<fieldset><legend>¿Cuánto?</legend>${chips('monto', [...[50000, 60000, 80000, 100000, 150000, 200000].map(M), ['otro', 'Otro valor']], '100000')}
<div class="campo" id="otro-c" hidden><label for="otro">Escribe el valor en pesos colombianos</label><input id="otro" name="otro" type="text" inputmode="numeric" autocomplete="off" aria-describedby="otro-e"><p class="error" id="otro-e" hidden>Escribe un valor desde $ 10.000.</p></div></fieldset>
<fieldset><legend>¿Quién aporta?</legend>${campo('nombre', 'Tu nombre', 'autocomplete="name" required', 'Escribe tu nombre para que sepan quién les habla.')}
<label class="check"><input type="checkbox" name="certificado"><span>Quiero preguntar por el certificado de donación</span></label></fieldset>
${enviar}
</form>
${vista('Hola. Quiero hacer un aporte mensual de $ 100.000 para Apadrinamiento.')}
</section>
<section class="foto-ancha">${foto('comedor', 'Niños y niñas almuerzan alrededor de la mesa amarilla del comedor escolar', '(min-width:900px) 50vw, 100vw')}<div><h2>Lo que pasa después</h2><ol class="pasos"><li>Envías el mensaje y la Fundación te responde por WhatsApp.</li><li>Te comparten los datos para hacer el aporte.</li><li>Haces el aporte y envías el comprobante por el mismo chat.</li></ol><p>Antes de transferir, confirma que la cuenta esté a nombre de la Fundación. Puedes pedir la <a href="transparencia.html#documentos">certificación bancaria</a>.</p></div></section>`;

/* ---------- Participar ---------- */
const participar = `<section class="banda pag"><div class="caja">${barca}<h1>Súbete a la lancha</h1><p class="intro">Puedes ayudar con tu profesión o con tu empresa.</p><p class="acciones"><a class="btn" href="#medicos">Trabajo en salud</a><a class="btn claro" href="#empresas">Tengo una empresa</a></p></div></section>
<div class="franja">${foto('espera', 'Mujeres y niños esperan sentados bajo el cartel Aquí consulta médica', '100vw', '')}</div>
<section class="foto-ancha" id="medicos">${foto('doctora', 'Una doctora ausculta a un joven en una sala de paredes rosadas', '(min-width:900px) 50vw, 100vw')}<div><h2>Misión Médica</h2><p>La población de Bahía Málaga necesita control médico constante. Una o dos veces al año vamos con una brigada de varias especialidades, y el resto del tiempo hay especialistas que atienden de forma virtual.</p><p>Hemos realizado cinco jornadas de salud con la Secretaría de Salud de Buenaventura, la Armada Nacional y médicos de clínicas de Cali y Bogotá.</p></div></section>
<section class="caja form-g">
<form data-wa="salud" novalidate aria-labelledby="f-salud"><h3 id="f-salud">Quiero ser parte</h3>
${campo('v-nombre', 'Tu nombre', 'autocomplete="name" required', 'Escribe tu nombre.')}
${lista('v-area', 'Área', ['Medicina general', 'Pediatría', 'Odontología', 'Enfermería', 'Nutrición', 'Psicología', 'Otra profesión de la salud'])}
<fieldset><legend>¿Cómo quieres ayudar?</legend>${chips('modo', [['de forma virtual', 'Virtual'], ['en brigadas presenciales', 'En brigadas'], ['de forma virtual y en brigadas', 'Ambas']], 'de forma virtual')}</fieldset>
${campo('v-ciudad', 'Ciudad', 'autocomplete="address-level2" required', 'Escribe tu ciudad.')}
${enviar}</form>
${vista('Hola. Quiero ser parte de la Misión Médica.')}
</section>
<section class="empresas" id="empresas"><div class="caja"><h2>Alianzas con empresas</h2><p class="intro">Estas son ideas para empezar la conversación. El alcance se define con la Fundación.</p>
<ul class="tres"><li><h3>Una casa</h3><p>Materiales y transporte para la siguiente vivienda.</p></li><li><h3>Un comedor</h3><p>Desayunos y almuerzos en La Sierpe o Miramar.</p></li><li><h3>Una brigada</h3><p>Medicamentos, insumos o especialistas.</p></li><li><h3>Un salón</h3><p>Portátiles, útiles y uniformes.</p></li></ul></div></section>
<section class="caja form-g">
<form data-wa="empresa" novalidate aria-labelledby="f-emp"><h3 id="f-emp">Cuéntanos qué te interesa</h3>
${campo('e-empresa', 'Empresa u organización', 'autocomplete="organization" required', 'Escribe el nombre de la empresa.')}
${campo('e-nombre', 'Tu nombre', 'autocomplete="name" required', 'Escribe tu nombre.')}
${lista('e-linea', 'Nos interesa apoyar', ['una casa', 'un comedor', 'una brigada de salud', 'un salón con portátiles, útiles y uniformes', 'algo que definamos juntos'])}
${enviar}</form>
${vista('Hola. Nuestra empresa quiere apoyar a la Fundación.')}
</section>`;

/* ---------- Transparencia ---------- */
const DOCS = [['Certificación bancaria y NIT', 'Para confirmar la cuenta antes de transferir.'], ['Certificado de existencia y representación legal', 'Muestra quién representa a la Fundación.'], ['RUT actualizado', 'Muestra su régimen tributario ante la DIAN.'], ['Estados financieros e informe de gestión', 'Muestra en qué se usaron los recursos.']];
const transparencia = `<section class="banda pag"><div class="caja">${barca}<h1>Cuentas claras, también sobre lo que falta</h1><p class="intro">A dónde va tu aporte, qué documentos puedes pedir y qué información todavía no está publicada.</p>
<nav class="indice" aria-label="En esta página"><a href="#fondo">Fondo común</a><a href="#documentos">Documentos</a><a href="#certificado">Certificado</a><a href="#equipo">Cómo trabajamos</a><a href="#datos">Tus datos</a></nav></div></section>
<section class="foto-ancha" id="fondo">${foto('companeras', 'Tres niñas almuerzan juntas en la mesa amarilla del comedor', '(min-width:900px) 50vw, 100vw')}<div><h2>Un fondo, cinco destinos</h2><p>El 100&nbsp;% de los recursos se destina a las necesidades de los niños.</p><dl class="destinos"><dt>Alimentación</dt><dd>Desayuno y almuerzo de lunes a viernes, todo el año.</dd><dt>Educación</dt><dd>Útiles, material didáctico, uniformes y becas.</dd><dt>Salud</dt><dd>Brigadas, medicamentos, botiquín y consulta virtual.</dd><dt>Espacios</dt><dd>Mejoras del salón de clases y del comedor escolar.</dd><dt>Escuela Dominical</dt><dd>Refrigerio, materiales y transporte de los profesores.</dd></dl>
<p class="aviso"><b>Sin publicar todavía:</b> cuánto recibe cada destino. Esa cifra debe salir del cierre contable de la Fundación.</p></div></section>
<section class="caja docs" id="documentos"><div><h2>Documentos que conviene pedir</h2><p>Todavía no están en línea. Cada botón abre WhatsApp con la solicitud escrita.</p></div>
<ul>${DOCS.map(([t, d]) => `<li><div><h3>${t}</h3><p>${d}</p></div><a class="btn claro" href="${wa(`Hola, quisiera recibir este documento de la Fundación: ${t}. Gracias.`)}">Pedir<span class="oculto"> ${t}</span></a></li>`).join('')}</ul></section>
<section class="empresas" id="certificado"><div class="caja dos"><h2>Certificado de donación</h2><div><p>El artículo 257 del Estatuto Tributario permite descontar del impuesto de renta el 25&nbsp;% de lo donado, con topes de ley, cuando la entidad está calificada en el Régimen Tributario Especial.</p><p class="aviso"><b>Por confirmar:</b> si la Fundación tiene esa calificación vigente. Pregúntalo antes de aportar si necesitas el certificado.</p><p><a class="btn" href="${wa('Hola, quiero aportar y necesito certificado de donación para mi declaración de renta. ¿La Fundación está calificada en el Régimen Tributario Especial?')}">Preguntar por WhatsApp</a></p></div></div></section>
<section class="caja dos" id="equipo"><div><h2>Cómo trabajamos</h2>${foto('voluntaria', 'Una voluntaria sonríe con un niño en brazos junto a una mesa con medicamentos', '(min-width:800px) 340px, 92vw')}</div><ul class="reglas">
<li><b>Equipo voluntario.</b> Más de doce personas aportan sus conocimientos y su tiempo desde distintas profesiones.</li>
<li><b>Con la comunidad.</b> Aporta saberes, mano de obra y recursos del territorio. La Fundación gestiona el resto.</li>
<li><b>Sin excepción.</b> Todos los niños se benefician del fondo común.</li>
<li><b>Desde la fe.</b> La relación con Dios es la base del proyecto y de la Escuela Dominical.</li></ul></section>
<section class="caja dos" id="datos"><h2>Tus datos</h2><div><p>Los formularios de este sitio no guardan ni envían información: preparan un mensaje que tú decides mandar por WhatsApp. El sitio no usa cookies propias ni analítica. Las tipografías se cargan desde Google Fonts.</p>
<p>En Colombia, la Ley 1581 de 2012 te da derecho a conocer, actualizar, corregir y pedir que borren los datos que compartas con la Fundación. Puedes hacerlo por el mismo WhatsApp.</p>
<p class="aviso"><b>Sin publicar todavía:</b> la política de tratamiento de datos aprobada por la Fundación.</p></div></section>`;

const PAGS = [
  { pag: 'index.html', title: 'Fundación Por Una Sonrisa | Bahía Málaga, Buenaventura', desc: 'Desde 2008 acompañamos a 141 niños de cuatro comunidades de Bahía Málaga con alimentación, salud, educación y vivienda. Aquí todo llega en lancha.', main: inicio },
  { pag: 'aportar.html', title: 'Aportar | Fundación Por Una Sonrisa', desc: 'Elige qué apoyar, cada cuánto y con qué valor, y coordina tu aporte por WhatsApp con la Fundación.', main: aportar },
  { pag: 'participar.html', title: 'Voluntarios y empresas | Fundación Por Una Sonrisa', desc: 'Súmate a la Misión Médica o crea una alianza de tu empresa con la Fundación en Bahía Málaga.', main: participar },
  { pag: 'transparencia.html', title: 'Transparencia | Fundación Por Una Sonrisa', desc: 'Destinos del fondo común, documentos que puedes pedir, certificado de donación y uso de tus datos.', main: transparencia },
];
// GitHub Pages sirve 404.html desde cualquier ruta: por eso lleva <base>
PAGS.push({ pag: '404.html', base: `<base href="${SITE}">\n`, title: 'Página no encontrada | Fundación Por Una Sonrisa', desc: 'Esta página no existe.', main: `<section class="banda pag"><div class="caja">${barca}<h1>Esta lancha no llega a ningún puerto</h1><p class="intro">La página que buscas no existe o cambió de lugar.</p><p class="acciones"><a class="btn" href="index.html">Volver al inicio</a></p></div></section>` });
for (const p of PAGS) writeFileSync(new URL(p.pag, root), layout(p));
console.log(PAGS.map((p) => p.pag).join(' '));
