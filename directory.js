const rayuela = { name: 'Rayuela', url: 'https://rayuela.educarex.es/' };
const classroom = { name: 'Google Classroom', url: 'https://classroom.google.com/' };

// El código oficial identifica el centro aunque cambie su nombre visible.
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
        links: [
          rayuela,
          classroom,
          { name: 'Web del instituto', url: 'https://sites.google.com/iesalbarregas.es/portada/inicio' },
          { name: 'Tablón de anuncios', url: 'https://sites.google.com/iesalbarregas.es/tablondeanuncios/' },
          { name: 'Facebook', url: 'https://www.facebook.com/IESAlbarregas' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies.albarregas/' },
        ],
      },
      {
        id: '06003370',
        name: 'IES Santa Eulalia',
        accent: '#7c324a',
        links: [
          rayuela,
          classroom,
          { name: 'Web del instituto', url: 'https://iessantaeulalia.educarex.es/' },
          { name: 'Facebook', url: 'https://www.facebook.com/InstitutoStaEulaliaMerida/' },
          { name: 'Instagram', url: 'https://www.instagram.com/ies_santaeulalia/' },
        ],
      },
    ],
  },
];
