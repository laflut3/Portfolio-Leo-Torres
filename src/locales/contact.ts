import type { Locale } from '@/i18n'

export const contact = {
  'fr-fr': {
    contact: {
      kicker: 'Contact',
      title: 'Me contacter',
      intro:
        'Pour parler d’un projet, d’un poste ou d’une question technique, écris-moi par e-mail ou retrouve-moi sur GitHub et LinkedIn.',
      note: 'L’e-mail est le moyen le plus simple de me joindre. Je répondrai dès que possible.',
      github: 'GitHub',
      githubHandle: 'github.com/laflut3',
      linkedin: 'LinkedIn',
      linkedinHandle: 'linkedin.com/in/leo-torres-804687264',
      emailLabel: 'E-mail',
      email: 'leo0609leo@gmail.com',
      phoneLabel: 'Téléphone',
      phone: '+33 7 83 08 49 92',
      copy: 'Copier',
      copied: 'Copié',
    },
    metadata: {
      contact: [
        'Contact — Portfolio Léo Torres',
        'Contacter Léo Torres pour un projet logiciel, DevOps ou infrastructure.',
      ],
    },
  },
  'en-us': {
    contact: {
      kicker: 'Contact',
      title: 'Get in touch',
      intro:
        'For project, role or technical enquiries, email me or find me on GitHub and LinkedIn.',
      note: 'Email is the easiest way to reach me. I will reply as soon as I can.',
      github: 'GitHub',
      githubHandle: 'github.com/laflut3',
      linkedin: 'LinkedIn',
      linkedinHandle: 'linkedin.com/in/leo-torres-804687264',
      emailLabel: 'Email',
      email: 'leo0609leo@gmail.com',
      phoneLabel: 'Phone',
      phone: '+33 7 83 08 49 92',
      copy: 'Copy',
      copied: 'Copied',
    },
    metadata: {
      contact: [
        'Contact — Leo Torres Portfolio',
        'Contact Leo Torres for a software, DevOps or infrastructure project.',
      ],
    },
  },
} satisfies Record<Locale, object>
