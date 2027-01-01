// Orientador: según el caso elegido, muestra los servicios que suelen corresponder.
// Es una guía para iniciar la conversación, no asesoría tributaria.

const WHATSAPP = 'https://wa.me/50684141438';

const CASOS = {
  pyme: {
    caso: 'tengo una pyme',
    titulo: 'Si tiene una pyme, suele corresponder:',
    servicios: [
      ['Contabilidad bajo normativa NIIF', 'Ordena el registro contable y prepara los estados financieros de la empresa.'],
      ['IVA y Renta', 'Una empresa con actividad suele tener que presentar estas declaraciones.'],
      ['Retenciones en la fuente', 'Puede corresponder si la empresa paga salarios u otros rubros sujetos a retención.'],
      ['Declaración de RTBF', 'Suele corresponder cuando la pyme opera por medio de una sociedad.'],
    ],
  },
  independiente: {
    caso: 'trabajo por cuenta propia',
    titulo: 'Si trabaja por cuenta propia, suele corresponder:',
    servicios: [
      ['IVA y Renta', 'Quien ofrece servicios o vende por cuenta propia suele tener que presentar estas declaraciones.'],
      ['Contabilidad bajo normativa NIIF', 'También cubre a personas físicas con actividad lucrativa que necesitan ordenar sus registros.'],
      ['Formulario D-270', 'Puede corresponder si tuvo operaciones sin comprobante electrónico.'],
    ],
  },
  inactiva: {
    caso: 'tengo una sociedad inactiva',
    titulo: 'Si tiene una sociedad inactiva, suele corresponder:',
    servicios: [
      ['Sociedades inactivas', 'Aunque no tenga actividad, la sociedad suele tener que presentar una declaración informativa.'],
      ['Declaración de RTBF', 'Una sociedad inactiva también suele tener que informar quiénes son sus beneficiarios finales.'],
    ],
  },
  alquilo: {
    caso: 'doy un inmueble en alquiler',
    titulo: 'Si da un inmueble en alquiler, suele corresponder:',
    servicios: [
      ['Alquileres de inmuebles', 'Los ingresos por alquiler suelen declararse como rentas de capital inmobiliario.'],
      ['IVA y Renta', 'Según el tipo de alquiler y su régimen, también pueden corresponder estas declaraciones.'],
    ],
  },
  vendi: {
    caso: 'vendí o voy a vender un inmueble',
    titulo: 'Si vendió o va a vender un inmueble, suele corresponder:',
    servicios: [
      ['Venta de bienes inmuebles', 'La venta suele requerir el cálculo de la ganancia de capital y la revisión de posibles exenciones.'],
    ],
  },
  exterior: {
    caso: 'tengo operaciones con el exterior',
    titulo: 'Si tiene operaciones con el exterior, suele corresponder:',
    servicios: [
      ['Servicios transfronterizos', 'Permite identificar qué operaciones con el exterior se deben liquidar y declarar.'],
      ['Retenciones en la fuente', 'Puede corresponder cuando se paga a personas o empresas fuera del país.'],
      ['IVA y Renta', 'Estas operaciones pueden influir en sus declaraciones habituales.'],
    ],
  },
};

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function enlaceWhatsApp({ caso, servicios }) {
  // Con punto y coma: "IVA y Renta" ya trae una "y".
  const nombres = servicios.map(([nombre]) => nombre).join('; ');
  const mensaje =
    `Hola, ${caso}. En la página vi que suele corresponder: ${nombres}. ` +
    '¿Me ayuda a confirmar qué aplica en mi caso?';
  const enlace = crear('a', 'boton', 'Consultar mi caso por WhatsApp');
  enlace.href = `${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  enlace.target = '_blank';
  enlace.rel = 'noopener';
  return enlace;
}

function mostrar(resultado, datos) {
  const lista = crear('ul', 'resultado-lista');
  lista.setAttribute('role', 'list');
  for (const [nombre, motivo] of datos.servicios) {
    const item = document.createElement('li');
    item.append(crear('p', 'resultado-servicio', nombre), crear('p', 'resultado-motivo', motivo));
    lista.append(item);
  }
  resultado.replaceChildren(
    crear('h3', 'resultado-titulo', datos.titulo),
    lista,
    crear('p', 'resultado-nota', 'Esto es una orientación general. Confirme su caso con el contador antes de presentar una declaración.'),
    enlaceWhatsApp(datos),
  );
}

const formulario = document.getElementById('form-orientador');
const resultado = document.getElementById('resultado');

if (formulario && resultado) {
  const revisar = () => {
    const valor = formulario.querySelector('input[name="caso"]:checked')?.value;
    if (valor && Object.hasOwn(CASOS, valor)) mostrar(resultado, CASOS[valor]);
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
