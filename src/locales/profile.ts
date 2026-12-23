import type { Locale } from '@/i18n'

export const profile = {
  'fr-fr': {
    hero: {
      coordinates: 'Léo Torres · Montpellier',
      title: ['Ingénieur en informatique', '/ DevOps.'],
      lead: 'J’étudie le développement informatique et l’exploitation opérationnelle à Polytech Montpellier.',
      body: 'J’aime faire le lien entre le code, l’infrastructure et les utilisateurs. Pour moi, la sécurité et la gestion de projet font partie des bases d’un projet solide.',
      contact: 'Me contacter',
      photoAlt: 'Portrait de Léo Torres',
    },
    interests: {
      label: 'Centres d’intérêt',
      title: 'Ce qui m’intéresse',
      entries: [
        {
          title: 'Astrophysique & espace',
          text: "J'aime observer l'espace et comprendre les phénomènes qui s'y déroulent.",
        },
        {
          title: 'Aéronautique',
          text: "La préparation du BIA au lycée m'a fait découvrir l'aviation et la culture du vol.",
        },
        {
          title: 'Le sport',
          text: "Je pratique la boxe, la randonnée, l'escalade et la musculation.",
        },
        {
          title: 'Le cinéma',
          text: 'Je regarde des films de genres et de réalisateurs différents.',
        },
        {
          title: 'Les jeux vidéo',
          text: "J'aime découvrir des jeux et les histoires qu'ils racontent.",
        },
      ],
    },
    skillsPreview: {
      kicker: 'Compétences',
      title: 'Du code aux systèmes en production.',
      text: 'Je conçois des services et des applications, puis je travaille sur leur déploiement et leur fonctionnement.',
      domains: [
        {
          title: 'Services et systèmes',
          items: ['Rust', 'HTTP', 'Docker'],
          project: 'pixie',
          proof: 'Pixie',
        },
        {
          title: 'Applications web',
          items: ['React', 'TypeScript', 'Vite', 'Rust'],
          project: 'let-note',
          proof: 'Let Note',
        },
        {
          title: 'Orchestration et API',
          items: ['Kubernetes', 'Rust', 'gRPC', 'Protobuf'],
          project: 'barenetes',
          proof: 'Barenetes',
        },
      ],
      actions: {
        skills: 'Mes compétences',
      },
    },
    education: {
      kicker: 'Parcours',
      title: 'Formation',
      inProgress: 'En cours',
      earned: 'Obtenu',
      entries: [
        [
          'Diplôme d’ingénieur',
          'En cours',
          'Polytech Montpellier',
          'Développement logiciel et exploitation opérationnelle (DO)',
          'Formation en développement logiciel et en exploitation opérationnelle.',
          'En cours',
        ],
        [
          'BUT Informatique',
          '2025',
          'IUT Montpellier',
          'Parcours DACS',
          'Formation en développement, réseau, sécurité et mise en production d’applications.',
          'Obtenu',
        ],
        [
          'Licence Sciences, technologies et santé',
          '2025',
          'IAE',
          'Parcours sciences et technologies, management des technologies et des sciences (e-learning)',
          'Cours suivis à distance en sciences, technologies et management.',
          'Obtenu',
        ],
        [
          'Baccalauréat STI2D',
          '2022',
          'Lycée Mermoz, Montpellier',
          'Mention bien',
          'Formation technique autour de la conception, des systèmes et du raisonnement industriel.',
          'Obtenu',
        ],
        [
          'BIA',
          '2021',
          'Lycée Jean Jaurès',
          'Brevet d’initiation aéronautique',
          'Découverte de l’aéronautique et de la culture du vol.',
          'Obtenu',
        ],
      ],
    },
    metadata: {
      profile: [
        'Portfolio Léo Torres — Profil',
        'Profil, compétences techniques, parcours et projets de Léo Torres, étudiant ingénieur orienté développement et DevOps.',
      ],
    },
  },
  'en-us': {
    hero: {
      coordinates: 'Léo Torres · Montpellier',
      title: ['Computer engineering student', '/ DevOps.'],
      lead: 'I study software development and operations at Polytech Montpellier.',
      body: 'I like connecting code, infrastructure and users. To me, security and project management are part of what makes a project solid.',
      contact: 'Contact me',
      photoAlt: 'Portrait of Leo Torres',
    },
    interests: {
      label: 'Interests',
      title: 'Outside of work',
      entries: [
        {
          title: 'Astrophysics & space',
          text: 'I enjoy observing space and learning about the phenomena within it.',
        },
        {
          title: 'Aeronautics',
          text: 'Preparing for the BIA at school introduced me to aviation and flight culture.',
        },
        {
          title: 'Sport',
          text: 'I practise boxing, hiking, climbing and strength training.',
        },
        {
          title: 'Cinema',
          text: 'I enjoy watching films across different genres and directors.',
        },
        {
          title: 'Video games',
          text: 'I enjoy finding new games and the stories they tell.',
        },
      ],
    },
    skillsPreview: {
      kicker: 'Skills',
      title: 'From code to running systems.',
      text: 'I build services and applications, then work on how they are deployed and run.',
      domains: [
        {
          title: 'Services and systems',
          items: ['Rust', 'HTTP', 'Docker'],
          project: 'pixie',
          proof: 'Pixie',
        },
        {
          title: 'Web applications',
          items: ['React', 'TypeScript', 'Vite', 'Rust'],
          project: 'let-note',
          proof: 'Let Note',
        },
        {
          title: 'Orchestration and APIs',
          items: ['Kubernetes', 'Rust', 'gRPC', 'Protobuf'],
          project: 'barenetes',
          proof: 'Barenetes',
        },
      ],
      actions: {
        skills: 'My skills',
      },
    },
    education: {
      kicker: 'Education',
      title: 'Education',
      inProgress: 'In progress',
      earned: 'Earned',
      entries: [
        [
          'Engineering degree',
          'In progress',
          'Polytech Montpellier',
          'Software development and operational exploitation (DO)',
          'Coursework in software development and operational systems.',
          'In progress',
        ],
        [
          'BUT in Computer Science',
          '2025',
          'IUT Montpellier',
          'DACS specialization',
          'Coursework in development, networking, security and application delivery.',
          'Earned',
        ],
        [
          'Bachelor in Science, Technology and Health',
          '2025',
          'IAE',
          'Science and technology track, technology and science management path (e-learning)',
          'Additional coursework in science, technology and technology management.',
          'Earned',
        ],
        [
          'STI2D Baccalaureate',
          '2022',
          'Lycee Mermoz, Montpellier',
          'With honors',
          'Technical studies covering design and information systems.',
          'Earned',
        ],
        [
          'BIA',
          '2021',
          'Lycee Jean Jaures',
          'Aeronautics initiation certificate',
          'An introduction to aeronautics and flight culture.',
          'Earned',
        ],
      ],
    },
    metadata: {
      profile: [
        'Leo Torres Portfolio — Profile',
        'Leo Torres’s education, projects and technical skills in software development and DevOps.',
      ],
    },
  },
} satisfies Record<Locale, object>
