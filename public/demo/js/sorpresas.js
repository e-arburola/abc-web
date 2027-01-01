// El cocodrilo contador: tres apariciones que la página no anuncia.
// 1. Pie: tocar "Bytes". 2. Perfil: tocar la foto. 3. Formulario: escribir en él.
(function () {
  const IMG = new URL('../img/', document.currentScript.src).href;
  const calma = matchMedia('(prefers-reduced-motion: reduce)');

  async function crear(nombre, capas, adornos = '', clase = '') {
    const dino = document.createElement('div');
    dino.className = `dino dino-${nombre} ${clase}`;
    dino.setAttribute('aria-hidden', 'true');
    dino.innerHTML = capas.map((c) => `<img class="${c}" src="${IMG}dino-${nombre}.webp" alt="">`).join('') + adornos;
    await dino.querySelector('img').decode(); // que no entre a medio cargar
    return dino;
  }

  // Muestra un personaje una vez; con movimiento reducido, aparece quieto unos segundos.
  function alTocar(boton, lugar, nombre, capas, adornos, clase) {
    let ocupado = false;
    boton?.addEventListener('click', async () => {
      if (ocupado) return;
      ocupado = true;
      try {
        const dino = await crear(nombre, capas, adornos, clase);
        lugar.append(dino);
        await (calma.matches
          ? new Promise((listo) => setTimeout(listo, 4000))
          : new Promise((listo) => dino.addEventListener('animationend', (e) => e.target === dino && listo())));
        dino.remove();
      } catch { /* sin imagen no hay sorpresa */ }
      ocupado = false;
    });
  }

  alTocar(document.querySelector('.bytes'), document.querySelector('.pasarela'), 'verde', ['pierna-a', 'pierna-b', 'cuerpo'], '<i></i><i></i>', 'camina');
  alTocar(document.querySelector('.saludo'), document.querySelector('#perfil figure'), 'verde', ['cuerpo'], '<i></i><i></i>');

  const formulario = document.getElementById('form-contacto');
  const lugar = document.querySelector('.escritorio');
  if (!formulario || !lugar) return;
  const TECLAS = 60; // las que llenan la hoja de cálculo
  let dino = null;
  let pedido = false;
  let teclas = 0;
  let reposo = 0;

  async function teclear() {
    if (!pedido) {
      pedido = true;
      try {
        dino = await crear('escritorio', ['base', 'mano mano-a', 'mano mano-b'], '<i></i><i></i><b></b>');
      } catch {
        return;
      }
      lugar.firstElementChild.append(dino);
      requestAnimationFrame(() => lugar.classList.add('despierto'));
    }
    if (!dino) return;
    teclas += 1;
    const filas = Math.floor((Math.min(teclas, TECLAS) / TECLAS) * 10) / 10;
    dino.style.setProperty('--falta', 1 - filas);
    if (calma.matches) return;
    const [a, b] = dino.querySelectorAll('.mano');
    a.classList.toggle('arriba', teclas % 2 === 0);
    b.classList.toggle('arriba', teclas % 2 === 1);
    clearTimeout(reposo);
    reposo = setTimeout(() => [a, b].forEach((m) => m.classList.remove('arriba')), 260);
  }
  formulario.addEventListener('input', teclear);
})();
