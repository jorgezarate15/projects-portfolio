export const profile = {
  name: 'Jorge Zarate',
  role: 'Desarrollador Full Stack Junior',
  education: {
    program: 'Tecnología en Desarrollo de Software',
    institution: 'Uniagustiniana',
    status: 'En curso',
    credentials: [
      {
        id: 'icpc-colombia-2026',
        title: 'Maratón Nacional de Programación',
        issuer: 'ICPC Colombia 2026',
        recognition: 'Honorable Mention',
        href: 'https://www.linkedin.com/in/jorge-david-z%C3%A1rate-martinez-45746b266/overlay/Certifications/53672557/treasury/?profileId=ACoAAEE1QsMBrIjfn_NeHKkSBIMan24hX-ZwwMk',
      },
      {
        id: 'web-development-with-python',
        title: 'Web Development with Python',
        issuer: 'IBM',
        date: 'Septiembre de 2026',
        href: 'https://www.credly.com/badges/d2d1125d-2b2c-4219-bea9-5f0ebbc31bad/linked_in_profile',
      },
      {
        id: 'agile-explorer',
        title: 'Agile Explorer',
        issuer: 'IBM',
        date: 'Agosto de 2026',
        href: 'https://www.credly.com/badges/6c0973da-c854-46e3-9b9e-302c5e92a69f/linked_in_profile',
      },
    ],
  },
  about:
    'Soy Jorge Zarate, Desarrollador Full Stack Junior y estudiante de Desarrollo de Software.',
};

export const navigationItems = [
  { label: 'Inicio', href: '#home' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Habilidades', href: '#Skills' },
  { label: 'Formación', href: '#certificates' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
];

export const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    value: '@jorgezarate15',
    href: 'https://github.com/jorgezarate15',
    external: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    value: 'Perfil profesional',
    href: 'https://www.linkedin.com/in/jorge-david-z%C3%A1rate-martinez-45746b266',
    external: true,
  },
  {
    id: 'email',
    name: 'Correo',
    value: 'jorgedavidzaratemartinez15@gmail.com',
    href: 'mailto:jorgedavidzaratemartinez15@gmail.com',
    external: false,
  },
];
