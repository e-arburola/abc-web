// Envía los formularios de contacto y boletín por Web3Forms sin salir de la página.
// Sin este archivo, los formularios se envían de la forma normal del navegador.
const ESPERA = 20000;

async function enviar(formulario) {
  const datos = Object.fromEntries(new FormData(formulario));
  datos.botcheck = formulario.elements.botcheck?.checked ?? false;
  if (formulario.dataset.envio === 'contacto') {
    datos.from_name = datos.name;
    datos.subject = `Consulta desde abc.cr — ${datos.service || 'General'}`;
    datos.service ||= 'Consulta general';
  } else {
    datos.message = `Solicitud opcional para agregar el correo ${datos.email} a la lista de distribución asociada a tributario@abc.cr.`;
  }
  // Fuera de abc.cr es una prueba, y así se distingue en el correo.
  if (!/(^|\.)abc\.cr$/.test(location.hostname)) datos.subject = `[Prueba] ${datos.subject}`;

  const corte = new AbortController();
  const reloj = setTimeout(() => corte.abort(), ESPERA);
  try {
    const respuesta = await fetch(formulario.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(datos),
      signal: corte.signal,
    });
    return Boolean((await respuesta.json()).success);
  } catch {
    return false;
  } finally {
    clearTimeout(reloj);
  }
}

for (const formulario of document.querySelectorAll('form[data-envio]')) {
  const boton = formulario.querySelector('button[type="submit"]');
  const aviso = formulario.querySelector('.aviso-envio');
  const texto = boton.textContent;
  let ocupado = false;

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    if (ocupado) return;
    ocupado = true;
    boton.setAttribute('aria-disabled', 'true');
    boton.textContent = formulario.dataset.enviando;
    aviso.textContent = '';
    aviso.classList.remove('con-error');

    const bien = await enviar(formulario);
    if (bien) formulario.reset();
    aviso.classList.toggle('con-error', !bien);
    aviso.textContent = bien ? formulario.dataset.ok : formulario.dataset.error;
    boton.textContent = texto;
    boton.removeAttribute('aria-disabled');
    ocupado = false;
  });
}
