// Orientador: según el caso elegido, muestra los servicios que suelen corresponder.
// Es una guía para iniciar la conversación, no asesoría tributaria.
// Los textos vienen de la página (#datos-orientador) y se editan en src/nueva/textos.js.

const WHATSAPP = 'https://wa.me/50684141438';

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function enlaceWhatsApp(textos, { caso, servicios }) {
  const mensaje = textos.mensaje
    .replace('{caso}', caso)
    .replace('{servicios}', servicios.map((s) => s.nombre).join('; '));
  const enlace = crear('a', 'boton', textos.whatsapp);
  enlace.href = `${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  enlace.target = '_blank';
  enlace.rel = 'noopener';
  return enlace;
}

// Lleva al formulario con el servicio principal del caso ya elegido.
function enlaceFormulario(textos, { servicios }) {
  const enlace = crear('a', 'enlace', textos.formulario);
  enlace.href = '#formulario';
  enlace.addEventListener('click', () => {
    const campo = document.getElementById('c-servicio');
    if (campo) campo.value = servicios[0].valor;
  });
  return enlace;
}

function mostrar(resultado, textos, datos) {
  const lista = crear('ul', 'resultado-lista');
  lista.setAttribute('role', 'list');
  for (const { nombre, motivo } of datos.servicios) {
    const item = document.createElement('li');
    item.append(crear('p', 'resultado-servicio', nombre), crear('p', 'resultado-motivo', motivo));
    lista.append(item);
  }
  const acciones = crear('div', 'resultado-acciones');
  acciones.append(enlaceWhatsApp(textos, datos), enlaceFormulario(textos, datos));
  resultado.replaceChildren(crear('h3', 'resultado-titulo', datos.titulo), lista, crear('p', 'resultado-nota', textos.nota), acciones);
}

const formulario = document.getElementById('form-orientador');
const resultado = document.getElementById('resultado');
const fuente = document.getElementById('datos-orientador');

if (formulario && resultado && fuente) {
  const textos = JSON.parse(fuente.textContent);
  const revisar = () => {
    const valor = formulario.querySelector('input[name="caso"]:checked')?.value;
    if (valor && Object.hasOwn(textos.casos, valor)) mostrar(resultado, textos, textos.casos[valor]);
  };
  // Solo al tocar o hacer clic (no con las flechas): si la respuesta queda fuera de la pantalla, la acerca.
  let conPuntero = false;
  formulario.addEventListener('pointerdown', () => { conPuntero = true; });
  formulario.addEventListener('keydown', () => { conPuntero = false; });
  formulario.addEventListener('change', () => {
    revisar();
    if (!conPuntero || resultado.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultado.scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'start' });
  });
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    revisar();
  });
  // El navegador puede conservar la opción marcada al volver a la página.
  revisar();
}
