export const regionalCalendar = {
  name: 'Calendario escolar 2026/27',
  url: 'https://doe.juntaex.es/otrosFormatos/html.php?anio=2026&doe=1160o&xml=2026061567',
  detail: 'Calendario de Extremadura en el DOE',
};

export const services = [
  { name: 'Rayuela', url: 'https://rayuela.educarex.es/', detail: 'Comunicaciones, seguimiento escolar y Secretaría Virtual' },
  { name: 'Escolarización', url: 'https://escolarizacion.educarex.es/?op=zsec', detail: 'Zonas de Secundaria e información de Educarex' },
  { name: 'Becas y ayudas', url: 'https://www.becaseducacion.gob.es/portada.html', detail: 'Convocatorias del Ministerio de Educación' },
  { name: 'Google Classroom', url: 'https://classroom.google.com/', detail: 'Tus clases y tareas' },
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
        accent: '#14546c',
        studies: 'ESO, Bachillerato y Formación Profesional',
        address: 'Avenida Felipe Corchero, 37 · 06800 Mérida',
        phone: '924 00 98 56',
        news: [
          { name: 'Tablón de anuncios', url: 'https://sites.google.com/iesalbarregas.es/tablondeanuncios/inicio', detail: 'Avisos y convocatorias del instituto' },
        ],
        links: [
          { name: 'Oferta educativa', url: 'https://sites.google.com/educarex.es/ofertaeducativaiesalbarregas/inicio' },
          { name: 'Web del instituto', url: 'https://sites.google.com/iesalbarregas.es/portada/inicio' },
          { name: 'Facebook', url: 'https://www.facebook.com/IESAlbarregas' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies.albarregas/' },
        ],
        secretary: {
          name: 'Secretaría y cita previa',
          url: 'https://sites.google.com/iesalbarregas.es/portada/contacto-y-cita-previa',
          detail: 'Contacto y canales de atención del Albarregas',
        },
      },
      {
        id: '06003370',
        name: 'IES Santa Eulalia',
        accent: '#7c324a',
        studies: 'ESO, Bachillerato, Formación Profesional y enseñanza de adultos',
        address: 'Avenida Reina Sofía, s/n · 06800 Mérida',
        phone: '924 00 94 30',
        news: [
          { name: 'Noticias del instituto', url: 'https://iessantaeulalia.educarex.es/', detail: 'Publicaciones y actividades de la web del centro' },
        ],
        links: [
          { name: 'Oferta formativa', url: 'https://iessantaeulalia.educarex.es/informacion/oferta-formativa/' },
          { name: 'Biblioteca', url: 'https://iessantaeulalia.educarex.es/informacion/biblioteca/' },
          { name: 'Web del instituto', url: 'https://iessantaeulalia.educarex.es/' },
          { name: 'Facebook', url: 'https://www.facebook.com/InstitutoStaEulaliaMerida/' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies_santaeulalia/' },
        ],
        secretary: {
          name: 'Secretaría del instituto',
          url: 'https://iessantaeulalia.educarex.es/secretaria/',
          detail: 'Información y documentación del Santa Eulalia',
        },
      },
    ],
  },
];
