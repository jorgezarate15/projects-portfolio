export const projectGroups = [
  {
    id: 'existing',
    title: 'Proyectos existentes',
    projects: [
      {
        id: 'veterinaria-azulito',
        name: 'Veterinaria Azulito',
        type: 'Sitio web para una veterinaria',
        description:
          'Página web que presenta información de una veterinaria e incluye un formulario.',
        status: 'existing',
        statusLabel: 'Proyecto existente',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        repository: 'https://github.com/jorgezarate15/Veterinary-website',
        demo: null,
      },
      {
        id: 'arkanoid',
        name: 'Arkanoid',
        type: 'Videojuego',
        description:
          'Juego desarrollado en C++, inspirado en el clásico Arkanoid.',
        status: 'existing',
        statusLabel: 'Proyecto existente',
        technologies: ['C++', 'raylib'],
        repository: 'https://github.com/jorgezarate15/arkanoid-cpp',
        demo: null,
      },
    ],
  },
  {
    id: 'development',
    title: 'En desarrollo',
    projects: [
      {
        id: 'panel-de-ventas',
        name: 'Panel de ventas',
        description: 'Aplicación de gestión y visualización de ventas.',
        role: 'Desarrollo Full Stack',
        status: 'development',
        statusLabel: 'En desarrollo',
        technologies: [],
        repository: null,
        demo: null,
      },
      {
        id: 'pixel-art-editor',
        name: 'Pixel Art Editor',
        nameProvisional: true,
        type: 'Aplicación web',
        description: 'Aplicación web para crear dibujos mediante pixel art.',
        status: 'development',
        statusLabel: 'En desarrollo',
        technologies: [],
        repository: null,
        demo: null,
      },
    ],
  },
];
