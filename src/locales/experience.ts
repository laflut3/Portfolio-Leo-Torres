import type { Locale } from '@/i18n'

export const experience = {
  'fr-fr': {
    experience: {
      kicker: 'Expérience professionnelle',
      title: 'Expérience professionnelle',
      text: 'Développement back-end, administration système et réseaux.',
      showMore: 'Voir plus',
      showLess: 'Voir moins',
      entries: [
        {
          role: 'Dev Open',
          company: 'Crédit Agricole Technologies et Services',
          type: 'Contrat en alternance',
          team: 'Squad Identification & Authentification',
          period: 'Sept. 2024 — sept. 2025',
          location: 'Montpellier, Occitanie · Hybride',
          description:
            'Au sein de la squad Identification & Authentification, j’ai développé des services back-end avec Java et Spring Boot.',
          skillsLabel: 'Compétences utilisées',
          skills: ['Java', 'Spring Boot', 'Développement back-end'],
        },
        {
          role: 'Dev Open',
          company: 'Crédit Agricole Technologies et Services',
          type: 'Contrat en alternance',
          team: 'Squad Accès fiabilisé des partenaires',
          period: 'Oct. 2025 — aujourd’hui',
          location: 'Montpellier, Occitanie · Hybride',
          description:
            'Je développe des services back-end avec Java et Spring Boot dans la squad Accès fiabilisé des partenaires.',
          skillsLabel: 'Compétences utilisées',
          skills: ['Java', 'Spring Boot', 'Développement back-end'],
        },
        {
          role: 'Administrateur réseau et systèmes',
          company: 'Discomp Électronique',
          type: 'Stage',
          team: 'Infrastructure informatique',
          period: 'Avr. 2024 — juin 2024',
          location: 'Montarnaud, Occitanie · Sur site',
          description: `J’ai modernisé le système d’information de Discomp Électronique.

J’ai commencé par inventorier le parc informatique et classer les archives et les dossiers papier.

J’ai renouvelé une partie des équipements, puis configuré et sécurisé les postes du réseau et un ordinateur portable distant.

J’ai configuré l’authentification Azure Active Directory pour que les employés puissent retrouver leur session sur différents postes.

J’ai aussi configuré le Wi-Fi invité et les postes de la salle de réunion, puis documenté les changements.`,
          skillsLabel: 'Compétences utilisées',
          skills: ['Réseaux', 'Systèmes', 'Sécurité réseau'],
        },
      ],
    },
    metadata: {
      experience: [
        'Expérience professionnelle — Portfolio Léo Torres',
        'Expériences professionnelles de Léo Torres : développement Java et Spring Boot, administration réseau et systèmes.',
      ],
    },
  },
  'en-us': {
    experience: {
      kicker: 'Professional experience',
      title: 'Professional experience',
      text: 'Back-end development, systems administration and networking.',
      showMore: 'See more',
      showLess: 'See less',
      entries: [
        {
          role: 'Open Developer',
          company: 'Crédit Agricole Technologies et Services',
          type: 'Work-study contract',
          team: 'Identification & Authentication squad',
          period: 'Sept. 2024 — Sept. 2025',
          location: 'Montpellier, Occitanie · Hybrid',
          description:
            'I built Java and Spring Boot back-end services in the Identification & Authentication squad.',
          skillsLabel: 'Skills used',
          skills: ['Java', 'Spring Boot', 'Back-end development'],
        },
        {
          role: 'Open Developer',
          company: 'Crédit Agricole Technologies et Services',
          type: 'Work-study contract',
          team: 'Partner Access Reliability squad',
          period: 'Oct. 2025 — present',
          location: 'Montpellier, Occitanie · Hybrid',
          description:
            'I build Java and Spring Boot back-end services in the Partner Access Reliability squad.',
          skillsLabel: 'Skills used',
          skills: ['Java', 'Spring Boot', 'Back-end development'],
        },
        {
          role: 'Network and systems administrator',
          company: 'Discomp Électronique',
          type: 'Internship',
          team: 'IT infrastructure',
          period: 'Apr. 2024 — Jun. 2024',
          location: 'Montarnaud, Occitanie · On-site',
          description: `I modernized the IT environment at Discomp Électronique.

I started by reviewing the existing equipment and sorting the archives and paper records.

I replaced some office equipment, then configured and secured the network workstations and a remote laptop.

I configured Azure Active Directory sign-in so employees could use their accounts across different workstations.

I also configured guest Wi-Fi and the meeting-room computers, then documented the changes.`,
          skillsLabel: 'Skills used',
          skills: ['Networking', 'Systems', 'Network security'],
        },
      ],
    },
    metadata: {
      experience: [
        'Professional experience — Leo Torres Portfolio',
        'Leo Torres professional experience in Java and Spring Boot development, networking and systems administration.',
      ],
    },
  },
} satisfies Record<Locale, object>
