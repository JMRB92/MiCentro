export const regionalCalendar = {
  name: 'Calendario escolar 2026/27',
  embedded: true,
  url: 'https://doe.juntaex.es/otrosFormatos/html.php?anio=2026&doe=1160o&xml=2026061567',
  detail: 'Calendario de Extremadura en el DOE',
};

export const services = [
  { name: 'Rayuela', url: 'https://rayuela.educarex.es/', detail: 'Consulta comunicaciones, faltas y calificaciones en Rayuela. Para solicitudes y gestiones de matrícula, accede a su Secretaría Virtual con tu cuenta.' },
  { name: 'Escolarización', url: 'https://escolarizacion.educarex.es/?op=zsec', detail: 'Consulta las zonas de Secundaria, los centros adscritos y la oferta educativa en Educarex. Para presentar una solicitud, consulta las instrucciones de la convocatoria.' },
  { name: 'Becas y ayudas', url: 'https://www.becaseducacion.gob.es/portada.html', detail: 'Consulta requisitos y plazos de las becas y ayudas del Ministerio. Cada convocatoria indica cómo presentar y seguir la solicitud.' },
  { name: 'Google Classroom', url: 'https://classroom.google.com/', detail: 'Entra con la cuenta de tu centro para ver tus clases, consultar materiales y entregar tareas.' },
];

// Los códigos oficiales son estables y se usan para recordar el centro.
export const cities = [
  {
    id: 'merida',
    name: 'Mérida',
    province: 'Badajoz',
    schools: [
      {
        id: '06006863',
        name: 'IES Albarregas',
        accent: '#16138a',
        highlight: '#b7bcff',
        logo: './assets/ies-albarregas.jpg',
        studies: 'ESO, Bachillerato y Formación Profesional',
        address: 'Avenida Felipe Corchero, 37 · 06800 Mérida',
        phone: '924 00 98 56',
        news: [
          { name: 'Tablón de anuncios', url: 'https://sites.google.com/iesalbarregas.es/tablondeanuncios/inicio', detail: 'Consulta avisos, convocatorias y orientaciones para la matrícula y la solicitud de títulos en el tablón del Albarregas.' },
        ],
        links: [
          { name: 'Oferta educativa', url: 'https://sites.google.com/educarex.es/ofertaeducativaiesalbarregas/inicio', detail: 'Consulta la oferta de ESO, Bachillerato y Formación Profesional del Albarregas.' },
          { name: 'Web del instituto', url: 'https://sites.google.com/iesalbarregas.es/portada/inicio', detail: 'Accede a los recursos, avisos y enlaces del IES Albarregas.' },
          { name: 'Facebook', url: 'https://www.facebook.com/IESAlbarregas', detail: 'Consulta las publicaciones del IES Albarregas en Facebook.' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies.albarregas/', detail: 'Consulta las publicaciones del IES Albarregas en Instagram.' },
        ],
        secretary: {
          name: 'Secretaría y cita previa',
          url: 'https://sites.google.com/iesalbarregas.es/portada/contacto-y-cita-previa',
          detail: 'Consulta los canales de atención y las indicaciones del centro para pedir cita previa.',
          showContact: true,
        },
      },
      {
        id: '06003370',
        name: 'IES Santa Eulalia',
        accent: '#07598e',
        highlight: '#ff9d59',
        logo: './assets/ies-santa-eulalia.png',
        studies: 'ESO, Bachillerato, Formación Profesional y enseñanza de adultos',
        address: 'Avenida Reina Sofía, s/n · 06800 Mérida',
        phone: '924 00 94 30',
        news: [
          { name: 'Noticias del instituto', url: 'https://iessantaeulalia.educarex.es/', detail: 'Consulta las últimas publicaciones del Santa Eulalia, sus actividades y las convocatorias que anuncia el instituto.' },
        ],
        links: [
          { name: 'Oferta formativa', url: 'https://iessantaeulalia.educarex.es/informacion/oferta-formativa/', detail: 'Consulta la oferta de ESO, Bachillerato, ciclos formativos y enseñanzas para adultos del Santa Eulalia.' },
          { name: 'Biblioteca', url: 'https://iessantaeulalia.educarex.es/informacion/biblioteca/', detail: 'Accede a la sección de Biblioteca del IES Santa Eulalia.' },
          { name: 'Web del instituto', url: 'https://iessantaeulalia.educarex.es/', detail: 'Accede a la web del Santa Eulalia para consultar departamentos, documentos y proyectos.' },
          { name: 'Facebook', url: 'https://www.facebook.com/InstitutoStaEulaliaMerida/', detail: 'Consulta las publicaciones relacionadas con el IES Santa Eulalia en Facebook.' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies_santaeulalia/', detail: 'Consulta las publicaciones relacionadas con el IES Santa Eulalia en Instagram.' },
        ],
        secretary: {
          name: 'Secretaría del instituto',
          url: 'https://iessantaeulalia.educarex.es/secretaria/',
          detail: 'Consulta la información de Secretaría, los libros de texto y las convocatorias del instituto.',
          showContact: true,
        },
      },
    ],
  },
];
