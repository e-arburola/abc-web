// Textos de la página nueva, en español y en inglés.
// Las cápsulas salen de src/capsulas.js y las redes de src/redes.js.

// El valor en español identifica el servicio en los correos que llegan de los formularios.
export const SERVICIOS = {
  niif: 'Contabilidad bajo normativa NIIF',
  inactivas: 'Sociedades inactivas',
  rtbf: 'Declaración de RTBF',
  iva: 'IVA y Renta',
  d270: 'Formulario D-270',
  venta: 'Venta de bienes inmuebles',
  alquiler: 'Alquileres de inmuebles',
  retenciones: 'Retenciones en la fuente',
  transfronterizos: 'Servicios transfronterizos',
};

const es = {
  idioma: 'es',
  html: 'es-CR',
  og: 'es_CR',
  otroIdioma: 'English',
  otroCorto: 'EN',
  saltar: 'Saltar al contenido',
  meta: {
    titulo: 'Accounting Bytes & Consulting | CPI en Costa Rica',
    descripcion:
      'Contabilidad NIIF, IVA, renta, Formulario D-270, retenciones y RTBF para pymes y personas en Costa Rica. Eduardo Bermúdez, Contador Privado Incorporado.',
  },
  nav: {
    principal: 'Principal', menu: 'Menú', inicio: 'ir al inicio',
    servicios: 'Servicios', orientador: 'Orientador', perfil: 'Perfil', capsulas: 'Cápsulas', contacto: 'Contacto',
    whatsapp: 'Escribir por WhatsApp',
  },
  mensajeWhatsApp: 'Hola, le escribo desde la página de ABC. Quisiera consultar sobre un servicio contable.',
  inicio: {
    linea1: 'Papeles sueltos,', linea2: 'cuentas claras',
    texto: 'Accounting Bytes & Consulting (ABC) es la firma contable de Eduardo Bermúdez Arburola, Contador Privado Incorporado, en Costa Rica. Gestiona la contabilidad y las declaraciones de pymes, sociedades y personas.',
    servicios: 'Ver los servicios',
  },
  orden: {
    titulo: 'Cada hoja en su renglón',
    texto: 'Las facturas y los comprobantes dejan de estar sueltos: se registran, se concilian y llegan a estados financieros bajo normativa NIIF.',
  },
  servicios: {
    linea1: 'Servicios contables', linea2: 'y tributarios',
    grupos: [
      {
        titulo: 'Contabilidad y cumplimiento societario',
        lista: [
          ['niif', 'Contabilidad bajo normativa NIIF', 'Registro contable y estados financieros para pymes y personas físicas con actividad lucrativa.'],
          ['inactivas', 'Sociedades inactivas', 'Preparación y presentación de la declaración informativa, con control documental del periodo.'],
          ['rtbf', 'Declaración de RTBF', 'Acompañamiento ante el Registro de Transparencia y Beneficiarios Finales.'],
        ],
      },
      {
        titulo: 'Declaraciones tributarias y comprobantes',
        lista: [
          ['iva', 'IVA y Renta', 'Elaboración, revisión y presentación de las declaraciones.'],
          ['d270', 'Formulario D-270', 'Declaración informativa de operaciones sin comprobante electrónico.'],
          ['venta', 'Venta de bienes inmuebles', 'Cálculo y declaración de ganancias de capital, con revisión de exenciones.', 'Formularios 110, 111 y 112.'],
          ['alquiler', 'Alquileres de inmuebles', 'Declaración mensual de rentas de capital inmobiliario.', 'Formularios 116, 117 y 118.'],
          ['retenciones', 'Retenciones en la fuente', 'Control, cálculo y presentación.'],
          ['transfronterizos', 'Servicios transfronterizos', 'Identificación, liquidación y declaración.'],
        ],
      },
    ],
  },
  orientador: {
    titulo: '¿Cuál es su caso?',
    texto: 'Una misma persona puede tener más de una obligación. Empiece por la situación que más se parece a la suya.',
    leyenda: 'Elija su situación',
    espera: 'La lista completa explica qué incluye cada servicio y qué formularios abarca.',
    todos: 'Ver todos los servicios',
    nota: 'Esto es una orientación general. Confirme su caso con el contador antes de presentar una declaración.',
    whatsapp: 'Consultar mi caso por WhatsApp',
    formulario: 'Escribir por formulario',
    // {caso} y {servicios} se reemplazan. Los servicios van con punto y coma: "IVA y Renta" ya trae una "y".
    mensaje: 'Hola, {caso}. En la página vi que suele corresponder: {servicios}. ¿Me ayuda a confirmar qué aplica en mi caso?',
    casos: {
      pyme: {
        opcion: 'Tengo una pyme', caso: 'tengo una pyme', titulo: 'Si tiene una pyme, suele corresponder:',
        servicios: [
          ['niif', 'Ordena el registro contable y prepara los estados financieros de la empresa.'],
          ['iva', 'Una empresa con actividad suele tener que presentar estas declaraciones.'],
          ['retenciones', 'Puede corresponder si la empresa paga salarios u otros rubros sujetos a retención.'],
          ['rtbf', 'Suele corresponder cuando la pyme opera por medio de una sociedad.'],
        ],
      },
      independiente: {
        opcion: 'Trabajo por cuenta propia', caso: 'trabajo por cuenta propia', titulo: 'Si trabaja por cuenta propia, suele corresponder:',
        servicios: [
          ['iva', 'Quien ofrece servicios o vende por cuenta propia suele tener que presentar estas declaraciones.'],
          ['niif', 'También cubre a personas físicas con actividad lucrativa que necesitan ordenar sus registros.'],
          ['d270', 'Puede corresponder si tuvo operaciones sin comprobante electrónico.'],
        ],
      },
      inactiva: {
        opcion: 'Tengo una sociedad inactiva', caso: 'tengo una sociedad inactiva', titulo: 'Si tiene una sociedad inactiva, suele corresponder:',
        servicios: [
          ['inactivas', 'Aunque no tenga actividad, la sociedad suele tener que presentar una declaración informativa.'],
          ['rtbf', 'Una sociedad inactiva también suele tener que informar quiénes son sus beneficiarios finales.'],
        ],
      },
      alquilo: {
        opcion: 'Doy un inmueble en alquiler', caso: 'doy un inmueble en alquiler', titulo: 'Si da un inmueble en alquiler, suele corresponder:',
        servicios: [
          ['alquiler', 'Los ingresos por alquiler suelen declararse como rentas de capital inmobiliario.'],
          ['iva', 'Según el tipo de alquiler y su régimen, también pueden corresponder estas declaraciones.'],
        ],
      },
      vendi: {
        opcion: 'Vendí o voy a vender un inmueble', caso: 'vendí o voy a vender un inmueble', titulo: 'Si vendió o va a vender un inmueble, suele corresponder:',
        servicios: [['venta', 'La venta suele requerir el cálculo de la ganancia de capital y la revisión de posibles exenciones.']],
      },
      exterior: {
        opcion: 'Tengo operaciones con el exterior', caso: 'tengo operaciones con el exterior', titulo: 'Si tiene operaciones con el exterior, suele corresponder:',
        servicios: [
          ['transfronterizos', 'Permite identificar qué operaciones con el exterior se deben liquidar y declarar.'],
          ['retenciones', 'Puede corresponder cuando se paga a personas o empresas fuera del país.'],
          ['iva', 'Estas operaciones pueden influir en sus declaraciones habituales.'],
        ],
      },
    },
  },
  compromiso: {
    titulo: 'Un lugar para cada cuenta',
    texto: 'Cada registro, conciliación y declaración responde a un proceso ordenado y verificable.',
    valores: [
      ['Criterio técnico', 'La contabilidad se gestiona bajo normativa NIIF.'],
      ['Confidencialidad', 'La información de su actividad se maneja con reserva.'],
      ['Cercanía', 'Explicaciones claras, para que usted decida con tranquilidad.'],
    ],
  },
  comparar: { titulo: 'Comparar colores', verde: 'Verde', azul: 'Azul' },
  perfil: {
    saludo: 'Saludar',
    alt: 'Eduardo Bermúdez Arburola, de traje azul y anteojos, en una oficina con biblioteca de madera',
    texto: 'Contador Privado Incorporado (CPI). Atiende la contabilidad, los impuestos y el cumplimiento de sociedades en Costa Rica.',
    formacion: 'Formación',
    estudios: [
      ['Maestría Profesional en Gerencia de Proyectos', 'ULACIT'],
      ['Bachillerato en Administración de Empresas con énfasis en Contaduría', 'UNED'],
      ['Bachillerato en Administración de Empresas con énfasis en Negocios Internacionales', 'UNED'],
    ],
  },
  capsulas: {
    titulo: 'Cápsulas tributarias',
    todas: 'Ver todas las cápsulas',
    subtitulo: 'Publicaciones informativas, criterios técnicos y avisos normativos para mantenerse al día.',
    metaTitulo: 'Información y cápsulas | ABC',
    metaDescripcion:
      'Cápsulas sobre contabilidad y tributación en Costa Rica: Formulario D-270, factura electrónica, RTBF y sociedades inactivas, con fechas y criterios técnicos.',
    aviso: 'Esta información es de carácter general y no sustituye una asesoría personalizada.',
    consultar: 'Consultar sobre este tema',
    volver: 'Volver a todas las cápsulas',
  },
  formulario: {
    titulo: 'Escríbanos',
    texto: 'Cuéntenos su consulta sobre contabilidad, declaraciones o acompañamiento para su negocio.',
    nombre: 'Nombre completo', telefono: 'Teléfono o WhatsApp', correo: 'Correo electrónico', servicio: 'Servicio de interés', mensaje: 'Mensaje',
    opcional: '(opcional)',
    elija: 'Elija un servicio', otro: 'Otro tema',
    noMarcar: 'No marcar',
    acepto: 'Acepto que mis datos se traten para responder mi consulta, según el',
    legal: 'Aviso Legal y Política de Privacidad',
    enviar: 'Enviar mensaje', enviando: 'Enviando…',
    ok: 'Mensaje enviado correctamente. Le responderemos a la brevedad.',
    error: 'No se pudo enviar el mensaje. Intente de nuevo o escriba a contacto@abc.cr.',
  },
  boletin: {
    titulo: 'Boletín informativo',
    texto: 'Reciba cápsulas y avisos tributarios en su correo. Su dirección se agrega a la lista de distribución tributario@abc.cr.',
    acepto: 'Acepto que mi correo se incluya en la lista y que mis datos se traten para ese fin, según el',
    enviar: 'Suscribirme', enviando: 'Registrando…',
    ok: 'Solicitud enviada. Su correo se incluirá en la lista de distribución.',
    error: 'No se pudo enviar la solicitud. Revise el correo e intente de nuevo.',
  },
  contacto: {
    titulo: 'Hablemos de sus cuentas',
    correo: 'Correo', dias: 'Lunes a viernes', horas: '9:00 a. m. a 4:30 p. m.',
  },
  pie: {
    texto: 'Eduardo Bermúdez Arburola, Contador Privado Incorporado. Costa Rica.',
    redes: 'Redes sociales', legal: 'Aviso legal y privacidad',
  },
  legal: {
    titulo: 'Aviso Legal y Política de Privacidad',
    metaDescripcion: 'Aviso legal y política de privacidad de Accounting Bytes & Consulting (abc.cr), Costa Rica: datos que se recopilan, finalidad, proveedores y derechos.',
    secciones: [
      {
        heading: '1. Identidad y alcance profesional',
        text: 'Este sitio pertenece a Accounting Bytes & Consulting (abc.cr), práctica profesional ejercida en Costa Rica por Eduardo Bermúdez Arburola, Contador Privado Incorporado (CPI). Ofrecemos información y servicios de contabilidad privada y asesoría tributaria dentro del marco legal aplicable. No prestamos servicios de auditoría externa ni emitimos dictámenes de auditoría.',
      },
      {
        heading: '2. Confidencialidad y secreto profesional',
        text: 'Toda información contable, financiera, fiscal o documental que compartan clientes o prospectos se trata con estricta confidencialidad y bajo la ética profesional del CPI.',
      },
      {
        heading: '3. Responsable y contacto',
        text: 'El responsable del tratamiento de los datos personales es Eduardo Bermúdez Arburola. Para consultas sobre sus datos o para ejercer sus derechos, escriba a contacto@abc.cr.',
      },
      {
        heading: '4. Datos que recopilamos',
        text: 'Formulario de contacto: nombre y teléfono o WhatsApp (obligatorios); correo electrónico, servicio de interés y mensaje (facultativos). Boletín informativo: correo electrónico, en su propio formulario. En este sitio no solicitamos datos sensibles ni datos de tarjetas de pago.',
      },
      {
        heading: '5. Finalidad y base legal',
        text: 'Usamos sus datos para responder su consulta, darle seguimiento por el medio que indique y, si se suscribe al boletín, enviarle cápsulas informativas por correo. No usamos sus datos para publicidad de terceros. La base legal es su consentimiento expreso, otorgado por escrito por medio electrónico al marcar la casilla antes de enviar el formulario. Puede revocarlo en cualquier momento, de la misma forma en que lo otorgó, sin efecto retroactivo.',
      },
      {
        heading: '6. Proveedores que procesan datos',
        text: 'Web3Forms recibe los envíos de los formularios y los reenvía a nuestros correos; su infraestructura usa Amazon Web Services, con operaciones en la Unión Europea y Estados Unidos. Cloudflare aloja el sitio y lo entrega a través de su red. La tipografía del sitio se carga desde servidores de Google Fonts y los programas de la animación, desde jsDelivr. Cada proveedor aplica su propia política de privacidad.',
      },
      {
        heading: '7. Transferencias internacionales',
        text: 'Por el uso de estos proveedores, sus datos pueden procesarse fuera de Costa Rica, en particular en Estados Unidos y en la Unión Europea.',
      },
      {
        heading: '8. Conservación',
        text: 'No tenemos un plazo fijo de conservación: guardamos sus datos mientras sean necesarios para atender su consulta o enviarle la información solicitada.',
      },
      {
        heading: '9. Sus derechos',
        text: 'Según la Ley N.º 8968 de protección de la persona frente al tratamiento de sus datos personales, puede solicitar acceso a sus datos, su rectificación o actualización, su supresión, y revocar el consentimiento que nos dio. Escriba a contacto@abc.cr. Si no está conforme con la respuesta, puede acudir a la Agencia de Protección de Datos de los Habitantes (PRODHAB), órgano de desconcentración máxima adscrito al Ministerio de Justicia y Paz.',
      },
      {
        heading: '10. Seguridad',
        text: 'Aplicamos medidas razonables para proteger sus datos. Ningún envío por internet es totalmente seguro.',
      },
      {
        heading: '11. Cookies y almacenamiento en el navegador',
        text: 'Este sitio no instala cookies publicitarias ni de seguimiento. Si en el futuro se activa analítica u otra herramienta que use cookies, esta sección se actualizará antes.',
      },
      {
        heading: '12. Carácter informativo del contenido',
        text: 'Las cápsulas de la sección de Información tienen fines orientativos y no sustituyen el análisis particular de cada caso concreto.',
      },
      {
        heading: '13. Créditos',
        text: 'La animación del inicio usa las bibliotecas Three.js, GSAP y Lenis, cada una bajo su propia licencia.',
      },
      {
        heading: '14. Actualización de esta política',
        text: 'Esta política se actualizó por última vez el 1 de enero de 2027.',
      },
    ],
  },
};

const en = {
  idioma: 'en',
  html: 'en',
  og: 'en_US',
  otroIdioma: 'Español',
  otroCorto: 'ES',
  saltar: 'Skip to content',
  meta: {
    titulo: 'Accounting Bytes & Consulting | CPI in Costa Rica',
    descripcion:
      'Accounting, IFRS, VAT, income tax, Form D-270, withholdings and RTBF for SMEs and individuals in Costa Rica. Eduardo Bermúdez, Incorporated Private Accountant.',
  },
  nav: {
    principal: 'Main', menu: 'Menu', inicio: 'go to home',
    servicios: 'Services', orientador: 'Guide', perfil: 'Profile', capsulas: 'Insights', contacto: 'Contact',
    whatsapp: 'Message on WhatsApp',
  },
  mensajeWhatsApp: 'Hello, I am writing from the ABC website. I would like to ask about an accounting service.',
  inicio: {
    linea1: 'Loose papers,', linea2: 'clear accounts',
    texto: 'Accounting Bytes & Consulting (ABC) is the accounting practice of Eduardo Bermúdez Arburola, Incorporated Private Accountant, in Costa Rica. It manages bookkeeping and tax filings for SMEs, companies and individuals.',
    servicios: 'See the services',
  },
  orden: {
    titulo: 'Every sheet in its place',
    texto: 'Invoices and receipts stop being loose: they are recorded, reconciled and turned into financial statements under IFRS.',
  },
  servicios: {
    linea1: 'Accounting', linea2: 'and tax services',
    grupos: [
      {
        titulo: 'Accounting and corporate compliance',
        lista: [
          ['niif', 'Accounting under IFRS', 'Bookkeeping and financial statements for SMEs and individuals with a business activity.'],
          ['inactivas', 'Inactive companies', 'Preparation and filing of the informative declaration, with organized records for the period.'],
          ['rtbf', 'RTBF declaration', 'Support with the Transparency and Beneficial Ownership Registry.'],
        ],
      },
      {
        titulo: 'Tax filings and vouchers',
        lista: [
          ['iva', 'VAT and income tax', 'Preparation, review and filing of the returns.'],
          ['d270', 'Form D-270', 'Informative declaration of transactions without an electronic voucher.'],
          ['venta', 'Real estate sales', 'Calculation and filing of capital gains, including review of exemptions.', 'Forms 110, 111 and 112.'],
          ['alquiler', 'Rental income', 'Monthly filing of real estate rental income.', 'Forms 116, 117 and 118.'],
          ['retenciones', 'Withholding tax', 'Tracking, calculation and filing.'],
          ['transfronterizos', 'Cross-border services', 'Identification, assessment and filing.'],
        ],
      },
    ],
  },
  orientador: {
    titulo: 'What is your situation?',
    texto: 'The same person can have more than one obligation. Start with the situation closest to yours.',
    leyenda: 'Choose your situation',
    espera: 'The full list explains what each service includes and which forms it covers.',
    todos: 'See all services',
    nota: 'This is general guidance. Confirm your case with the accountant before filing a return.',
    whatsapp: 'Ask about my case on WhatsApp',
    formulario: 'Write using the form',
    mensaje: 'Hello, {caso}. On the website I saw that this usually applies: {servicios}. Can you help me confirm what applies to me?',
    casos: {
      pyme: {
        opcion: 'I have a small business', caso: 'I have a small business', titulo: 'If you have a small business, this usually applies:',
        servicios: [
          ['niif', 'Organizes the bookkeeping and prepares the company’s financial statements.'],
          ['iva', 'An active business usually has to file these returns.'],
          ['retenciones', 'May apply if the company pays salaries or other items subject to withholding.'],
          ['rtbf', 'Usually applies when the business operates through a company.'],
        ],
      },
      independiente: {
        opcion: 'I am self-employed', caso: 'I am self-employed', titulo: 'If you are self-employed, this usually applies:',
        servicios: [
          ['iva', 'People who offer services or sell on their own usually have to file these returns.'],
          ['niif', 'Also covers individuals with a business activity who need to organize their records.'],
          ['d270', 'May apply if you had transactions without an electronic voucher.'],
        ],
      },
      inactiva: {
        opcion: 'I have an inactive company', caso: 'I have an inactive company', titulo: 'If you have an inactive company, this usually applies:',
        servicios: [
          ['inactivas', 'Even without activity, the company usually has to file an informative declaration.'],
          ['rtbf', 'An inactive company also usually has to report who its beneficial owners are.'],
        ],
      },
      alquilo: {
        opcion: 'I rent out a property', caso: 'I rent out a property', titulo: 'If you rent out a property, this usually applies:',
        servicios: [
          ['alquiler', 'Rental income is usually declared as real estate capital income.'],
          ['iva', 'Depending on the type of rental and its regime, these returns may also apply.'],
        ],
      },
      vendi: {
        opcion: 'I sold or will sell a property', caso: 'I sold or will sell a property', titulo: 'If you sold or will sell a property, this usually applies:',
        servicios: [['venta', 'A sale usually requires calculating the capital gain and reviewing possible exemptions.']],
      },
      exterior: {
        opcion: 'I have transactions abroad', caso: 'I have transactions abroad', titulo: 'If you have transactions abroad, this usually applies:',
        servicios: [
          ['transfronterizos', 'Helps identify which transactions abroad must be assessed and declared.'],
          ['retenciones', 'May apply when paying people or companies outside the country.'],
          ['iva', 'These transactions can affect your regular returns.'],
        ],
      },
    },
  },
  compromiso: {
    titulo: 'A place for every account',
    texto: 'Every record, reconciliation and filing follows an orderly and verifiable process.',
    valores: [
      ['Technical judgment', 'Accounting is managed under IFRS.'],
      ['Confidentiality', 'Information about your activity is handled with discretion.'],
      ['Closeness', 'Clear explanations, so you can decide with peace of mind.'],
    ],
  },
  comparar: { titulo: 'Compare colors', verde: 'Green', azul: 'Blue' },
  perfil: {
    saludo: 'Say hello',
    alt: 'Eduardo Bermúdez Arburola, in a blue suit and glasses, in an office with wooden bookshelves',
    texto: 'Incorporated Private Accountant (CPI). Handles accounting, taxes and corporate compliance in Costa Rica.',
    formacion: 'Education',
    estudios: [
      ['Professional Master’s Degree in Project Management', 'ULACIT'],
      ['Bachelor’s Degree in Business Administration with Emphasis in Accounting', 'UNED'],
      ['Bachelor’s Degree in Business Administration with Emphasis in International Business', 'UNED'],
    ],
  },
  capsulas: {
    titulo: 'Tax insights',
    todas: 'See all insights',
    subtitulo: 'Informative notes, technical criteria and regulatory updates to keep you informed.',
    metaTitulo: 'Information and Insights | ABC',
    metaDescripcion:
      'Insights on accounting and tax matters in Costa Rica: Form D-270, electronic invoicing, RTBF and inactive companies, with dates and technical criteria.',
    aviso: 'This information is for general guidance only and does not replace personalized advice.',
    consultar: 'Ask about this topic',
    volver: 'Back to all insights',
  },
  formulario: {
    titulo: 'Write to us',
    texto: 'Tell us your question about accounting, tax filings or support for your business.',
    nombre: 'Full name', telefono: 'Phone or WhatsApp', correo: 'Email address', servicio: 'Service of interest', mensaje: 'Message',
    opcional: '(optional)',
    elija: 'Choose a service', otro: 'Another topic',
    noMarcar: 'Leave unchecked',
    acepto: 'I agree that my data is processed to answer my inquiry, under the',
    legal: 'Legal Notice and Privacy Policy',
    enviar: 'Send message', enviando: 'Sending…',
    ok: 'Message sent successfully. We will get back to you shortly.',
    error: 'Unable to send the message. Please try again or email contacto@abc.cr.',
  },
  boletin: {
    titulo: 'Newsletter',
    texto: 'Receive tax notes and alerts by email. Your address is added to the tributario@abc.cr distribution list.',
    acepto: 'I agree that my email is added to the list and that my data is processed for that purpose, under the',
    enviar: 'Subscribe', enviando: 'Subscribing…',
    ok: 'Request sent. Your email will be added to the distribution list.',
    error: 'Unable to send the request. Check the email address and try again.',
  },
  contacto: {
    titulo: 'Let’s talk about your accounts',
    correo: 'Email', dias: 'Monday to Friday', horas: '9:00 AM to 4:30 PM',
  },
  pie: {
    texto: 'Eduardo Bermúdez Arburola, Incorporated Private Accountant. Costa Rica.',
    redes: 'Social media', legal: 'Legal notice and privacy',
  },
  legal: {
    titulo: 'Legal Notice and Privacy Policy',
    metaDescripcion: 'Legal notice and privacy policy of Accounting Bytes & Consulting (abc.cr), Costa Rica: data collected, purpose, providers and your rights.',
    secciones: [
      {
        heading: '1. Identity and professional scope',
        text: 'This website belongs to Accounting Bytes & Consulting (abc.cr), a professional practice in Costa Rica carried out by Eduardo Bermúdez Arburola, Incorporated Private Accountant (CPI). We provide private accounting information and services and tax advisory within applicable law. We do not provide external audit services or issue audit opinions.',
      },
      {
        heading: '2. Confidentiality and professional secrecy',
        text: 'All accounting, financial, tax, or documentary information shared by clients or prospects is handled with strict confidentiality and under the CPI professional code of ethics.',
      },
      {
        heading: '3. Controller and contact',
        text: 'The controller of personal data is Eduardo Bermúdez Arburola. For questions about your data or to exercise your rights, write to contacto@abc.cr.',
      },
      {
        heading: '4. Data we collect',
        text: 'Contact form: name and phone or WhatsApp (required); email, service of interest and message (optional). Newsletter: email address, in its own form. This site does not request sensitive data or payment card data.',
      },
      {
        heading: '5. Purpose and legal basis',
        text: 'We use your data to answer your inquiry, follow up by the channel you indicate and, if you subscribe to the newsletter, send you informative notes by email. We do not use your data for third-party advertising. The legal basis is your express consent, given in writing by electronic means when you tick the box before sending the form. You may revoke it at any time, in the same way you gave it, without retroactive effect.',
      },
      {
        heading: '6. Service providers that process data',
        text: 'Web3Forms receives form submissions and forwards them to our email addresses; its infrastructure uses Amazon Web Services, with operations in the European Union and the United States. Cloudflare hosts the site and delivers it through its network. Site typography is loaded from Google Fonts servers, and the animation software from jsDelivr. Each provider applies its own privacy policy.',
      },
      {
        heading: '7. International transfers',
        text: 'Because of these providers, your data may be processed outside Costa Rica, in particular in the United States and the European Union.',
      },
      {
        heading: '8. Retention',
        text: 'There is no fixed retention period: we keep your data as long as needed to answer your inquiry or send the information you requested.',
      },
      {
        heading: '9. Your rights',
        text: 'Under Costa Rican Law No. 8968 on the protection of individuals regarding the processing of their personal data, you may request access to your data, its rectification or update, its deletion, and revoke the consent you gave us. Write to contacto@abc.cr. If you are not satisfied with the answer, you may go to the Agencia de Protección de Datos de los Habitantes (PRODHAB), a body of maximum decentralization attached to the Ministry of Justice and Peace.',
      },
      {
        heading: '10. Security',
        text: 'We apply reasonable measures to protect your data. No transmission over the internet is completely secure.',
      },
      {
        heading: '11. Cookies and browser storage',
        text: 'This site does not install advertising or tracking cookies. If analytics or another tool that uses cookies is enabled in the future, this section will be updated beforehand.',
      },
      {
        heading: '12. Informative nature of content',
        text: 'Notes in the Information section are for guidance only and do not replace the individual analysis of each specific case.',
      },
      {
        heading: '13. Credits',
        text: 'The home page animation uses the Three.js, GSAP and Lenis libraries, each under its own license.',
      },
      {
        heading: '14. Updates to this policy',
        text: 'This policy was last updated on January 1, 2027.',
      },
    ],
  },
};

export const TEXTOS = { es, en };
