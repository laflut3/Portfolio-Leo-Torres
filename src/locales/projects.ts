import type { Locale } from '@/i18n'

export const projects = {
  'fr-fr': {
    projects: {
      kicker: 'Projets',
      title: 'Mes projets',
      intro:
        'Applications web, outils système et travaux réalisés pendant mes études.',
      viewDetails: 'Voir le projet',
      viewGithub: 'Voir le dépôt',
      viewWebsite: 'Voir le site',
      labels: {
        technologies: 'Technologies',
        overview: 'À propos',
        diagram: 'Architecture et flux',
        diagramCaption: 'Relations entre composants',
        links: 'Liens',
        back: 'Tous les projets',
        previous: 'Projet précédent',
        next: 'Projet suivant',
        projectNavigation: 'Navigation entre projets',
        unknown: 'Projet introuvable',
        noTechnologies: 'Technologies non précisées',
      },
      filters: {
        label: 'Filtrer les projets',
        all: 'Tous',
        school: 'Scolaire',
        personal: 'Personnel',
        openSource: 'Open source',
        empty: 'Aucun projet dans cette catégorie.',
      },
      entries: [
        {
          title: 'Pixie',
          slug: 'pixie',
          themes: ['openSource'],
          categories: ['Logiciel système', 'Backend', 'Infrastructure web'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/laflut3/Pixie',
          text: 'Serveur statique Rust qui choisit le site à servir selon l’en-tête HTTP Host.',
          details:
            'La requête arrive en HTTP ou HTTPS. Pixie sélectionne la configuration à partir de Host, résout le chemin de façon sûre, puis renvoie le fichier avec son type MIME et le statut HTTP. Le dépôt fournit aussi des formats de paquet et un chart Helm.',
          diagram: {
            summary:
              'Pixie choisit un site par nom d’hôte, vérifie le chemin demandé et renvoie le fichier correspondant.',
            groups: [
              {
                id: 'request',
                title: 'Requête',
                nodes: [
                  {
                    id: 'client',
                    title: 'Client HTTP(S)',
                    detail: 'Host + chemin',
                  },
                ],
              },
              {
                id: 'routing',
                title: 'Routage Pixie',
                nodes: [
                  {
                    id: 'site',
                    title: 'Site sélectionné',
                    detail: 'Configuration par Host',
                  },
                  {
                    id: 'path',
                    title: 'Chemin résolu',
                    detail: 'Accès vérifié',
                  },
                ],
              },
              {
                id: 'response',
                title: 'Réponse',
                nodes: [
                  {
                    id: 'file',
                    title: 'Fichier statique',
                    detail: 'Type MIME + statut HTTP',
                  },
                ],
              },
            ],
            edges: [
              { from: 'client', to: 'site', label: 'Host' },
              { from: 'site', to: 'path', label: 'règles du site' },
              { from: 'path', to: 'file', label: 'lecture' },
            ],
          },
          stack: ['Rust', 'HTTP', 'Docker'],
        },
        {
          title: 'Let Note',
          slug: 'let-note',
          themes: ['personal', 'openSource'],
          categories: ['Application web', 'Éducation', 'Logiciel'],
          languages: ['TypeScript', 'Rust'],
          githubUrl: 'https://github.com/laflut3/let-note',
          text: 'Application universitaire avec interface React, API Rust et PostgreSQL.',
          details:
            'Les espaces étudiant et administration passent par l’API Axum. Elle gère les routes de l’application et lit ou enregistre les données dans PostgreSQL. Les migrations sont exécutées au démarrage; des fichiers Compose et des charts Kubernetes décrivent les déploiements.',
          diagram: {
            summary:
              'L’interface React appelle l’API Axum, qui applique les règles de l’application et échange avec PostgreSQL.',
            groups: [
              {
                id: 'users',
                title: 'Utilisateurs',
                nodes: [
                  {
                    id: 'student',
                    title: 'Étudiant',
                    detail: 'Cours et suivi',
                  },
                  {
                    id: 'admin',
                    title: 'Administration',
                    detail: 'Gestion des contenus',
                  },
                ],
              },
              {
                id: 'application',
                title: 'Application',
                nodes: [
                  {
                    id: 'frontend',
                    title: 'React + Vite',
                    detail: 'Interface web',
                  },
                  {
                    id: 'api',
                    title: 'API Axum',
                    detail: 'Routes métier + auth',
                  },
                ],
              },
              {
                id: 'data',
                title: 'Données',
                nodes: [
                  {
                    id: 'migrations',
                    title: 'Migrations SQL',
                    detail: 'Appliquées au démarrage',
                  },
                  {
                    id: 'database',
                    title: 'PostgreSQL',
                    detail: 'Données de l’application',
                  },
                ],
              },
            ],
            edges: [
              { from: 'student', to: 'frontend', label: 'utilise' },
              { from: 'admin', to: 'frontend', label: 'administre' },
              { from: 'frontend', to: 'api', label: 'requêtes /api' },
              { from: 'api', to: 'database', label: 'requêtes SQL' },
              { from: 'migrations', to: 'database', label: 'structure' },
            ],
          },
          stack: ['React', 'Vite', 'Rust', 'Kubernetes'],
        },
        {
          title: 'DO Royal',
          slug: 'do-royal',
          themes: ['school'],
          categories: ['Jeu vidéo', 'Multijoueur', 'Application web'],
          languages: ['Java', 'JavaScript'],
          githubUrl: 'https://github.com/laflut3/DO_royal',
          text: 'Jeu de battle royale multijoueur en Java et JavaScript, réalisé dans un cadre scolaire.',
          details:
            'Le client Phaser envoie les actions au serveur Java par WebSocket sur `/game`. Les services du serveur gèrent les joueurs et les parties, puis diffusent les mises à jour aux clients, y compris au mode spectateur.',
          diagram: {
            summary:
              'Les clients Phaser échangent les actions et l’état de partie avec le serveur Java par WebSocket.',
            groups: [
              {
                id: 'clients',
                title: 'Clients de jeu',
                nodes: [
                  {
                    id: 'players',
                    title: 'Joueurs',
                    detail: 'Déplacements et actions',
                  },
                  {
                    id: 'spectators',
                    title: 'Spectateurs',
                    detail: 'Lecture de la partie',
                  },
                ],
              },
              {
                id: 'transport',
                title: 'Connexion',
                nodes: [
                  {
                    id: 'phaser',
                    title: 'Client Phaser',
                    detail: 'WebSocket `/game`',
                  },
                ],
              },
              {
                id: 'server',
                title: 'Serveur Java',
                nodes: [
                  {
                    id: 'game',
                    title: 'GameService',
                    detail: 'Sessions et état de jeu',
                  },
                  {
                    id: 'broadcast',
                    title: 'BroadcastService',
                    detail: 'Mises à jour clients',
                  },
                ],
              },
            ],
            edges: [
              { from: 'players', to: 'phaser', label: 'actions' },
              { from: 'spectators', to: 'phaser', label: 'connexion' },
              { from: 'phaser', to: 'game', label: 'WebSocket' },
              { from: 'game', to: 'broadcast', label: 'état de partie' },
            ],
          },
          stack: ['Java', 'JavaScript'],
        },
        {
          title: 'Rust-based project',
          slug: 'rust-service-template',
          themes: ['openSource'],
          categories: ['Outillage développeur', 'Backend', 'DevOps'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/laflut3/Rust-based-project',
          text: 'Gabarit Rust qui automatise les contrôles, le build Docker et les releases.',
          details:
            'Le code applicatif du dépôt affiche encore un message Hello World. Les workflows GitHub Actions exécutent les tests, les contrôles qualité et Trivy, puis peuvent construire une image Docker et préparer une release.',
          diagram: {
            summary:
              'Le gabarit lance les contrôles en CI avant la construction de l’image et la création d’une release.',
            groups: [
              {
                id: 'source',
                title: 'Dépôt Rust',
                nodes: [
                  {
                    id: 'code',
                    title: 'Code du service',
                    detail: 'Point de départ Hello World',
                  },
                ],
              },
              {
                id: 'checks',
                title: 'GitHub Actions',
                nodes: [
                  { id: 'tests', title: 'Tests', detail: 'Cargo test' },
                  {
                    id: 'quality',
                    title: 'Qualité',
                    detail: 'Vérifications du dépôt',
                  },
                  {
                    id: 'security',
                    title: 'Sécurité',
                    detail: 'Scan Trivy',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Livraison',
                nodes: [
                  {
                    id: 'image',
                    title: 'Image Docker',
                    detail: 'Build du conteneur',
                  },
                  {
                    id: 'tag',
                    title: 'Release',
                    detail: 'Version publiée',
                  },
                ],
              },
            ],
            edges: [
              { from: 'code', to: 'tests', label: 'vérifie' },
              { from: 'code', to: 'quality', label: 'analyse' },
              { from: 'code', to: 'security', label: 'inspecte' },
              { from: 'tests', to: 'image', label: 'tests passés' },
              { from: 'quality', to: 'image', label: 'contrôles passés' },
              { from: 'security', to: 'image', label: 'scan terminé' },
              { from: 'image', to: 'tag', label: 'versionne' },
            ],
          },
          stack: ['Rust', 'GitHub Actions', 'CI/CD', 'Docker'],
        },
        {
          title: 'Portfolio Léo Torres',
          slug: 'portfolio-leo-torres',
          themes: ['personal'],
          categories: ['Site web', 'Portfolio', 'Expérience interactive'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/laflut3/Portfolio-Leo-Torres',
          text: 'Portfolio React en français et en anglais, avec des pages de profil, projets et compétences.',
          details:
            'TanStack Router sélectionne les routes françaises ou anglaises. Les textes viennent des catalogues de langue; les pages partagent le même layout React et mettent à jour leurs métadonnées selon la route.',
          diagram: {
            summary:
              'La route choisit la langue et la page, puis le layout React affiche le contenu et les métadonnées correspondantes.',
            groups: [
              {
                id: 'visitor',
                title: 'Visiteur',
                nodes: [
                  {
                    id: 'browser',
                    title: 'Navigateur',
                    detail: 'URL du portfolio',
                  },
                ],
              },
              {
                id: 'routing',
                title: 'Routage',
                nodes: [
                  {
                    id: 'locale',
                    title: 'Route FR / EN',
                    detail: 'TanStack Router',
                  },
                  {
                    id: 'copy',
                    title: 'Textes localisés',
                    detail: 'Catalogues de langue',
                  },
                ],
              },
              {
                id: 'page',
                title: 'Page React',
                nodes: [
                  {
                    id: 'content',
                    title: 'Contenu',
                    detail: 'Profil, projets, compétences',
                  },
                  {
                    id: 'metadata',
                    title: 'Métadonnées',
                    detail: 'Titre et référencement',
                  },
                ],
              },
            ],
            edges: [
              { from: 'browser', to: 'locale', label: 'URL' },
              { from: 'locale', to: 'copy', label: 'choisit la langue' },
              { from: 'copy', to: 'content', label: 'alimente' },
              { from: 'locale', to: 'metadata', label: 'définit' },
            ],
          },
          stack: ['React', 'TypeScript', 'Vite', 'i18n'],
        },
        {
          title: 'docs-LeMontage',
          slug: 'docs-lemontage',
          themes: ['personal'],
          categories: ['Site web', 'Documentation technique', 'DevOps'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/FleoThing/docs-LeMontage',
          websiteUrl: 'https://docs-lemontage.fleothing.com/',
          text: 'Site public qui présente les projets et la documentation de l’écosystème LeMontage.',
          details:
            'Le contenu est rendu par une application React avec TanStack Router. Le build produit une image Nginx configurée pour fonctionner sans compte root; Helm décrit ensuite son déploiement sur Kubernetes.',
          diagram: {
            summary:
              'Le site React est construit dans une image Nginx puis livré sur Kubernetes par Helm.',
            groups: [
              {
                id: 'source',
                title: 'Site',
                nodes: [
                  {
                    id: 'docs',
                    title: 'Application React',
                    detail: 'Documentation localisée',
                  },
                ],
              },
              {
                id: 'image',
                title: 'Conteneur',
                nodes: [
                  {
                    id: 'nginx',
                    title: 'Image Nginx',
                    detail: 'Utilisateur non-root',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Déploiement',
                nodes: [
                  { id: 'helm', title: 'Chart Helm', detail: 'Configuration' },
                  {
                    id: 'kubernetes',
                    title: 'Kubernetes',
                    detail: 'Site servi au public',
                  },
                ],
              },
            ],
            edges: [
              { from: 'docs', to: 'nginx', label: 'build' },
              { from: 'nginx', to: 'helm', label: 'image' },
              { from: 'helm', to: 'kubernetes', label: 'déploie' },
            ],
          },
          stack: [
            'React',
            'TanStack Router',
            'Tailwind CSS',
            'shadcn',
            'Helm',
            'Kubernetes',
          ],
        },
        {
          title: 'Hub LeMontage',
          slug: 'hub-lemontage',
          themes: ['personal'],
          categories: ['Application web', 'Collaboration', 'DevOps'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/FleoThing/Hub-LeMontage',
          text: 'Plateforme web collaborative avec interface React, API Fastify et base PostgreSQL.',
          details:
            'Le frontend React passe par l’API Fastify, qui valide les entrées avec Zod et accède à PostgreSQL via Kysely. Docker Compose sert au lancement local; Helm et Argo CD sont utilisés pour la livraison sur Kubernetes.',
          diagram: {
            summary:
              'Les requêtes du frontend passent par Fastify et Kysely avant d’atteindre PostgreSQL.',
            groups: [
              {
                id: 'client',
                title: 'Interface',
                nodes: [
                  {
                    id: 'user',
                    title: 'Utilisateur',
                    detail: 'Outils collaboratifs',
                  },
                  {
                    id: 'frontend',
                    title: 'Frontend React',
                    detail: 'Interface web',
                  },
                ],
              },
              {
                id: 'service',
                title: 'API',
                nodes: [
                  {
                    id: 'api',
                    title: 'Fastify',
                    detail: 'Entrées validées avec Zod',
                  },
                  {
                    id: 'query',
                    title: 'Kysely',
                    detail: 'Requêtes SQL typées',
                  },
                ],
              },
              {
                id: 'data',
                title: 'Données',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Données partagées',
                  },
                ],
              },
            ],
            edges: [
              { from: 'user', to: 'frontend', label: 'utilise' },
              { from: 'frontend', to: 'api', label: 'requêtes API' },
              { from: 'api', to: 'query', label: 'données validées' },
              { from: 'query', to: 'postgres', label: 'SQL' },
            ],
          },
          stack: [
            'React',
            'Fastify',
            'PostgreSQL',
            'Zod',
            'Kysely',
            'Docker Compose',
            'Helm',
            'Argo CD',
          ],
        },
        {
          title: 'LeMontage',
          slug: 'lemontage',
          themes: ['openSource'],
          categories: ['Logiciel', 'Automatisation', 'Création vidéo'],
          languages: ['Python'],
          githubUrl: 'https://github.com/FleoThing/LeMontage',
          text: 'Moteur local-first qui transforme un pipeline YAML en tâches vidéo exécutables.',
          details:
            'Le moteur vérifie le YAML, construit un DAG et exécute ses étapes dans l’ordre requis. Les providers combinent des blocs, notamment pour la transcription avec Whisper et le traitement vidéo avec FFmpeg; le cache et l’état des étapes facilitent les relances.',
          diagram: {
            summary:
              'Le YAML est validé puis converti en DAG; l’exécuteur lance les blocs et écrit les artefacts vidéo.',
            groups: [
              {
                id: 'input',
                title: 'Entrées',
                nodes: [
                  {
                    id: 'yaml',
                    title: 'Pipeline YAML',
                    detail: 'Étapes et paramètres',
                  },
                  {
                    id: 'video',
                    title: 'Vidéo source',
                    detail: 'Fichier local',
                  },
                ],
              },
              {
                id: 'engine',
                title: 'Moteur',
                nodes: [
                  {
                    id: 'validate',
                    title: 'Validation',
                    detail: 'Configuration vérifiée',
                  },
                  {
                    id: 'dag',
                    title: 'DAG',
                    detail: 'Ordre des dépendances',
                  },
                  {
                    id: 'executor',
                    title: 'Exécuteur',
                    detail: 'Providers et blocs',
                  },
                ],
              },
              {
                id: 'work',
                title: 'Traitements',
                nodes: [
                  {
                    id: 'transcription',
                    title: 'Whisper',
                    detail: 'Transcription audio',
                  },
                  {
                    id: 'ffmpeg',
                    title: 'FFmpeg',
                    detail: 'Découpe et encodage',
                  },
                  {
                    id: 'cache',
                    title: 'État et cache',
                    detail: 'Relance des étapes',
                  },
                ],
              },
              {
                id: 'output',
                title: 'Résultat',
                nodes: [
                  {
                    id: 'artifacts',
                    title: 'Artefacts vidéo',
                    detail: 'Fichiers exportés',
                  },
                ],
              },
            ],
            edges: [
              { from: 'yaml', to: 'validate', label: 'charge' },
              { from: 'validate', to: 'dag', label: 'valide' },
              { from: 'dag', to: 'executor', label: 'ordonne' },
              { from: 'video', to: 'executor', label: 'source' },
              { from: 'executor', to: 'transcription', label: 'bloc audio' },
              { from: 'executor', to: 'ffmpeg', label: 'bloc vidéo' },
              { from: 'executor', to: 'cache', label: 'mémorise' },
              { from: 'ffmpeg', to: 'artifacts', label: 'exporte' },
            ],
          },
          stack: ['Python', 'YAML', 'FFmpeg', 'Whisper', 'Docker'],
        },
        {
          title: 'La Confrérie du Manchot',
          slug: 'la-confrerie-du-manchot',
          themes: ['school'],
          categories: ['Jeu web 3D', 'Éducation', 'Événementiel'],
          languages: ['JavaScript'],
          githubUrl: 'https://github.com/laflut3/NDI',
          websiteUrl: 'https://ndi-seven.vercel.app',
          text: 'Jeu 3D éducatif créé pour la Nuit de l’Info 2025 autour de l’indépendance numérique.',
          details:
            'Le joueur se déplace dans un campus 3D et repère les points d’intérêt avec la mini-carte et la boussole. En approchant d’un point, il ouvre un quiz ou un contenu; les réponses et découvertes font avancer les quêtes et la progression est sauvegardée dans le navigateur.',
          diagram: {
            summary:
              'L’exploration mène aux points d’intérêt; les réponses alimentent les quêtes et la progression locale.',
            groups: [
              {
                id: 'player',
                title: 'Joueur',
                nodes: [
                  {
                    id: 'explore',
                    title: 'Explorer le campus',
                    detail: 'Déplacement dans la scène 3D',
                  },
                ],
              },
              {
                id: 'world',
                title: 'Monde de jeu',
                nodes: [
                  {
                    id: 'poi',
                    title: 'Point d’intérêt',
                    detail: 'Interaction à proximité',
                  },
                  {
                    id: 'content',
                    title: 'Quiz ou contenu',
                    detail: 'Question ou ressource',
                  },
                ],
              },
              {
                id: 'progression',
                title: 'Progression',
                nodes: [
                  {
                    id: 'quests',
                    title: 'Quêtes et XP',
                    detail: 'Réponses et découvertes',
                  },
                  {
                    id: 'badges',
                    title: 'Niveau et badges',
                    detail: 'Objectifs accomplis',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Sauvegarde',
                nodes: [
                  {
                    id: 'local',
                    title: 'Navigateur',
                    detail: 'localStorage',
                  },
                ],
              },
            ],
            edges: [
              { from: 'explore', to: 'poi', label: 'approche' },
              { from: 'poi', to: 'content', label: 'ouvre' },
              { from: 'content', to: 'quests', label: 'alimente' },
              { from: 'quests', to: 'badges', label: 'fait progresser' },
              { from: 'badges', to: 'local', label: 'sauvegarde' },
            ],
          },
          stack: ['React', 'React Three Fiber', 'Three.js', 'PeerJS', 'Vite'],
        },
        {
          title: 'Barenetes',
          slug: 'barenetes',
          themes: ['school', 'openSource'],
          categories: ['Logiciel système', 'Orchestration', 'Infrastructure'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/do-2k25-28/Barenetes',
          text: 'Prototype pédagogique du plan de contrôle Kubernetes, développé en Rust.',
          details:
            'La CLI barectl appelle une API gRPC décrite avec Protobuf. L’API transmet les charges à l’ordonnanceur, qui les assigne aux agents; l’agent communique ensuite avec containerd. Le dépôt est en développement précoce et ne présente pas le CNI comme une fonction opérationnelle.',
          diagram: {
            summary:
              'barectl envoie une demande à l’API; l’ordonnanceur choisit un agent, qui transmet le travail à containerd.',
            groups: [
              {
                id: 'command',
                title: 'Commande',
                nodes: [
                  {
                    id: 'cli',
                    title: 'barectl',
                    detail: 'Client Protobuf / gRPC',
                  },
                ],
              },
              {
                id: 'control',
                title: 'Plan de contrôle',
                nodes: [
                  {
                    id: 'api',
                    title: 'API',
                    detail: 'gRPC + mTLS',
                  },
                  {
                    id: 'store',
                    title: 'Persistance',
                    detail: 'etcd ou mémoire dev',
                  },
                  {
                    id: 'scheduler',
                    title: 'Ordonnanceur',
                    detail: 'Choix de l’agent',
                  },
                ],
              },
              {
                id: 'node',
                title: 'Nœud',
                nodes: [
                  {
                    id: 'agent',
                    title: 'Agent',
                    detail: 'Reçoit les tâches',
                  },
                  {
                    id: 'containerd',
                    title: 'containerd',
                    detail: 'Gestion des conteneurs',
                  },
                ],
              },
            ],
            edges: [
              { from: 'cli', to: 'api', label: 'requête gRPC' },
              { from: 'api', to: 'store', label: 'état' },
              { from: 'api', to: 'scheduler', label: 'charge' },
              { from: 'scheduler', to: 'agent', label: 'assigne' },
              { from: 'agent', to: 'containerd', label: 'appelle' },
            ],
          },
          stack: ['Rust', 'Kubernetes', 'gRPC', 'Protobuf'],
        },
        {
          title: 'Forum Angular',
          slug: 'forum-angular',
          themes: ['school'],
          categories: ['Application web', 'Réseau social', 'Apprentissage'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/laflut3/forum_angular',
          text: 'Forum Angular organisé autour de cours, de matières et de publications.',
          details:
            'L’interface Angular présente les cours, puis leurs matières et les publications associées. PocketBase stocke ces collections et les relie aux comptes utilisateurs.',
          diagram: {
            summary:
              'L’interface Angular parcourt les relations entre cours, matières et publications stockées dans PocketBase.',
            groups: [
              {
                id: 'user',
                title: 'Utilisateur',
                nodes: [
                  {
                    id: 'browser',
                    title: 'Navigateur',
                    detail: 'Interface Angular',
                  },
                ],
              },
              {
                id: 'content',
                title: 'Contenus',
                nodes: [
                  {
                    id: 'course',
                    title: 'Cours',
                    detail: 'Rattaché à un compte',
                  },
                  {
                    id: 'subject',
                    title: 'Matière',
                    detail: 'Liée à un cours',
                  },
                  {
                    id: 'post',
                    title: 'Publication',
                    detail: 'Liée à une matière',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Stockage',
                nodes: [
                  {
                    id: 'pocketbase',
                    title: 'PocketBase',
                    detail: 'Collections et utilisateurs',
                  },
                ],
              },
            ],
            edges: [
              { from: 'browser', to: 'course', label: 'parcourt' },
              { from: 'course', to: 'subject', label: 'contient' },
              { from: 'subject', to: 'post', label: 'regroupe' },
              { from: 'post', to: 'pocketbase', label: 'stocké dans' },
            ],
          },
          stack: ['Angular', 'TypeScript', 'RxJS'],
        },
        {
          title: 'Omni',
          slug: 'omni',
          themes: ['school'],
          categories: [
            'Application web',
            'Outils collaboratifs',
            'Projet de groupe',
          ],
          languages: [],
          githubUrl:
            'https://gitlab.polytech.umontpellier.fr/projet-groupe/omni',
          text: 'Suite web collaborative réalisée dans le cadre d’un projet de groupe.',
          details:
            'Ce projet scolaire visait à réunir plusieurs usages de productivité et de collaboration dans une suite web. Les informations disponibles décrivent le périmètre fonctionnel, sans préciser les services techniques derrière chaque outil.',
          diagram: {
            summary:
              'La suite rassemble des outils de travail dans une même expérience collaborative.',
            groups: [
              {
                id: 'users',
                title: 'Usagers',
                nodes: [
                  {
                    id: 'member',
                    title: 'Membres du groupe',
                    detail: 'Usages de productivité',
                  },
                ],
              },
              {
                id: 'omni',
                title: 'Omni',
                nodes: [
                  {
                    id: 'suite',
                    title: 'Suite web',
                    detail: 'Outils réunis',
                  },
                ],
              },
              {
                id: 'outcome',
                title: 'Travail partagé',
                nodes: [
                  {
                    id: 'collaboration',
                    title: 'Collaboration',
                    detail: 'Outils de productivité',
                  },
                ],
              },
            ],
            edges: [
              { from: 'member', to: 'suite', label: 'utilise' },
              { from: 'suite', to: 'collaboration', label: 'facilite' },
            ],
          },
          stack: [],
        },
        {
          title: 'Projet DO-cument',
          slug: 'do-cument',
          themes: ['school'],
          categories: [
            'Application web',
            'Gestion de fichiers',
            'Projet de groupe',
          ],
          languages: [],
          githubUrl:
            'https://gitlab.polytech.umontpellier.fr/projet-groupe/projet-DO-cument',
          text: 'Projet de groupe autour du stockage et du partage de fichiers.',
          details:
            'Le projet de groupe porte sur l’envoi de fichiers, leur organisation et leur partage avec d’autres utilisateurs.',
          diagram: {
            summary:
              'Un fichier est ajouté au projet, organisé puis mis à disposition d’autres utilisateurs.',
            groups: [
              {
                id: 'input',
                title: 'Fichier',
                nodes: [
                  {
                    id: 'upload',
                    title: 'Fichier choisi',
                    detail: 'Document à envoyer',
                  },
                ],
              },
              {
                id: 'project',
                title: 'DO-cument',
                nodes: [
                  {
                    id: 'store',
                    title: 'Stocker',
                    detail: 'Ajouter au projet',
                  },
                  {
                    id: 'organize',
                    title: 'Organiser',
                    detail: 'Retrouver le document',
                  },
                ],
              },
              {
                id: 'sharing',
                title: 'Partage',
                nodes: [
                  {
                    id: 'recipient',
                    title: 'Accès partagé',
                    detail: 'Document disponible',
                  },
                ],
              },
            ],
            edges: [
              { from: 'upload', to: 'store', label: 'envoie' },
              { from: 'store', to: 'organize', label: 'classe' },
              { from: 'organize', to: 'recipient', label: 'partage' },
            ],
          },
          stack: [],
        },
        {
          title: 'Heart disease analysis',
          slug: 'heart-disease-analysis',
          themes: ['school'],
          categories: ['Science des données', 'Santé', 'Analyse statistique'],
          languages: ['R'],
          githubUrl: 'https://github.com/DimMarr/heart-disease-analysis',
          text: 'Projet d’analyse statistique de données sur les maladies cardiaques avec R.',
          details:
            'Le travail porte sur l’exploration d’un jeu de données de santé avec R, puis sur l’interprétation des résultats statistiques.',
          diagram: {
            summary:
              'Les données de santé sont explorées avec R pour produire une synthèse statistique.',
            groups: [
              {
                id: 'input',
                title: 'Entrée',
                nodes: [
                  {
                    id: 'data',
                    title: 'Données de santé',
                    detail: 'Jeu de données',
                  },
                ],
              },
              {
                id: 'analysis',
                title: 'Analyse',
                nodes: [
                  {
                    id: 'r',
                    title: 'R',
                    detail: 'Exploration et calculs',
                  },
                ],
              },
              {
                id: 'output',
                title: 'Sorties',
                nodes: [
                  {
                    id: 'results',
                    title: 'Résultats',
                    detail: 'Synthèse statistique',
                  },
                ],
              },
            ],
            edges: [
              { from: 'data', to: 'r', label: 'analyse' },
              { from: 'r', to: 'results', label: 'produit' },
            ],
          },
          stack: ['R'],
        },
      ],
    },
    metadata: {
      projects: [
        'Projets — Portfolio Léo Torres',
        'Projets de Léo Torres avec descriptions, technologies et schémas de fonctionnement.',
      ],
    },
  },
  'en-us': {
    projects: {
      kicker: 'Projects',
      title: 'My projects',
      intro: 'Web applications, systems tools and projects from my studies.',
      viewDetails: 'View project',
      viewGithub: 'View repository',
      viewWebsite: 'Visit website',
      labels: {
        technologies: 'Technologies',
        overview: 'About',
        diagram: 'Architecture and flow',
        diagramCaption: 'Component relationships',
        links: 'Links',
        back: 'All projects',
        previous: 'Previous project',
        next: 'Next project',
        projectNavigation: 'Project navigation',
        unknown: 'Project not found',
        noTechnologies: 'Technologies not specified',
      },
      filters: {
        label: 'Filter projects',
        all: 'All',
        school: 'Academic',
        personal: 'Personal',
        openSource: 'Open source',
        empty: 'No projects in this category yet.',
      },
      entries: [
        {
          title: 'Pixie',
          slug: 'pixie',
          themes: ['openSource'],
          categories: ['Systems software', 'Backend', 'Web infrastructure'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/laflut3/Pixie',
          text: 'A Rust static server that selects a site from the HTTP Host header.',
          details:
            'Requests arrive over HTTP or HTTPS. Pixie selects a site configuration from Host, resolves the requested path safely, then returns the file with its MIME type and HTTP status. The repository also provides package formats and a Helm chart.',
          diagram: {
            summary:
              'Pixie selects a site by hostname, checks the requested path and returns the matching file.',
            groups: [
              {
                id: 'request',
                title: 'Request',
                nodes: [
                  {
                    id: 'client',
                    title: 'HTTP(S) client',
                    detail: 'Host + path',
                  },
                ],
              },
              {
                id: 'routing',
                title: 'Pixie routing',
                nodes: [
                  {
                    id: 'site',
                    title: 'Selected site',
                    detail: 'Host-based config',
                  },
                  {
                    id: 'path',
                    title: 'Resolved path',
                    detail: 'Access checked',
                  },
                ],
              },
              {
                id: 'response',
                title: 'Response',
                nodes: [
                  {
                    id: 'file',
                    title: 'Static file',
                    detail: 'MIME type + HTTP status',
                  },
                ],
              },
            ],
            edges: [
              { from: 'client', to: 'site', label: 'Host' },
              { from: 'site', to: 'path', label: 'site rules' },
              { from: 'path', to: 'file', label: 'read' },
            ],
          },
          stack: ['Rust', 'HTTP', 'Docker'],
        },
        {
          title: 'Let Note',
          slug: 'let-note',
          themes: ['personal', 'openSource'],
          categories: ['Web application', 'Education', 'Software'],
          languages: ['TypeScript', 'Rust'],
          githubUrl: 'https://github.com/laflut3/let-note',
          text: 'A university application with a React interface, Rust API and PostgreSQL database.',
          details:
            'Student and administration areas use the Axum API. It handles application routes and reads or writes data in PostgreSQL. Database migrations run at startup; Compose files and Kubernetes charts describe the available deployments.',
          diagram: {
            summary:
              'The React interface calls the Axum API, which applies application rules and exchanges data with PostgreSQL.',
            groups: [
              {
                id: 'users',
                title: 'Users',
                nodes: [
                  {
                    id: 'student',
                    title: 'Student',
                    detail: 'Courses and tracking',
                  },
                  {
                    id: 'admin',
                    title: 'Administration',
                    detail: 'Content management',
                  },
                ],
              },
              {
                id: 'application',
                title: 'Application',
                nodes: [
                  {
                    id: 'frontend',
                    title: 'React + Vite',
                    detail: 'Web interface',
                  },
                  {
                    id: 'api',
                    title: 'Axum API',
                    detail: 'App routes + auth',
                  },
                ],
              },
              {
                id: 'data',
                title: 'Data',
                nodes: [
                  {
                    id: 'migrations',
                    title: 'SQL migrations',
                    detail: 'Applied at startup',
                  },
                  {
                    id: 'database',
                    title: 'PostgreSQL',
                    detail: 'Application data',
                  },
                ],
              },
            ],
            edges: [
              { from: 'student', to: 'frontend', label: 'uses' },
              { from: 'admin', to: 'frontend', label: 'manages' },
              { from: 'frontend', to: 'api', label: '/api requests' },
              { from: 'api', to: 'database', label: 'SQL queries' },
              { from: 'migrations', to: 'database', label: 'schema' },
            ],
          },
          stack: ['React', 'Vite', 'Rust', 'Kubernetes'],
        },
        {
          title: 'DO Royal',
          slug: 'do-royal',
          themes: ['school'],
          categories: ['Video game', 'Multiplayer', 'Web application'],
          languages: ['Java', 'JavaScript'],
          githubUrl: 'https://github.com/laflut3/DO_royal',
          text: 'A multiplayer battle royale game built with Java and JavaScript for a university project.',
          details:
            'The Phaser client sends player actions to the Java server through the `/game` WebSocket. Server services manage players and game sessions, then broadcast updates to connected clients, including spectators.',
          diagram: {
            summary:
              'Phaser clients exchange actions and game state with the Java server over WebSocket.',
            groups: [
              {
                id: 'clients',
                title: 'Game clients',
                nodes: [
                  {
                    id: 'players',
                    title: 'Players',
                    detail: 'Movement and actions',
                  },
                  {
                    id: 'spectators',
                    title: 'Spectators',
                    detail: 'Watch a live game',
                  },
                ],
              },
              {
                id: 'transport',
                title: 'Connection',
                nodes: [
                  {
                    id: 'phaser',
                    title: 'Phaser client',
                    detail: 'WebSocket `/game`',
                  },
                ],
              },
              {
                id: 'server',
                title: 'Java server',
                nodes: [
                  {
                    id: 'game',
                    title: 'GameService',
                    detail: 'Sessions and game state',
                  },
                  {
                    id: 'broadcast',
                    title: 'BroadcastService',
                    detail: 'Client updates',
                  },
                ],
              },
            ],
            edges: [
              { from: 'players', to: 'phaser', label: 'actions' },
              { from: 'spectators', to: 'phaser', label: 'connect' },
              { from: 'phaser', to: 'game', label: 'WebSocket' },
              { from: 'game', to: 'broadcast', label: 'game state' },
            ],
          },
          stack: ['Java', 'JavaScript'],
        },
        {
          title: 'Rust-based project',
          slug: 'rust-service-template',
          themes: ['openSource'],
          categories: ['Developer tooling', 'Backend', 'DevOps'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/laflut3/Rust-based-project',
          text: 'A Rust template that automates checks, Docker builds and releases.',
          details:
            'The application code still prints a Hello World message. GitHub Actions runs tests, quality checks and Trivy, then can build a Docker image and prepare a release.',
          diagram: {
            summary:
              'CI runs the template checks before building the image and creating a release.',
            groups: [
              {
                id: 'source',
                title: 'Rust repository',
                nodes: [
                  {
                    id: 'code',
                    title: 'Service code',
                    detail: 'Hello World starting point',
                  },
                ],
              },
              {
                id: 'checks',
                title: 'GitHub Actions',
                nodes: [
                  { id: 'tests', title: 'Tests', detail: 'Cargo test' },
                  {
                    id: 'quality',
                    title: 'Quality',
                    detail: 'Repository checks',
                  },
                  {
                    id: 'security',
                    title: 'Security',
                    detail: 'Trivy scan',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Delivery',
                nodes: [
                  {
                    id: 'image',
                    title: 'Docker image',
                    detail: 'Container build',
                  },
                  {
                    id: 'tag',
                    title: 'Release',
                    detail: 'Version published',
                  },
                ],
              },
            ],
            edges: [
              { from: 'code', to: 'tests', label: 'tests' },
              { from: 'code', to: 'quality', label: 'checks' },
              { from: 'code', to: 'security', label: 'scans' },
              { from: 'tests', to: 'image', label: 'tests pass' },
              { from: 'quality', to: 'image', label: 'checks pass' },
              { from: 'security', to: 'image', label: 'scan complete' },
              { from: 'image', to: 'tag', label: 'versions' },
            ],
          },
          stack: ['Rust', 'GitHub Actions', 'CI/CD', 'Docker'],
        },
        {
          title: 'Léo Torres Portfolio',
          slug: 'portfolio-leo-torres',
          themes: ['personal'],
          categories: ['Website', 'Portfolio', 'Interactive experience'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/laflut3/Portfolio-Leo-Torres',
          text: 'A React portfolio in French and English, with profile, project and skills pages.',
          details:
            'TanStack Router selects the French or English routes. Text comes from locale catalogs; pages share a React layout and update their metadata for the active route.',
          diagram: {
            summary:
              'The route selects a language and page, then the React layout displays matching content and metadata.',
            groups: [
              {
                id: 'visitor',
                title: 'Visitor',
                nodes: [
                  { id: 'browser', title: 'Browser', detail: 'Portfolio URL' },
                ],
              },
              {
                id: 'routing',
                title: 'Routing',
                nodes: [
                  {
                    id: 'locale',
                    title: 'FR / EN route',
                    detail: 'TanStack Router',
                  },
                  {
                    id: 'copy',
                    title: 'Localized text',
                    detail: 'Locale catalogs',
                  },
                ],
              },
              {
                id: 'page',
                title: 'React page',
                nodes: [
                  {
                    id: 'content',
                    title: 'Page content',
                    detail: 'Profile, projects, skills',
                  },
                  {
                    id: 'metadata',
                    title: 'Metadata',
                    detail: 'Title and SEO',
                  },
                ],
              },
            ],
            edges: [
              { from: 'browser', to: 'locale', label: 'URL' },
              { from: 'locale', to: 'copy', label: 'selects language' },
              { from: 'copy', to: 'content', label: 'provides text' },
              { from: 'locale', to: 'metadata', label: 'sets page data' },
            ],
          },
          stack: ['React', 'TypeScript', 'Vite', 'i18n'],
        },
        {
          title: 'docs-LeMontage',
          slug: 'docs-lemontage',
          themes: ['personal'],
          categories: ['Website', 'Technical documentation', 'DevOps'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/FleoThing/docs-LeMontage',
          websiteUrl: 'https://docs-lemontage.fleothing.com/',
          text: 'A public site for project information and documentation across the LeMontage ecosystem.',
          details:
            'The content is served by a React application using TanStack Router. The build produces an Nginx image configured to run without root privileges; Helm describes its deployment to Kubernetes.',
          diagram: {
            summary:
              'The React site is built into an Nginx image and delivered to Kubernetes with Helm.',
            groups: [
              {
                id: 'source',
                title: 'Website',
                nodes: [
                  {
                    id: 'docs',
                    title: 'React application',
                    detail: 'Localized documentation',
                  },
                ],
              },
              {
                id: 'image',
                title: 'Container',
                nodes: [
                  {
                    id: 'nginx',
                    title: 'Nginx image',
                    detail: 'Non-root user',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Deployment',
                nodes: [
                  { id: 'helm', title: 'Helm chart', detail: 'Configuration' },
                  {
                    id: 'kubernetes',
                    title: 'Kubernetes',
                    detail: 'Public site',
                  },
                ],
              },
            ],
            edges: [
              { from: 'docs', to: 'nginx', label: 'builds' },
              { from: 'nginx', to: 'helm', label: 'image' },
              { from: 'helm', to: 'kubernetes', label: 'deploys' },
            ],
          },
          stack: [
            'React',
            'TanStack Router',
            'Tailwind CSS',
            'shadcn',
            'Helm',
            'Kubernetes',
          ],
        },
        {
          title: 'Hub LeMontage',
          slug: 'hub-lemontage',
          themes: ['personal'],
          categories: ['Web application', 'Collaboration', 'DevOps'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/FleoThing/Hub-LeMontage',
          text: 'A collaborative web platform with a React interface, Fastify API and PostgreSQL database.',
          details:
            'The React frontend calls a Fastify API, which validates input with Zod and accesses PostgreSQL through Kysely. Docker Compose is used for local startup; Helm and Argo CD handle Kubernetes delivery.',
          diagram: {
            summary:
              'Frontend requests pass through Fastify and Kysely before reaching PostgreSQL.',
            groups: [
              {
                id: 'client',
                title: 'Interface',
                nodes: [
                  {
                    id: 'user',
                    title: 'User',
                    detail: 'Collaboration tools',
                  },
                  {
                    id: 'frontend',
                    title: 'React frontend',
                    detail: 'Web interface',
                  },
                ],
              },
              {
                id: 'service',
                title: 'API',
                nodes: [
                  {
                    id: 'api',
                    title: 'Fastify',
                    detail: 'Input checked by Zod',
                  },
                  {
                    id: 'query',
                    title: 'Kysely',
                    detail: 'Typed SQL queries',
                  },
                ],
              },
              {
                id: 'data',
                title: 'Data',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Shared data',
                  },
                ],
              },
            ],
            edges: [
              { from: 'user', to: 'frontend', label: 'uses' },
              { from: 'frontend', to: 'api', label: 'API requests' },
              { from: 'api', to: 'query', label: 'validated data' },
              { from: 'query', to: 'postgres', label: 'SQL' },
            ],
          },
          stack: [
            'React',
            'Fastify',
            'PostgreSQL',
            'Zod',
            'Kysely',
            'Docker Compose',
            'Helm',
            'Argo CD',
          ],
        },
        {
          title: 'LeMontage',
          slug: 'lemontage',
          themes: ['openSource'],
          categories: ['Software', 'Automation', 'Video creation'],
          languages: ['Python'],
          githubUrl: 'https://github.com/FleoThing/LeMontage',
          text: 'A local-first engine that turns a YAML pipeline into executable video tasks.',
          details:
            'The engine validates the YAML, builds a DAG and runs its steps in dependency order. Providers combine blocks, including Whisper for transcription and FFmpeg for video processing; the cache and step state help with reruns.',
          diagram: {
            summary:
              'The YAML is validated and converted into a DAG; the executor runs blocks and writes video artifacts.',
            groups: [
              {
                id: 'input',
                title: 'Inputs',
                nodes: [
                  {
                    id: 'yaml',
                    title: 'YAML pipeline',
                    detail: 'Steps and settings',
                  },
                  {
                    id: 'video',
                    title: 'Source video',
                    detail: 'Local file',
                  },
                ],
              },
              {
                id: 'engine',
                title: 'Engine',
                nodes: [
                  {
                    id: 'validate',
                    title: 'Validation',
                    detail: 'Checked configuration',
                  },
                  {
                    id: 'dag',
                    title: 'DAG',
                    detail: 'Dependency order',
                  },
                  {
                    id: 'executor',
                    title: 'Executor',
                    detail: 'Providers and blocks',
                  },
                ],
              },
              {
                id: 'work',
                title: 'Processing',
                nodes: [
                  {
                    id: 'transcription',
                    title: 'Whisper',
                    detail: 'Audio transcription',
                  },
                  {
                    id: 'ffmpeg',
                    title: 'FFmpeg',
                    detail: 'Cutting and encoding',
                  },
                  {
                    id: 'cache',
                    title: 'State and cache',
                    detail: 'Step reruns',
                  },
                ],
              },
              {
                id: 'output',
                title: 'Output',
                nodes: [
                  {
                    id: 'artifacts',
                    title: 'Video artifacts',
                    detail: 'Exported files',
                  },
                ],
              },
            ],
            edges: [
              { from: 'yaml', to: 'validate', label: 'loads' },
              { from: 'validate', to: 'dag', label: 'checks' },
              { from: 'dag', to: 'executor', label: 'orders' },
              { from: 'video', to: 'executor', label: 'source' },
              { from: 'executor', to: 'transcription', label: 'audio block' },
              { from: 'executor', to: 'ffmpeg', label: 'video block' },
              { from: 'executor', to: 'cache', label: 'records' },
              { from: 'ffmpeg', to: 'artifacts', label: 'exports' },
            ],
          },
          stack: ['Python', 'YAML', 'FFmpeg', 'Whisper', 'Docker'],
        },
        {
          title: 'The Penguin Brotherhood',
          slug: 'la-confrerie-du-manchot',
          themes: ['school'],
          categories: ['3D web game', 'Education', 'Event project'],
          languages: ['JavaScript'],
          githubUrl: 'https://github.com/laflut3/NDI',
          websiteUrl: 'https://ndi-seven.vercel.app',
          text: 'A 3D educational game about digital independence, created for Nuit de l’Info 2025.',
          details:
            'Players explore a 3D campus and use the mini-map and compass to find points of interest. Reaching a point opens a quiz or other content; answers and discoveries advance quests, with progress saved in the browser.',
          diagram: {
            summary:
              'Exploration leads to points of interest; answers advance quests and local progress.',
            groups: [
              {
                id: 'player',
                title: 'Player',
                nodes: [
                  {
                    id: 'explore',
                    title: 'Explore the campus',
                    detail: 'Move through the 3D scene',
                  },
                ],
              },
              {
                id: 'world',
                title: 'Game world',
                nodes: [
                  {
                    id: 'poi',
                    title: 'Point of interest',
                    detail: 'Nearby interaction',
                  },
                  {
                    id: 'content',
                    title: 'Quiz or content',
                    detail: 'Question or resource',
                  },
                ],
              },
              {
                id: 'progression',
                title: 'Progress',
                nodes: [
                  {
                    id: 'quests',
                    title: 'Quests and XP',
                    detail: 'Answers and discoveries',
                  },
                  {
                    id: 'badges',
                    title: 'Levels and badges',
                    detail: 'Completed goals',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Save',
                nodes: [
                  {
                    id: 'local',
                    title: 'Browser',
                    detail: 'localStorage',
                  },
                ],
              },
            ],
            edges: [
              { from: 'explore', to: 'poi', label: 'approaches' },
              { from: 'poi', to: 'content', label: 'opens' },
              { from: 'content', to: 'quests', label: 'advances' },
              { from: 'quests', to: 'badges', label: 'earns' },
              { from: 'badges', to: 'local', label: 'saves' },
            ],
          },
          stack: ['React', 'React Three Fiber', 'Three.js', 'PeerJS', 'Vite'],
        },
        {
          title: 'Barenetes',
          slug: 'barenetes',
          themes: ['school', 'openSource'],
          categories: ['Systems software', 'Orchestration', 'Infrastructure'],
          languages: ['Rust'],
          githubUrl: 'https://github.com/do-2k25-28/Barenetes',
          text: 'An educational Kubernetes control-plane prototype written in Rust.',
          details:
            'The barectl CLI calls a Protobuf-defined gRPC API. The API sends workloads to the scheduler, which assigns them to agents; agents then communicate with containerd. The repository is in early development and does not present CNI networking as operational.',
          diagram: {
            summary:
              'barectl sends a request to the API; the scheduler selects an agent, which passes work to containerd.',
            groups: [
              {
                id: 'command',
                title: 'Command',
                nodes: [
                  {
                    id: 'cli',
                    title: 'barectl',
                    detail: 'Protobuf / gRPC client',
                  },
                ],
              },
              {
                id: 'control',
                title: 'Control plane',
                nodes: [
                  {
                    id: 'api',
                    title: 'API',
                    detail: 'gRPC + mTLS',
                  },
                  {
                    id: 'store',
                    title: 'Persistence',
                    detail: 'etcd or dev memory',
                  },
                  {
                    id: 'scheduler',
                    title: 'Scheduler',
                    detail: 'Selects an agent',
                  },
                ],
              },
              {
                id: 'node',
                title: 'Node',
                nodes: [
                  {
                    id: 'agent',
                    title: 'Agent',
                    detail: 'Receives tasks',
                  },
                  {
                    id: 'containerd',
                    title: 'containerd',
                    detail: 'Container runtime',
                  },
                ],
              },
            ],
            edges: [
              { from: 'cli', to: 'api', label: 'gRPC request' },
              { from: 'api', to: 'store', label: 'state' },
              { from: 'api', to: 'scheduler', label: 'workload' },
              { from: 'scheduler', to: 'agent', label: 'assigns' },
              { from: 'agent', to: 'containerd', label: 'calls' },
            ],
          },
          stack: ['Rust', 'Kubernetes', 'gRPC', 'Protobuf'],
        },
        {
          title: 'Angular Forum',
          slug: 'forum-angular',
          themes: ['school'],
          categories: ['Web application', 'Social network', 'Learning'],
          languages: ['TypeScript'],
          githubUrl: 'https://github.com/laflut3/forum_angular',
          text: 'An Angular forum organized around courses, subjects and posts.',
          details:
            'The Angular interface displays courses, their subjects and related posts. PocketBase stores those collections and links them to user accounts.',
          diagram: {
            summary:
              'The Angular interface follows course, subject and post relationships stored in PocketBase.',
            groups: [
              {
                id: 'user',
                title: 'User',
                nodes: [
                  {
                    id: 'browser',
                    title: 'Browser',
                    detail: 'Angular interface',
                  },
                ],
              },
              {
                id: 'content',
                title: 'Content',
                nodes: [
                  { id: 'course', title: 'Course', detail: 'Linked to a user' },
                  {
                    id: 'subject',
                    title: 'Subject',
                    detail: 'Belongs to a course',
                  },
                  {
                    id: 'post',
                    title: 'Post',
                    detail: 'Belongs to a subject',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Storage',
                nodes: [
                  {
                    id: 'pocketbase',
                    title: 'PocketBase',
                    detail: 'Collections and users',
                  },
                ],
              },
            ],
            edges: [
              { from: 'browser', to: 'course', label: 'browses' },
              { from: 'course', to: 'subject', label: 'contains' },
              { from: 'subject', to: 'post', label: 'groups' },
              { from: 'post', to: 'pocketbase', label: 'stored in' },
            ],
          },
          stack: ['Angular', 'TypeScript', 'RxJS'],
        },
        {
          title: 'Omni',
          slug: 'omni',
          themes: ['school'],
          categories: [
            'Web application',
            'Collaborative tools',
            'Group project',
          ],
          languages: [],
          githubUrl:
            'https://gitlab.polytech.umontpellier.fr/projet-groupe/omni',
          text: 'A group project to bring several collaboration tools into one web suite.',
          details:
            'This university project aimed to bring several productivity and collaboration uses into one web suite. The available project description does not specify the technical services behind each tool.',
          diagram: {
            summary:
              'The suite brings work tools together in one collaborative experience.',
            groups: [
              {
                id: 'users',
                title: 'Users',
                nodes: [
                  {
                    id: 'member',
                    title: 'Team members',
                    detail: 'Productivity needs',
                  },
                ],
              },
              {
                id: 'omni',
                title: 'Omni',
                nodes: [
                  {
                    id: 'suite',
                    title: 'Web suite',
                    detail: 'Tools in one place',
                  },
                ],
              },
              {
                id: 'outcome',
                title: 'Shared work',
                nodes: [
                  {
                    id: 'collaboration',
                    title: 'Collaboration',
                    detail: 'Productivity tools',
                  },
                ],
              },
            ],
            edges: [
              { from: 'member', to: 'suite', label: 'uses' },
              { from: 'suite', to: 'collaboration', label: 'supports' },
            ],
          },
          stack: [],
        },
        {
          title: 'Projet DO-cument',
          slug: 'do-cument',
          themes: ['school'],
          categories: ['Web application', 'File management', 'Group project'],
          languages: [],
          githubUrl:
            'https://gitlab.polytech.umontpellier.fr/projet-groupe/projet-DO-cument',
          text: 'A group project focused on storing and sharing files.',
          details:
            'The project covers sending files, organizing them and sharing them with other users.',
          diagram: {
            summary:
              'A file is added to the project, organized and made available to other users.',
            groups: [
              {
                id: 'input',
                title: 'File',
                nodes: [
                  {
                    id: 'upload',
                    title: 'Selected file',
                    detail: 'Document to upload',
                  },
                ],
              },
              {
                id: 'project',
                title: 'DO-cument',
                nodes: [
                  { id: 'store', title: 'Store', detail: 'Add to the project' },
                  {
                    id: 'organize',
                    title: 'Organize',
                    detail: 'Find the document',
                  },
                ],
              },
              {
                id: 'sharing',
                title: 'Sharing',
                nodes: [
                  {
                    id: 'recipient',
                    title: 'Shared access',
                    detail: 'Document available',
                  },
                ],
              },
            ],
            edges: [
              { from: 'upload', to: 'store', label: 'uploads' },
              { from: 'store', to: 'organize', label: 'files' },
              { from: 'organize', to: 'recipient', label: 'shares' },
            ],
          },
          stack: [],
        },
        {
          title: 'Heart disease analysis',
          slug: 'heart-disease-analysis',
          themes: ['school'],
          categories: ['Data science', 'Health', 'Statistical analysis'],
          languages: ['R'],
          githubUrl: 'https://github.com/DimMarr/heart-disease-analysis',
          text: 'A statistical analysis project on heart disease data using R.',
          details:
            'The project explores a health dataset with R and interprets the statistical results.',
          diagram: {
            summary:
              'Health data is explored in R to produce a statistical summary.',
            groups: [
              {
                id: 'input',
                title: 'Input',
                nodes: [
                  {
                    id: 'data',
                    title: 'Health data',
                    detail: 'Dataset',
                  },
                ],
              },
              {
                id: 'analysis',
                title: 'Analysis',
                nodes: [
                  {
                    id: 'r',
                    title: 'R',
                    detail: 'Exploration and calculations',
                  },
                ],
              },
              {
                id: 'output',
                title: 'Output',
                nodes: [
                  {
                    id: 'results',
                    title: 'Results',
                    detail: 'Statistical summary',
                  },
                ],
              },
            ],
            edges: [
              { from: 'data', to: 'r', label: 'analyzes' },
              { from: 'r', to: 'results', label: 'produces' },
            ],
          },
          stack: ['R'],
        },
      ],
    },
    metadata: {
      projects: [
        'Projects — Leo Torres Portfolio',
        'Leo Torres projects with concise descriptions, technologies and flow diagrams.',
      ],
    },
  },
} satisfies Record<Locale, object>
