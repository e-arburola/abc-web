// Cápsulas informativas: la más reciente primero.
// Para agregar una: copie un bloque completo, cambie id, fecha, títulos, resumen y contenido, y péguelo arriba.

export const BLOG_POSTS = [
  {
    id: '010127-impuesto-personas-juridicas-2027',
    date: { es: '1 de enero de 2027', en: 'January 1, 2027' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    title: {
      es: 'Impuesto a las personas jurídicas 2027: exoneración, plazo y consecuencias de no pagar',
      en: 'Legal Entities Tax 2027: Exemption, Deadline, and Consequences of Non-Payment',
    },
    summary: {
      es: 'Si su sociedad está inscrita en el MEIC como micro o pequeña empresa, no paga este impuesto. Si no paga a tiempo, las consecuencias van desde multas hasta bloqueos en el Registro Nacional y con los notarios.',
      en: 'If your company is registered with the MEIC as a micro or small business, it does not pay this tax. If it does not pay on time, the consequences range from penalties to blocks at the National Registry and with notaries.',
    },
    content: {
      es: [
        '1. El impuesto lo pagan las sociedades mercantiles, las sucursales de sociedades extranjeras y las empresas individuales de responsabilidad limitada inscritas. La Ley 9428 lo establece en su artículo 1.',
        '2. Exoneración: si la sociedad está inscrita en el MEIC como micro o pequeña empresa, no paga este impuesto (artículo 16 de la Ley 9428). Lo mismo aplica a los pequeños y medianos productores agropecuarios inscritos en el MAG.',
        '3. Plazo de pago: el pago sin recargo vence el 1 de febrero de 2027. Esta fecha es el siguiente día hábil después del 31 de enero, que cae domingo.',
        '4. Intereses y multa por morosidad: el atraso genera intereses y una multa de 1% por cada mes o fracción de mes, sin superar el 20% del impuesto no pagado. Esta sanción no tiene reducción y se calcula sobre el monto no pagado a tiempo.',
        '5. Registro Nacional: mientras la sociedad esté morosa, no se emiten certificaciones de personería jurídica ni certificaciones literales, y no se inscribe ningún documento a su favor, como poderes, cambios de junta directiva, traspasos o reformas (artículo 5 de la Ley 9428).',
        '6. Notarios: si emiten certificaciones a una sociedad morosa, deben hacer constar esa condición en el documento (artículo 5 de la Ley 9428).',
        '7. Contratación pública: la sociedad morosa no puede contratar con el Estado ni con ninguna institución pública (artículo 5 de la Ley 9428).',
        '8. Responsabilidad de los representantes legales: son solidariamente responsables por el no pago del impuesto (artículo 4 de la Ley 9428).',
        '9. Disolución: el no pago durante tres períodos consecutivos es causal de disolución de la sociedad (artículo 7 de la Ley 9428).',
        'Fuentes oficiales: Ministerio de Hacienda, Beneficios para micro y pequeñas empresas: https://www.hacienda.go.cr/docs/BeneficiosPymes3.pdf | Ministerio de Hacienda, Infracciones y sanciones administrativas más relevantes 2026: https://www.hacienda.go.cr/docs/InfraccionesYSancionesAdministrativasMasRelevantes.pdf',
      ],
      en: [
        '1. The tax is paid by commercial companies, branches of foreign companies, and registered limited liability sole proprietorships. Law 9428 establishes it in its Article 1.',
        '2. Exemption: if the company is registered with the MEIC as a micro or small business, it does not pay this tax (Article 16 of Law 9428). The same applies to small and medium agricultural producers registered with the MAG.',
        '3. Payment deadline: payment without surcharge is due February 1, 2027. This is the next business day after January 31, which falls on a Sunday.',
        '4. Interest and late-payment penalty: late payment generates interest and a penalty of 1% per month or fraction of a month, capped at 20% of the unpaid tax. This penalty has no reduction and is calculated on the amount not paid on time.',
        '5. National Registry: while the company is delinquent, no certificates of legal personality or literal company certificates are issued, and no document in its favor is registered, such as powers of attorney, board changes, transfers, or amendments (Article 5 of Law 9428).',
        '6. Notaries: if they issue certificates to a delinquent company, they must record that status in the document (Article 5 of Law 9428).',
        '7. Public procurement: a delinquent company cannot contract with the State or any public institution (Article 5 of Law 9428).',
        '8. Legal representatives: they are jointly liable for non-payment of the tax (Article 4 of Law 9428).',
        '9. Dissolution: failure to pay for three consecutive periods is grounds for dissolving the company (Article 7 of Law 9428).',
        'Official sources: Ministry of Finance, Benefits for micro and small businesses: https://www.hacienda.go.cr/docs/BeneficiosPymes3.pdf | Ministry of Finance, Administrative infractions and sanctions, most relevant 2026: https://www.hacienda.go.cr/docs/InfraccionesYSancionesAdministrativasMasRelevantes.pdf',
      ],
    },
  },
  {
    id: '071226-buzon-hacendario-notificaciones',
    date: { es: '7 de diciembre de 2026', en: 'December 7, 2026' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    title: {
      es: 'Buzón hacendario: el medio de notificación de Hacienda a partir de 2027',
      en: 'Hacienda Mailbox: The Notification Channel Starting in 2027',
    },
    summary: {
      es: 'A partir del 1 de enero de 2027, Hacienda notificará por el buzón hacendario de TRIBU-CR. Revise sus mensajes y mantenga actualizado su correo en el RUT.',
      en: 'Starting January 1, 2027, Hacienda will notify through the TRIBU-CR Hacienda mailbox. Check your messages and keep your email updated in the RUT.',
    },
    content: {
      es: [
        'A partir del 1 de enero de 2027, el buzón hacendario de TRIBU-CR es el medio de notificación de la Administración Tributaria, según el artículo 134 del Código de Normas y Procedimientos Tributarios (CNPT) y la Ley 10982, Reformas legales para la implementación del proyecto de Hacienda Digital (Sistema TRIBU-CR).',
        'El buzón se consulta en la Oficina Virtual (OVI) de TRIBU-CR. El buzón hacendario es el único medio que la Administración Tributaria utilizará para notificar. Cada obligado tributario tiene un buzón asignado y no escoge otro medio. Las alertas por mensaje de texto o correo electrónico son solo informativas: avisan que hay un mensaje nuevo, pero la comunicación está en el buzón.',
        'Plazo: una notificación se considera recibida el día hábil siguiente al depósito en el buzón o al envío al correo electrónico. Los plazos para responder empiezan a correr desde ese día, aunque el mensaje no se haya abierto.',
        'Es obligación del contribuyente revisar periódicamente sus mensajes en el buzón, según la Ley 10982. No revisarlo no detiene los plazos y puede afectar su derecho de defensa, con posibles consecuencias administrativas, incluidas sanciones.',
        'Datos de contacto: el correo electrónico debe mantenerse actualizado también en el Registro Único Hacendario. Los cambios de teléfono o correo se hacen mediante los formularios del RUT, y todos los obligados tributarios deben presentar una declaración de actualización de datos al menos una vez al año.',
        'Recomendación: ingrese a la OVI de TRIBU-CR, confirme que su buzón esté activo y que su correo esté correcto, y revise sus mensajes con regularidad.',
        'Fuente oficial: Ministerio de Hacienda, Preguntas y respuestas TRIBU-CR y la OVI: https://www.hacienda.go.cr/docs/dPreguntasYRespuestasDeTRIBU-CR.pdf',
      ],
      en: [
        'Starting January 1, 2027, the Hacienda mailbox of TRIBU-CR becomes the notification channel of the Tax Administration, under Article 134 of the Code of Tax Rules and Procedures (CNPT) and Law 10982, Legal Reforms for the Implementation of the Digital Hacienda Project (TRIBU-CR System).',
        'The mailbox is accessed through the Virtual Office (OVI) of TRIBU-CR. The Hacienda mailbox is the only means the Tax Administration will use to notify. Each tax obligated party has an assigned mailbox and does not choose another channel. Text message and email alerts are informative only: they report a new message, but the communication itself is in the mailbox.',
        'Deadline: a notification is considered received the business day after it is deposited in the mailbox or sent to the email address. Deadlines to respond start running from that day, even if the message was not opened.',
        'Taxpayers must check their messages in the mailbox periodically, under Law 10982. Not checking does not stop deadlines and may affect the right of defense, with possible administrative consequences, including penalties.',
        'Contact details: the email address must also be kept up to date in the Registro Único Hacendario. Changes to phone or email are made through the RUT forms, and all tax obligated parties must file a data update declaration at least once a year.',
        'Recommendation: log in to the TRIBU-CR OVI, confirm that your mailbox is active and that your email is correct, and check your messages regularly.',
        'Official source: Ministry of Finance, Preguntas y respuestas TRIBU-CR y la OVI: https://www.hacienda.go.cr/docs/dPreguntasYRespuestasDeTRIBU-CR.pdf',
      ],
    },
  },
  {
    id: '301126-ganancias-capital-venta-inmuebles',
    date: { es: '30 de noviembre de 2026', en: 'November 30, 2026' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    title: {
      es: 'Ganancias de capital en la venta de inmuebles: qué debe considerar',
      en: 'Capital Gains on Real Estate Sales: What to Consider',
    },
    summary: {
      es: 'La venta de un inmueble puede generar un impuesto del 15% sobre la ganancia. Conozca la base de cálculo, las exenciones y los plazos.',
      en: 'Selling real estate may trigger a 15% tax on the gain. Learn the calculation basis, exemptions, and deadlines.',
    },
    content: {
      es: [
        'Quien vende un inmueble en Costa Rica, sea persona física o jurídica, residente o no, puede estar sujeto al impuesto sobre ganancias de capital de la Ley del Impuesto sobre la Renta N.º 7092, reformada por la Ley 9635, vigente desde el 1 de julio de 2019.',
        'La tarifa general es 15%. La ganancia es la diferencia entre el valor de transmisión y el valor de adquisición. El valor de adquisición incluye el precio pagado, las inversiones y mejoras, y los gastos y tributos de la compra, sin intereses de financiamiento, y se actualiza con el índice de precios al consumidor del INEC. En inmuebles, el valor de transmisión no puede ser menor que el valor de referencia de Bienes Inmuebles, salvo prueba en contrario.',
        'Si el inmueble fue adquirido antes de la vigencia de la ley y se vende por primera vez, puede optar por pagar 2,25% sobre el precio de venta.',
        'Están exentas la venta de la vivienda habitual, incluso si está a nombre de una persona jurídica de los mismos dueños, y las herencias, legados y donaciones, para quien dona y quien recibe. La exención cubre la herencia o donación recibida; una venta posterior del inmueble no queda cubierta por ella.',
        'Si el vendedor no es domiciliado, el comprador debe retener el 2,5% de la contraprestación total acordada, como pago a cuenta del impuesto (artículo 28 ter de la Ley 7092).',
        'El impuesto se liquida y paga dentro de los primeros quince días naturales del mes siguiente a la venta, a través de TRIBU-CR. El formulario depende del tipo de contribuyente: 110 para personas físicas, 111 para personas jurídicas y 112 para personas públicas.',
        'Multas por deberes formales: según la guía oficial de Hacienda Infracciones y Sanciones Administrativas más relevantes 2026, presentar una declaración autoliquidativa fuera de plazo se sanciona con multa de medio salario base (artículo 79: ¢231.100). El atraso en el pago del tributo genera una multa de 1% por cada mes o fracción, sin superar 20% de esa suma (artículos 80 y 80 bis). Salario base vigente en 2026: ¢462.200.',
        'Antes de vender o comprar, revise con su contador la fecha y el costo de compra, las mejoras realizadas y el valor de referencia del inmueble.',
        'Fuentes oficiales: Ministerio de Hacienda, Tarifas de rentas de capital: https://www.hacienda.go.cr/docs/TarifasRentasCapital.pdf | Ministerio de Hacienda, Infracciones y Sanciones Administrativas más relevantes 2026: https://www.hacienda.go.cr/docs/InfraccionesYSancionesAdministrativasMasRelevantes.pdf',
      ],
      en: [
        'Anyone who sells real estate in Costa Rica, whether an individual or a legal entity, resident or not, may be subject to the capital gains tax of the Income Tax Law No. 7092, as amended by Law 9635, in force since July 1, 2019.',
        'The general rate is 15%. The gain is the difference between the transfer value and the acquisition value. The acquisition value includes the price paid, investments and improvements, and expenses and taxes of the purchase, excluding financing interest, and is adjusted by the consumer price index of the INEC. For real estate, the transfer value cannot be lower than the reference value of Bienes Inmuebles, unless proven otherwise.',
        'If the property was acquired before the law took effect and is sold for the first time, the seller may choose to pay 2.25% of the sale price.',
        'The sale of the main residence is exempt, even if it is held by a legal entity owned by the same persons, as are inheritances, legacies, and donations, for both the giver and the recipient. The exemption covers the inheritance or donation received; a later sale of the property is not covered by it.',
        'If the seller is not domiciled in Costa Rica, the buyer must withhold 2.5% of the total agreed consideration, as a payment on account of the tax (Article 28 ter of Law 7092).',
        'The tax must be settled and paid within the first fifteen calendar days of the month following the sale, through TRIBU-CR. The form depends on the taxpayer type: 110 for individuals, 111 for legal entities, and 112 for public entities.',
        'Penalties for formal duties: according to the official Hacienda guide Infracciones y Sanciones Administrativas más relevantes 2026, filing a self-assessment return late is penalized with a fine of half a base salary (Article 79: ¢231,100). Late payment of the tax carries a fine of 1% per month or fraction, not exceeding 20% of that amount (Articles 80 and 80 bis). Base salary in effect for 2026: ¢462,200.',
        'Before buying or selling, review with your accountant the acquisition date and cost, improvements made, and the reference value of the property.',
        'Official sources: Ministry of Finance, Tarifas de rentas de capital: https://www.hacienda.go.cr/docs/TarifasRentasCapital.pdf | Ministry of Finance, Infracciones y Sanciones Administrativas más relevantes 2026: https://www.hacienda.go.cr/docs/InfraccionesYSancionesAdministrativasMasRelevantes.pdf',
      ],
    },
  },
  {
    id: '211126-declaraciones-iva-datos-contador',
    date: { es: '21 de noviembre de 2026', en: 'November 21, 2026' },
    readTime: { es: '3 min de lectura', en: '3 min read' },
    title: {
      es: 'Declaraciones de IVA: datos del contador que las elabora',
      en: 'VAT Returns: Details of the Accountant Who Prepares Them',
    },
    summary: {
      es: 'A partir del 1 de febrero de 2027, los formularios de IVA piden identificar al contador que elaboró la declaración.',
      en: 'From February 1, 2027, VAT forms ask for the identification of the accountant who prepared the return.',
    },
    content: {
      es: [
        'La Resolución MH-DGT-RES-0033-2026 agrega una sección a los formularios de IVA 150, 151, 152 y 157. En ella se indica si la declaración fue elaborada por un profesional en ciencias contables o económicas y, en ese caso, se consignan su número de identificación (cédula de identidad, DIMEX o NITE), su nombre, el colegio profesional al que está incorporado y su número de carné de agremiado.',
        'Aplica a las declaraciones de IVA que se presenten a partir de su entrada en vigor, sea que el contribuyente las presente directamente o por medio de un tercero autorizado. No aplica a las rectificativas de periodos anteriores. Rige a partir del 1 de febrero de 2027.',
        'La Administración Tributaria busca dar trazabilidad a las declaraciones y detectar posibles anomalías. La resolución aclara que no cambia la responsabilidad del contribuyente sobre sus estados financieros, registros contables ni control interno.',
        'Si su contador elabora sus declaraciones de IVA, será él quien complete esta sección con sus propios datos. Conviene conversar con él desde ahora sobre cómo se hará, para que cada declaración salga completa desde el primer periodo. El Código de Normas y Procedimientos Tributarios sanciona la información incompleta o incorrecta en las declaraciones; consulte con su contador.',
        'Fuente: Resolución MH-DGT-RES-0033-2026 (21 de octubre de 2026), La Gaceta Alcance N.º 154 a La Gaceta N.º 220, del 19 de noviembre de 2026: https://www.imprentanacional.go.cr/pub/2026/11/19/ALCA154_19_11_2026.pdf',
      ],
      en: [
        'Resolution MH-DGT-RES-0033-2026 adds a section to VAT forms 150, 151, 152 and 157. It states whether the return was prepared by a professional in accounting or economic sciences and, if so, records that professional’s identification number (cédula de identidad, DIMEX or NITE), name, the professional association they belong to, and their membership card number.',
        'It applies to VAT returns filed from its entry into force, whether the taxpayer files them directly or through an authorized third party. It does not apply to corrective returns for earlier periods. It takes effect on February 1, 2027.',
        'The Tax Administration seeks traceability in returns and to detect possible irregularities. The resolution makes clear that it does not change the taxpayer’s responsibility for financial statements, accounting records or internal control.',
        'If your accountant prepares your VAT returns, they will complete this section with their own details. It is worth discussing with them now how this will be handled, so each return is complete from the first period. The Código de Normas y Procedimientos Tributarios penalizes incomplete or incorrect information in returns; consult your accountant.',
        'Source: Resolution MH-DGT-RES-0033-2026 (October 21, 2026), La Gaceta Alcance No. 154 to La Gaceta No. 220, of November 19, 2026: https://www.imprentanacional.go.cr/pub/2026/11/19/ALCA154_19_11_2026.pdf',
      ],
    },
  },
  {
    id: '181126-modificacion-facturaelectronica',
    date: { es: '18 de noviembre de 2026', en: 'November 18, 2026' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    title: {
      es: 'Nuevos códigos de referencia en Factura Electrónica (versión 4.4)',
      en: 'New Reference Codes in Electronic Invoicing (Version 4.4)',
    },
    summary: {
      es: 'Desde el 1 de noviembre de 2026, los códigos 13 a 15 indican el motivo por el que se anula, corrige o sustituye un comprobante por error material, y el 16 sustituye uno rechazado.',
      en: 'Since November 1, 2026, codes 13 to 15 state the reason a voucher is cancelled, corrected, or replaced for a material error, and code 16 replaces a rejected voucher.',
    },
    content: {
      es: [
        'A partir del 1 de noviembre de 2026, los comprobantes electrónicos deben usar los nuevos códigos de referencia de los Anexos y Estructuras de comprobantes electrónicos versión 4.4 del Ministerio de Hacienda. Los códigos 13, 14 y 15 se usan para corregir errores materiales, y el 16 para sustituir un comprobante rechazado. El 19 es el tipo de documento de la Factura Electrónica de Exportación, no un motivo de corrección. Los códigos 01 y 07 se mantienen.',
        'Cómo se corrige: un comprobante electrónico válido no se anula directamente. Toda corrección se hace con una nota de crédito o débito electrónica que identifique la factura que modifica. El código 13 anula el documento de referencia por error material, el 14 corrige el monto y el 15 sustituye el comprobante.',
        'Facturas de meses o años anteriores: la nota de crédito se emite al momento de la corrección, pero tiene efecto en el período original de la factura, y no en el mes en que se detecta el error. Por ejemplo, una factura de mayo con un error en el monto se anula con nota de crédito código 13 y se emite una nueva factura con el monto correcto, código 15.',
        'Declaraciones de períodos anteriores: si una nota de crédito anula o modifica una factura ya declarada, el período original debe revisarse, incluido el IVA (débito o crédito fiscal) y la renta. Si cambian los montos declarados, esas declaraciones deben rectificarse y hacer los ajustes correspondientes. Si el ajuste aumenta el impuesto, la diferencia puede generar intereses. Consulte con su contador antes de corregir.',
        'Recomendaciones: confirme con su proveedor de facturación electrónica que el sistema incluye la versión 4.4 y permite usar los nuevos códigos. Revise sus cierres de período antes de corregir comprobantes de meses anteriores. Otras fuentes del sector indican además que el sistema debe aceptar cédulas jurídicas alfanuméricas; este punto aún no aparece en el documento oficial.',
        'Fuentes oficiales: Ministerio de Hacienda, Comunica Actualización de los Anexos y Estructuras versión 4.4: https://www.hacienda.go.cr/docs/ActualizacionAnexosyEstructurasVersion4.4CEv2.pdf | Disposiciones técnicas de comprobantes electrónicos (artículo 9 y Anexo 1): https://www.hacienda.go.cr/docs/DGT-R-000-2024DisposicionesTecnicasDeComprobantesElectronicosCP.pdf',
      ],
      en: [
        'Since November 1, 2026, electronic vouchers must use the new reference codes of the Electronic Voucher Annexes and Structures, version 4.4, issued by the Ministry of Finance. Codes 13, 14, and 15 are used to correct material errors, and code 16 replaces a rejected voucher. Code 19 is the document type for the Electronic Export Invoice, not a correction reason. Codes 01 and 07 remain in use.',
        'How corrections work: a valid electronic voucher cannot be cancelled directly. Every correction is made with an electronic credit or debit note that identifies the invoice it modifies. Code 13 cancels the reference document for a material error, code 14 corrects the amount, and code 15 replaces the voucher.',
        'Invoices from prior months or years: the credit note is issued when the correction is made, but it has effect on the original period of the invoice, not on the month the error is found. For example, a May invoice with an error in the amount is cancelled with a code 13 credit note, and a new invoice with the correct amount is issued with code 15.',
        'Returns from prior periods: if a credit note cancels or modifies an invoice already reported, the original period must be reviewed, including VAT (output or input) and income tax. If the amounts declared change, those returns must be rectified and the corresponding adjustments made. If the adjustment increases the tax, the difference may bear interest. Consult your accountant before correcting.',
        'Recommendations: confirm with your e-invoicing provider that the system includes version 4.4 and allows the new codes. Review your period closings before correcting vouchers from earlier months. Other sector sources also indicate that the system must accept alphanumeric legal-entity IDs; this point does not yet appear in the official document.',
        'Official sources: Ministry of Finance, Update to the Electronic Voucher Annexes and Structures, version 4.4: https://www.hacienda.go.cr/docs/ActualizacionAnexosyEstructurasVersion4.4CEv2.pdf | Technical Provisions for Electronic Vouchers (article 9 and Annex 1): https://www.hacienda.go.cr/docs/DGT-R-000-2024DisposicionesTecnicasDeComprobantesElectronicosCP.pdf',
      ],
    },
  },
  {
    id: '041126-control-d270-retenciones',
    date: { es: '4 de noviembre de 2026', en: 'November 4, 2026' },
    readTime: { es: '3 min de lectura', en: '3 min read' },
    title: {
      es: 'Orden documental para Formulario D-270, retenciones y operaciones transfronterizas',
      en: 'Documentary Order for Form D-270, Withholdings, and Cross-Border Operations',
    },
    summary: {
      es: 'Formulario D-270 (resolución MH-DGT-RES-0010-2026): presentación de compras y pagos sin comprobante electrónico validado, con plazo de enero de 2027 para 2026 y presentación mensual desde 2027.',
      en: 'Form D-270 (Resolution MH-DGT-RES-0010-2026): reporting purchases and payments without a validated electronic receipt, due January 2027 for 2026 and monthly from 2027.',
    },
    content: {
      es: [
        'El Formulario D-270 es una declaración informativa que se presenta según la Resolución MH-DGT-RES-0010-2026. Su objetivo es informar a Tributación sobre las compras y los pagos que no cuentan con un comprobante electrónico validado.',
        'Debe presentarla, entre otros, quien pague intereses y comisiones no sujetos a IVA a entidades financieras supervisadas (excepto seguros), y quien compre bienes o servicios a instituciones públicas que no están obligadas a emitir comprobante electrónico, como municipalidades, la CCSS, el Banco Central, el Poder Judicial, el TSE y las universidades públicas para actividades no sujetas a IVA. Aplica a personas físicas y jurídicas, fideicomisos, condominios, ONG y partidos políticos.',
        'No incluye las importaciones ni las exportaciones, las operaciones respaldadas por comprobante electrónico, las operaciones ya reportadas en declaraciones de autoliquidación, ni los montos sujetos a retención que se informan en el formulario D-150. Reportar una compra en el D-270 no sustituye la factura electrónica obligatoria.',
        'Plazo: para las operaciones de 2026 se presenta una sola declaración consolidada, a más tardar dentro de los primeros 25 días naturales de enero de 2027. Esta opción de presentación única aplica solo al periodo 2026. A partir de 2027, la declaración se presenta mensualmente, dentro de los primeros 25 días naturales del mes siguiente al periodo informado.',
        'Multas: omitir información, presentarla tarde o con datos incorrectos puede generar sanciones según el Código de Normas y Procedimientos Tributarios, desde tres salarios base (¢1.386.600) hasta cien salarios base (¢46.220.000), según los montos vigentes en 2026.',
        'Orden documental recomendado: identifique las operaciones con anticipación, separe los comprobantes electrónicos de las operaciones sin comprobante, y conserve organizada la documentación de respaldo de cada pago y cada retención. Revise el registro cada mes para no acumular operaciones pendientes.',
      ],
      en: [
        'Form D-270 is an informational return filed under Resolution MH-DGT-RES-0010-2026. Its purpose is to inform Tax Administration about purchases and payments that do not have a validated electronic receipt.',
        'It must be filed, among others, by whoever pays interest and commissions not subject to VAT to supervised financial entities (except insurance), and by whoever buys goods or services from public institutions not required to issue electronic receipts, such as municipalities, the CCSS, the Central Bank, the Judiciary, the TSE, and public universities for activities not subject to VAT. It applies to individuals and legal entities, trusts, condominiums, NGOs, and political parties.',
        'It excludes imports and exports, operations backed by electronic receipts, operations already reported in self-assessment returns, and amounts subject to withholding that are reported on form D-150. Reporting a purchase on the D-270 does not replace the mandatory electronic invoice.',
        'Deadline: for 2026 operations, a single consolidated return is filed no later than the first 25 natural days of January 2027. This single-filing option applies only to the 2026 period. From 2027, the return is filed monthly, within the first 25 natural days of the month following the period reported.',
        'Fines: omitting information, filing late, or submitting incorrect data may result in penalties under the Código de Normas y Procedimientos Tributarios, from three base salaries (¢1,386,600) up to one hundred base salaries (¢46,220,000), based on amounts in effect for 2026.',
        'Recommended documentary order: identify operations in advance, separate electronic receipts from operations without a receipt, and keep the supporting documents for each payment and withholding organized. Review the record monthly so pending operations do not accumulate.',
      ],
    },
  },
  {
    id: '201026-sociedades-inactivas-rtbf',
    date: { es: '20 de octubre de 2026', en: 'October 20, 2026' },
    readTime: { es: '3 min de lectura', en: '3 min read' },
    title: {
      es: 'Seguimiento de cumplimiento en Sociedades Inactivas y RTBF',
      en: 'Compliance Tracking for Inactive Companies and RTBF',
    },
    summary: {
      es: 'Cada 30 de abril: declaración informativa D-272 de sociedades inactivas y declaración ordinaria anual del Registro de Transparencia y Beneficiarios Finales (RTBF).',
      en: 'Every April 30: informational return D-272 for inactive companies and the annual ordinary declaration of the Transparency and Beneficial Ownership Registry (RTBF).',
    },
    content: {
      es: [
        'Sociedad inactiva no significa sociedad sin obligaciones. Una sociedad inactiva también debe presentar su declaración informativa anual ante Hacienda, con el formulario D-272, según la Resolución MH-DGT-RES-0013-2025. Se presenta a través de TRIBU-CR, a más tardar el 30 de abril de cada año, y solo durante el periodo que establece la normativa.',
        'El Registro de Transparencia y Beneficiarios Finales (RTBF) es obligatorio según la Ley 9416 y la Circular DPJ-002-2026 del Registro Nacional. La declaración ordinaria anual vence el 30 de abril de cada año, y solo durante el periodo que establece la normativa. Si la entidad no cumple, el Registro Nacional no emite certificaciones de personería jurídica ni inscribe documentos, y el incumplimiento debe anotarse en las certificaciones notariales.',
        'El incumplimiento puede generar una multa equivalente al 2% de la cifra de los ingresos brutos del periodo fiscal anterior, con un mínimo de tres salarios base (¢1.386.600) y un máximo de cien salarios base (¢46.220.000), según los montos vigentes en 2026.',
        'Recomendación: antes de marzo de cada año, verifique si la sociedad es activa o inactiva, qué declaraciones le aplican y si su información en el RTBF está actualizada.',
      ],
      en: [
        'An inactive company is not a company without obligations. An inactive company must also file its annual informational return with Hacienda, form D-272, under Resolution MH-DGT-RES-0013-2025. It is filed through TRIBU-CR no later than April 30 of each year, and only during the period set by the regulations.',
        'The Transparency and Beneficial Ownership Registry (RTBF) is mandatory under Law 9416 and Circular DPJ-002-2026 of the National Registry. The annual ordinary declaration is due April 30 of each year, and only during the period set by the regulations. If the entity does not comply, the National Registry does not issue legal-capacity certificates or record documents, and the non-compliance must be noted on notarial certificates.',
        'Non-compliance may result in a fine equal to 2% of gross income for the prior fiscal period, with a minimum of three base salaries (¢1,386,600) and a maximum of one hundred base salaries (¢46,220,000), based on amounts in effect for 2026.',
        'Recommendation: before March of each year, check whether the company is active or inactive, which declarations apply to it, and whether its RTBF information is up to date.',
      ],
    },
  },
];
