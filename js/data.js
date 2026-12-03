/* Contenido compartido — edita aquí y se actualiza en todo el sitio.
   REGLA: los textos salen de alphaadministracion.com o de las publicaciones de @administracionalpha. */
window.AL = window.AL || {};

/* Cada subpágina es un "piso" del edificio */
AL.NAV = [
  { href: 'nosotros.html', key: 'nosotros', label: 'Nosotros', piso: '1', icon: 'users', desc: 'Quiénes somos, misión, visión y valores', img: 'assets/oficinas/oficina-2.webp' },
  { href: 'servicios.html', key: 'servicios', label: 'Servicios', piso: '2', icon: 'layers', desc: 'Equipo legal, equipo contable y certificaciones', img: 'assets/condominios/mistiq-gardens-3.webp' },
  { href: 'condominios.html', key: 'condominios', label: 'Condominios', piso: '3', icon: 'building', desc: 'Quienes nos dan su confianza', img: 'assets/condominios/mistiq-gardens-2.webp' },
  { href: 'comunidad.html', key: 'comunidad', label: 'Comunidad', piso: '4', icon: 'heart', desc: 'Convivencia, cuidado y sugerencias', img: 'assets/condominios/la-rejoyada-3.webp' },
  { href: 'contacto.html', key: 'contacto', label: 'Contacto', piso: '5', icon: 'phone', desc: 'Solicita información y visita nuestras oficinas', img: 'assets/oficinas/oficina-7.webp' }
];

AL.CONTACT = {
  phone: '999-394-4671', phoneHref: 'tel:+529993944671', whatsapp: '5219993944671',
  email: 'alpha.adm.servicios@gmail.com',
  instagram: 'https://www.instagram.com/administracionalpha', igHandle: '@administracionalpha',
  facebook: 'https://www.facebook.com/profile.php?id=61558817031350'
  // PENDIENTE: su enlace de LinkedIn apunta a linkedin.com sin perfil; se omite hasta tener el bueno.
};
AL.wa = (msg) => 'https://wa.me/' + AL.CONTACT.whatsapp + '?text=' + encodeURIComponent(msg || 'Hola Alpha Administración, me gustaría recibir información.');

AL.CIUDADES = {
  playa:  { n: 'Playa del Carmen', img: 'assets/condominios/bali-mallorca-2.webp', foto: 'Bali · Mallorca', txt: 'Fracc. Punta Estrella, Calle Punta Umbria, Lt8 MZ 49. Playa del Carmen, Solidaridad, Q.Roo.' },
  merida: { n: 'Mérida', img: 'assets/condominios/la-rejoyada-3.webp', foto: 'La Rejoyada', txt: 'Plaza Fora, Calle 22 Esq. Calle 61, Locales 14 y 15, Conkal, Yuc.' },
  tulum:  { n: 'Tulum', img: 'assets/condominios/mistiq-gardens-2.webp', foto: 'Mistiq Gardens', txt: 'Nos distinguimos por ofrecer una gestión impecable, atención personalizada y un compromiso constante con la satisfacción de nuestros propietarios.' },
  cancun: { n: 'Cancún', img: 'assets/condominios/midtown-3.webp', foto: 'Midtown Condos', txt: 'Nuestro alcance ha llegado a la próspera zona de Cancún, destacando nuestra capacidad para construir relaciones sólidas con propietarios e inquilinos.' }
};

AL.OFICINAS = [
  { n: 'Mérida', dir: 'Conkal, Yuc. Plaza Fora, Calle 22 Esq. Calle 61, Locales 14 y 15.', link: 'https://maps.app.goo.gl/Q2FQ5BxTMSnTLVJ37',
    map: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3723.4279003698925!2d-89.53610704940179!3d21.055565248197112!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f56795c61f8650f%3A0x73e1796c5b618c32!2sAlpha%20Administraci%C3%B3n!5e0!3m2!1ses-419!2smx!4v1764942961046!5m2!1ses-419!2smx' },
  { n: 'Playa del Carmen', dir: 'Solidaridad, Q.Roo. Fracc. Punta Estrella, Calle Punta Umbria, Lt8 MZ 49.', link: 'https://maps.app.goo.gl/oisTd9qRo11ELGG1A',
    map: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7466.748633279366!2d-87.086847!3d20.654345!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e42e8db2f2511%3A0x3502b7747e316311!2s77723%20Playa%20del%20Carmen%2C%20Q.R.!5e0!3m2!1ses-419!2smx!4v1764949228400!5m2!1ses-419!2smx' }
];

AL.SERVICIOS = [
  { n: 'Claridad financiera', icon: 'calc', t: 'Registros contables de ingresos, gastos, costos, conciliaciones bancarias, elaboración de estados financieros, rendición de cuentas, etc.', img: 'assets/sitio/contable.webp',
    eq: 'Equipo contable', wa: 'Hola Alpha Administración, me interesa el respaldo contable para mi condominio.', p: ['Nuestro despacho contable se dedica a mantener el orden y asegurar el cumplimiento de todas las obligaciones fiscales necesarias para cada Asociación Civil. Nos comprometemos a conservar la transparencia en la gestión financiera del condominio, desde el manejo de los gastos más mínimos hasta las erogaciones más complejas.', 'Garantizamos a todos los integrantes de la asociación civil que todo estará en perfecto orden, permitiéndoles dormir tranquilos y confiados en la correcta administración financiera de su comunidad.'] },
  { n: 'Respaldo legal', icon: 'scale', t: 'Asesoramiento completo y participación activa en asambleas, asegurando el cumplimiento de normativas y la toma de decisiones informadas.', img: 'assets/sitio/legal.webp',
    eq: 'Equipo legal', wa: 'Hola Alpha Administración, me interesa el respaldo legal para mi condominio.', p: ['<b>Abogados especializados en Derecho Condominal y Derecho Inmobiliario.</b>', 'Nuestro despacho legal se especializa en la resolución efectiva de situaciones jurídicas condominales. Ofrecemos orientación integral a los comités de vigilancia, condóminos, miembros de la asociación civil y la administración para garantizar un óptimo funcionamiento en su desarrollo residencial.'] },
  { n: 'Respaldo fiscal', icon: 'file', t: 'Los contactos necesarios para agilizar cualquier trámite y resolver situaciones de emergencia que se presenten.', tags: ['Municipio', 'SAT', 'CFE', 'Aguakan', 'CAPA'], img: 'assets/oficinas/oficina-2.webp' },
  { n: 'Infraestructura', icon: 'building', t: 'Nuestra experiencia, talento y compromiso para ayudarte, un grupo de expertos y herramientas que garantiza a nuestros clientes un servicio de calidad.', img: 'assets/oficinas/oficina-4.webp' }
];

/* Lo que se enciende en el edificio de Inicio */
AL.INCLUYE = AL.SERVICIOS.concat([
  { n: 'Certificación CANACO', icon: 'shield', t: 'CANACO SERVYTUR.' },
  { n: 'Certificación REPSE', icon: 'check', t: 'Registro de Prestadores de Servicios Especializados u Obras Especializadas.' }
]);

/* PENDIENTE: testimonios REALES del cliente: { t: 'texto', n: 'Nombre', c: 'archivo del condominio, ej. prana' }
   Mientras esté vacío se ven espacios de muestra. Antes de publicar: llenarlo, o poner AL.BORRADOR = false para ocultar la sección. */
AL.TESTIMONIOS = [];
AL.BORRADOR = true;
