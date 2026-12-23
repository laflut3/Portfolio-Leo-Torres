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
              'La configuration prépare les sites et les protocoles; chaque requête est routée par nom d’hôte puis servie après vérification du chemin.',
            groups: [
              {
                id: 'config',
                title: 'Configuration',
                nodes: [
                  {
                    id: 'settings',
                    title: 'Fichier de configuration',
                    detail: 'YAML, TOML ou JSON',
                  },
                  {
                    id: 'site_root',
                    title: 'Répertoires de sites',
                    detail: 'Hôte nommé ou site par défaut',
                  },
                ],
              },
              {
                id: 'listeners',
                title: 'Protocoles',
                nodes: [
                  {
                    id: 'http',
                    title: 'HTTP/1 et HTTP/2',
                    detail: 'TCP; TLS et mTLS possibles',
                  },
                  {
                    id: 'http3',
                    title: 'HTTP/3',
                    detail: 'QUIC; expérimental, TLS requis',
                  },
                ],
              },
              {
                id: 'request',
                title: 'Traitement',
                nodes: [
                  {
                    id: 'host',
                    title: 'Sélection du site',
                    detail: 'Host ou authority',
                  },
                  {
                    id: 'path',
                    title: 'Résolution sûre',
                    detail: 'Index, HTML et repli SPA optionnel',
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
                    detail: 'Lecture sans sortir de la racine',
                  },
                  {
                    id: 'http_response',
                    title: 'Réponse HTTP',
                    detail: 'MIME, statut, longueur; HEAD sans corps',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'settings',
                to: 'site_root',
                label: 'charge les sites',
              },
              {
                from: 'http',
                to: 'host',
                label: 'requête',
              },
              {
                from: 'http3',
                to: 'host',
                label: 'requête',
              },
              {
                from: 'host',
                to: 'path',
                label: 'chemin',
              },
              {
                from: 'site_root',
                to: 'host',
                label: 'règles du site',
              },
              {
                from: 'path',
                to: 'file',
                label: 'chemin autorisé',
              },
              {
                from: 'file',
                to: 'http_response',
                label: 'contenu',
              },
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
            'Les espaces étudiant, délégué et administration passent par l’API Axum, avec des routes limitées selon le rôle. PostgreSQL conserve les comptes et données scolaires; le stockage compatible S3 reçoit les photos et ressources. Compose et Helm lancent les migrations SQL dans des jobs distincts. SMTP gère les courriels de compte et Vault fournit les secrets au backend.',
          diagram: {
            summary:
              'Les profils utilisent l’interface React et l’API Axum; l’API échange avec PostgreSQL et le stockage objet, tandis que migrations et services de courriel suivent des flux séparés.',
            groups: [
              {
                id: 'profiles',
                title: 'Profils',
                nodes: [
                  {
                    id: 'student',
                    title: 'Étudiant',
                    detail: 'Cours et suivi',
                  },
                  {
                    id: 'delegate',
                    title: 'Délégué',
                    detail: 'Gestion de sa promotion',
                  },
                  {
                    id: 'admin',
                    title: 'Administration',
                    detail: 'Gestion globale',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Interface',
                nodes: [
                  {
                    id: 'react',
                    title: 'React + Vite',
                    detail: 'Pages selon le rôle',
                  },
                  {
                    id: 'session',
                    title: 'Session',
                    detail: 'Cookie et routes protégées',
                  },
                ],
              },
              {
                id: 'api',
                title: 'API Axum',
                nodes: [
                  {
                    id: 'auth',
                    title: 'Authentification',
                    detail: 'Connexion et compte',
                  },
                  {
                    id: 'academic',
                    title: 'Espaces métier',
                    detail: 'Cours, devoirs, événements',
                  },
                  {
                    id: 'admin_routes',
                    title: 'Routes admin',
                    detail: 'Utilisateurs et contenus',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Stockage',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Comptes et données métier',
                  },
                  {
                    id: 's3',
                    title: 'Stockage S3',
                    detail: 'Photos et ressources',
                  },
                ],
              },
              {
                id: 'operations',
                title: 'Opérations',
                nodes: [
                  {
                    id: 'migrations',
                    title: 'Job de migrations',
                    detail: 'Compose ou Helm',
                  },
                  {
                    id: 'smtp',
                    title: 'SMTP',
                    detail: 'Vérification et récupération',
                  },
                  {
                    id: 'vault',
                    title: 'Vault',
                    detail: 'Configuration des secrets',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'student',
                to: 'react',
                label: 'consulte',
              },
              {
                from: 'delegate',
                to: 'react',
                label: 'gère sa promotion',
              },
              {
                from: 'admin',
                to: 'react',
                label: 'administre',
              },
              {
                from: 'react',
                to: 'session',
                label: 'session',
              },
              {
                from: 'session',
                to: 'auth',
                label: 'cookie',
              },
              {
                from: 'react',
                to: 'academic',
                label: '/api',
              },
              {
                from: 'react',
                to: 'admin_routes',
                label: '/api selon le rôle',
              },
              {
                from: 'auth',
                to: 'postgres',
                label: 'comptes',
              },
              {
                from: 'academic',
                to: 'postgres',
                label: 'données',
              },
              {
                from: 'academic',
                to: 's3',
                label: 'fichiers',
              },
              {
                from: 'admin_routes',
                to: 'postgres',
                label: 'gestion',
              },
              {
                from: 'migrations',
                to: 'postgres',
                label: 'schéma SQL',
              },
              {
                from: 'auth',
                to: 'smtp',
                label: 'courriels',
              },
              {
                from: 'vault',
                to: 'auth',
                label: 'secrets au démarrage',
              },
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
            'Les routes HTTP gèrent les comptes et la boutique; les échanges de partie passent par WebSocket sur `/game`. Les sessions de jeu restent en mémoire, distinctes des données de compte éventuellement stockées dans PostgreSQL. Le code ne définit pas de rôle spectateur distinct.',
          diagram: {
            summary:
              'Le client Phaser utilise les routes HTTP pour les comptes et un WebSocket pour la partie; les sessions de jeu restent en mémoire, distinctes des données de compte.',
            groups: [
              {
                id: 'client',
                title: 'Navigateur',
                nodes: [
                  {
                    id: 'phaser',
                    title: 'Client Phaser',
                    detail: 'Parties et actions',
                  },
                  {
                    id: 'auth_ui',
                    title: 'Écran de compte',
                    detail: 'Connexion et boutique',
                  },
                ],
              },
              {
                id: 'accounts',
                title: 'Comptes HTTP',
                nodes: [
                  {
                    id: 'account_api',
                    title: 'Routes Javalin',
                    detail: 'Auth et boutique',
                  },
                  {
                    id: 'account_service',
                    title: 'AccountService',
                    detail: 'Comptes et récompenses',
                  },
                ],
              },
              {
                id: 'realtime',
                title: 'WebSocket /game',
                nodes: [
                  {
                    id: 'socket',
                    title: 'SocketHandler',
                    detail: 'Messages de partie',
                  },
                  {
                    id: 'guard',
                    title: 'Contrôle du chat',
                    detail: 'Validation et limitation',
                  },
                ],
              },
              {
                id: 'game',
                title: 'État de partie',
                nodes: [
                  {
                    id: 'game_service',
                    title: 'GameService',
                    detail: 'Sessions en mémoire',
                  },
                  {
                    id: 'player_service',
                    title: 'PlayerService',
                    detail: 'Joueurs et visibilité',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Diffusion',
                nodes: [
                  {
                    id: 'movement',
                    title: 'MovementBroadcastService',
                    detail: 'Regroupe les déplacements, 66 ms',
                  },
                  {
                    id: 'broadcast',
                    title: 'BroadcastService',
                    detail: 'État, chat et projectiles',
                  },
                ],
              },
              {
                id: 'persistence',
                title: 'Compte persistant',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'PostgreSQL optionnel',
                    detail: 'Comptes, apparences, récompenses',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'phaser',
                to: 'socket',
                label: 'actions WebSocket',
              },
              {
                from: 'auth_ui',
                to: 'account_api',
                label: 'requêtes HTTP',
              },
              {
                from: 'account_api',
                to: 'account_service',
                label: 'authentifie',
              },
              {
                from: 'account_service',
                to: 'postgres',
                label: 'persiste les comptes',
              },
              {
                from: 'socket',
                to: 'game_service',
                label: 'crée et met à jour',
              },
              {
                from: 'socket',
                to: 'player_service',
                label: 'identifie le joueur',
              },
              {
                from: 'socket',
                to: 'guard',
                label: 'valide le chat',
              },
              {
                from: 'game_service',
                to: 'movement',
                label: 'déplacements',
              },
              {
                from: 'player_service',
                to: 'broadcast',
                label: 'état visible',
              },
              {
                from: 'movement',
                to: 'broadcast',
                label: 'paquets regroupés',
              },
              {
                from: 'broadcast',
                to: 'phaser',
                label: 'état et événements',
              },
              {
                from: 'game_service',
                to: 'account_service',
                label: 'partie terminée; récompense',
              },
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
            'Le code applicatif affiche encore Hello World. Les tests, contrôles qualité et scans Trivy sont des workflows séparés du build d’image. Sur `main`, le workflow publie une image multi-architecture taguée par SHA; un workflow de release distinct peut lui ajouter un tag de version.',
          diagram: {
            summary:
              'Les vérifications de PR, le build d’image et la release sont des workflows distincts; la release versionne une image SHA déjà publiée sur GHCR.',
            groups: [
              {
                id: 'source',
                title: 'Gabarit',
                nodes: [
                  {
                    id: 'code',
                    title: 'Service Rust',
                    detail: 'Exemple Hello World',
                  },
                  {
                    id: 'tests_src',
                    title: 'Tests',
                    detail: 'Tests du modèle',
                  },
                ],
              },
              {
                id: 'pr_checks',
                title: 'PR et planification',
                nodes: [
                  {
                    id: 'tests',
                    title: 'Cargo test',
                    detail: 'Workflow de tests',
                  },
                  {
                    id: 'quality',
                    title: 'Qualité',
                    detail: 'Format et lint',
                  },
                  {
                    id: 'trivy',
                    title: 'Trivy',
                    detail: 'Scan hebdomadaire et PR',
                  },
                ],
              },
              {
                id: 'image',
                title: 'Construction d’image',
                nodes: [
                  {
                    id: 'docker_build',
                    title: 'Build multi-architecture',
                    detail: 'amd64 et arm64',
                  },
                  {
                    id: 'pr_image',
                    title: 'Pull request',
                    detail: 'Build sans publication',
                  },
                  {
                    id: 'main_image',
                    title: 'Push sur main',
                    detail: 'Publication GHCR par SHA',
                  },
                ],
              },
              {
                id: 'registry',
                title: 'Registre',
                nodes: [
                  {
                    id: 'ghcr_arch',
                    title: 'Images par architecture',
                    detail: 'OCI',
                  },
                  {
                    id: 'manifest',
                    title: 'Manifest multi-architecture',
                    detail: 'Tag SHA sur main',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Tag de version',
                nodes: [
                  {
                    id: 'semver',
                    title: 'Validation SemVer',
                    detail: 'Tag v* ou lancement manuel',
                  },
                  {
                    id: 'release_image',
                    title: 'Alias d’image',
                    detail: 'Vérifie le SHA dans GHCR',
                  },
                  {
                    id: 'github_release',
                    title: 'GitHub Release',
                    detail: 'Flux configuré',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'code',
                to: 'tests',
                label: 'source',
              },
              {
                from: 'tests_src',
                to: 'tests',
                label: 'exécute',
              },
              {
                from: 'code',
                to: 'quality',
                label: 'source',
              },
              {
                from: 'code',
                to: 'trivy',
                label: 'source',
              },
              {
                from: 'code',
                to: 'docker_build',
                label: 'Dockerfile',
              },
              {
                from: 'docker_build',
                to: 'pr_image',
                label: 'PR sans push',
              },
              {
                from: 'docker_build',
                to: 'ghcr_arch',
                label: 'main uniquement',
              },
              {
                from: 'ghcr_arch',
                to: 'manifest',
                label: 'fusionne les architectures',
              },
              {
                from: 'manifest',
                to: 'semver',
                label: 'image SHA existante',
              },
              {
                from: 'semver',
                to: 'release_image',
                label: 'valide la version',
              },
              {
                from: 'release_image',
                to: 'github_release',
                label: 'crée la release',
              },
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
              'Le navigateur choisit une route localisée, charge les contenus et rend la page; métadonnées et fichiers SEO complètent chaque vue, tandis que la CI construit les fichiers statiques.',
            groups: [
              {
                id: 'entry',
                title: 'Entrée web',
                nodes: [
                  {
                    id: 'url',
                    title: 'URL',
                    detail: 'Route FR ou EN',
                  },
                  {
                    id: 'shell',
                    title: 'index.html',
                    detail: 'Shell statique',
                  },
                ],
              },
              {
                id: 'routing',
                title: 'Application',
                nodes: [
                  {
                    id: 'router',
                    title: 'TanStack Router',
                    detail: 'Profil, projets, contact',
                  },
                  {
                    id: 'i18n',
                    title: 'I18nProvider',
                    detail: 'Catalogues français et anglais',
                  },
                ],
              },
              {
                id: 'render',
                title: 'Rendu',
                nodes: [
                  {
                    id: 'page',
                    title: 'Page React',
                    detail: 'Sections et composants partagés',
                  },
                  {
                    id: 'layout',
                    title: 'Layout',
                    detail: 'Navigation, pied de page, thème',
                  },
                ],
              },
              {
                id: 'behavior',
                title: 'Interactions',
                nodes: [
                  {
                    id: 'theme',
                    title: 'Thème',
                    detail: 'Préférence locale ou système',
                  },
                  {
                    id: 'motion',
                    title: 'GSAP',
                    detail: 'Défilement et reveals; réduit si demandé',
                  },
                ],
              },
              {
                id: 'metadata',
                title: 'Référencement',
                nodes: [
                  {
                    id: 'head',
                    title: 'Métadonnées de page',
                    detail: 'Canonical et hreflang',
                  },
                  {
                    id: 'public_seo',
                    title: 'Fichiers publics',
                    detail: 'robots, sitemap et llms.txt',
                  },
                ],
              },
              {
                id: 'ci',
                title: 'CI',
                nodes: [
                  {
                    id: 'quality',
                    title: 'Lint et format',
                    detail: 'GitHub Actions',
                  },
                  {
                    id: 'build',
                    title: 'Build',
                    detail: 'TypeScript et Vite; artefact dist',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'url',
                to: 'router',
                label: 'résout',
              },
              {
                from: 'shell',
                to: 'router',
                label: 'monte React',
              },
              {
                from: 'router',
                to: 'i18n',
                label: 'locale',
              },
              {
                from: 'i18n',
                to: 'page',
                label: 'textes et données',
              },
              {
                from: 'page',
                to: 'layout',
                label: 's’insère dans',
              },
              {
                from: 'layout',
                to: 'theme',
                label: 'applique',
              },
              {
                from: 'layout',
                to: 'motion',
                label: 'anime selon les préférences',
              },
              {
                from: 'router',
                to: 'head',
                label: 'route courante',
              },
              {
                from: 'head',
                to: 'public_seo',
                label: 'complète',
              },
              {
                from: 'quality',
                to: 'build',
                label: 'workflows séparés',
              },
              {
                from: 'build',
                to: 'shell',
                label: 'génère dist',
              },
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
              'Le frontend React passe par Fastify et sa validation Zod; Kysely formule les requêtes PostgreSQL. Le portfolio décrit aussi des parcours local et Kubernetes.',
            groups: [
              {
                id: 'users',
                title: 'Utilisateurs',
                nodes: [
                  {
                    id: 'user',
                    title: 'Membres',
                    detail: 'Usages collaboratifs',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Frontend',
                nodes: [
                  {
                    id: 'react',
                    title: 'React',
                    detail: 'Interface web',
                  },
                ],
              },
              {
                id: 'api',
                title: 'API',
                nodes: [
                  {
                    id: 'fastify',
                    title: 'Fastify',
                    detail: 'Routes HTTP',
                  },
                  {
                    id: 'zod',
                    title: 'Zod',
                    detail: 'Validation des entrées',
                  },
                ],
              },
              {
                id: 'database',
                title: 'Données',
                nodes: [
                  {
                    id: 'kysely',
                    title: 'Kysely',
                    detail: 'Requêtes SQL typées',
                  },
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Données partagées',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Exécution décrite',
                nodes: [
                  {
                    id: 'compose',
                    title: 'Docker Compose',
                    detail: 'Lancement local',
                  },
                  {
                    id: 'helm',
                    title: 'Chart Helm',
                    detail: 'Configuration cluster',
                  },
                  {
                    id: 'argocd',
                    title: 'Argo CD',
                    detail: 'Synchronisation Kubernetes',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'user',
                to: 'react',
                label: 'utilise',
              },
              {
                from: 'react',
                to: 'fastify',
                label: 'requêtes API',
              },
              {
                from: 'fastify',
                to: 'zod',
                label: 'valide',
              },
              {
                from: 'zod',
                to: 'kysely',
                label: 'entrée acceptée',
              },
              {
                from: 'kysely',
                to: 'postgres',
                label: 'SQL',
              },
              {
                from: 'compose',
                to: 'react',
                label: 'lance localement',
              },
              {
                from: 'helm',
                to: 'argocd',
                label: 'décrit la livraison',
              },
              {
                from: 'argocd',
                to: 'fastify',
                label: 'déploie sur Kubernetes',
              },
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
              'La CLI valide un pipeline local, construit un DAG et exécute ses blocs; analyze est une commande distincte, et les canaux relient les étapes.',
            groups: [
              {
                id: 'cli',
                title: 'CLI',
                nodes: [
                  {
                    id: 'init',
                    title: 'init',
                    detail: 'Crée un YAML de départ',
                  },
                  {
                    id: 'validate',
                    title: 'validate',
                    detail: 'Contrôle un pipeline',
                  },
                  {
                    id: 'run',
                    title: 'run',
                    detail: 'Exécute le pipeline',
                  },
                  {
                    id: 'analyze',
                    title: 'analyze',
                    detail: 'Parcours optionnel distinct',
                  },
                ],
              },
              {
                id: 'inputs',
                title: 'Entrées locales',
                nodes: [
                  {
                    id: 'yaml',
                    title: 'Pipeline YAML',
                    detail: 'Blocs, liens et variables',
                  },
                  {
                    id: 'media',
                    title: 'Médias',
                    detail: 'Vidéo locale ou dossier images',
                  },
                ],
              },
              {
                id: 'plan',
                title: 'Validation et plan',
                nodes: [
                  {
                    id: 'validator',
                    title: 'Validateur',
                    detail: 'Champs, blocs et références',
                  },
                  {
                    id: 'dag',
                    title: 'DAG',
                    detail: 'Dépendances et ordre topologique',
                  },
                ],
              },
              {
                id: 'execution',
                title: 'Exécution',
                nodes: [
                  {
                    id: 'scheduler',
                    title: 'Ordonnanceur',
                    detail: 'Étapes indépendantes',
                  },
                  {
                    id: 'matrix',
                    title: 'Matrice',
                    detail: 'Variantes de pipeline',
                  },
                  {
                    id: 'state',
                    title: 'RunContext et cache',
                    detail: 'État et relance',
                  },
                ],
              },
              {
                id: 'blocks',
                title: 'Blocs média',
                nodes: [
                  {
                    id: 'ffmpeg',
                    title: 'Traitement média',
                    detail: 'FFmpeg via imageio-ffmpeg',
                  },
                  {
                    id: 'whisper',
                    title: 'Transcription',
                    detail: 'faster-whisper local',
                  },
                  {
                    id: 'channels',
                    title: 'Canaux',
                    detail: 'Valeurs émises et consommées',
                  },
                ],
              },
              {
                id: 'outputs',
                title: 'Sorties locales',
                nodes: [
                  {
                    id: 'artifacts',
                    title: 'Médias rendus',
                    detail: 'Répertoire de sortie',
                  },
                  {
                    id: 'checkpoints',
                    title: 'État intermédiaire',
                    detail: '.lemontage',
                  },
                  {
                    id: 'vso',
                    title: 'Analyse VSO',
                    detail: 'Manifeste JSON optionnel',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'init',
                to: 'yaml',
                label: 'génère',
              },
              {
                from: 'yaml',
                to: 'validator',
                label: 'charge',
              },
              {
                from: 'media',
                to: 'validator',
                label: 'référencé par',
              },
              {
                from: 'validate',
                to: 'validator',
                label: 'vérifie',
              },
              {
                from: 'run',
                to: 'validator',
                label: 'valide avant exécution',
              },
              {
                from: 'validator',
                to: 'dag',
                label: 'construit',
              },
              {
                from: 'run',
                to: 'dag',
                label: 'exécute',
              },
              {
                from: 'dag',
                to: 'scheduler',
                label: 'plan',
              },
              {
                from: 'scheduler',
                to: 'matrix',
                label: 'décline',
              },
              {
                from: 'matrix',
                to: 'channels',
                label: 'alimente',
              },
              {
                from: 'channels',
                to: 'ffmpeg',
                label: 'données',
              },
              {
                from: 'channels',
                to: 'whisper',
                label: 'audio',
              },
              {
                from: 'ffmpeg',
                to: 'artifacts',
                label: 'rend',
              },
              {
                from: 'whisper',
                to: 'artifacts',
                label: 'texte',
              },
              {
                from: 'scheduler',
                to: 'state',
                label: 'sauvegarde',
              },
              {
                from: 'state',
                to: 'checkpoints',
                label: 'checkpoint',
              },
              {
                from: 'analyze',
                to: 'vso',
                label: 'produit éventuellement',
              },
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
              'Le campus 3D relie l’exploration aux points d’intérêt et à la progression; PeerJS sert à la signalisation d’une voie multijoueur WebRTC optionnelle.',
            groups: [
              {
                id: 'browser',
                title: 'Navigateur',
                nodes: [
                  {
                    id: 'react',
                    title: 'React + Vite',
                    detail: 'Application web',
                  },
                ],
              },
              {
                id: 'world',
                title: 'Campus 3D',
                nodes: [
                  {
                    id: 'scene',
                    title: 'React Three Fiber',
                    detail: 'Scène Three.js',
                  },
                  {
                    id: 'player',
                    title: 'Joueur',
                    detail: 'Déplacement et caméra',
                  },
                ],
              },
              {
                id: 'poi',
                title: 'Points d’intérêt',
                nodes: [
                  {
                    id: 'quiz',
                    title: 'Quiz',
                    detail: 'Réponses et objectifs',
                  },
                  {
                    id: 'facts',
                    title: 'Contenus',
                    detail: 'Faits et vidéos',
                  },
                  {
                    id: 'chatbot',
                    title: 'Chatbot Gemini',
                    detail: 'Optionnel; clé API requise',
                  },
                ],
              },
              {
                id: 'progress',
                title: 'Progression',
                nodes: [
                  {
                    id: 'quests',
                    title: 'Quêtes et XP',
                    detail: 'Défis terminés',
                  },
                  {
                    id: 'badges',
                    title: 'Niveau et badges',
                    detail: 'Progression du joueur',
                  },
                  {
                    id: 'local',
                    title: 'localStorage',
                    detail: 'Sauvegarde du navigateur',
                  },
                ],
              },
              {
                id: 'multiplayer',
                title: 'Multijoueur optionnel',
                nodes: [
                  {
                    id: 'peerjs',
                    title: 'PeerJS',
                    detail: 'Signalisation',
                  },
                  {
                    id: 'webrtc',
                    title: 'WebRTC',
                    detail: 'Positions et rotations',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'react',
                to: 'scene',
                label: 'affiche',
              },
              {
                from: 'scene',
                to: 'player',
                label: 'contrôle',
              },
              {
                from: 'player',
                to: 'quiz',
                label: 'active un POI',
              },
              {
                from: 'player',
                to: 'facts',
                label: 'active un POI',
              },
              {
                from: 'player',
                to: 'chatbot',
                label: 'ouvre si configuré',
              },
              {
                from: 'quiz',
                to: 'quests',
                label: 'valide',
              },
              {
                from: 'facts',
                to: 'quests',
                label: 'découverte',
              },
              {
                from: 'quests',
                to: 'badges',
                label: 'fait progresser',
              },
              {
                from: 'badges',
                to: 'local',
                label: 'sauvegarde',
              },
              {
                from: 'peerjs',
                to: 'webrtc',
                label: 'établit la connexion',
              },
              {
                from: 'webrtc',
                to: 'scene',
                label: 'synchronise les joueurs',
              },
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
            'barectl communique avec l’API gRPC en mTLS. Le scheduler choisit un nœud, puis l’agent pilote containerd et appelle la CNI pour créer le réseau du workload. Le projet reste précoce et n’est pas prêt pour la production, mais son parcours réseau est intégré et couvert par des tests multi-nœuds.',
          diagram: {
            summary:
              'barectl pilote l’API; le scheduler assigne les pods, l’agent appelle containerd et la CNI configure leur réseau. Le projet reste précoce et non prêt pour la production.',
            groups: [
              {
                id: 'operator',
                title: 'Opérateur',
                nodes: [
                  {
                    id: 'barectl',
                    title: 'barectl',
                    detail: 'Commandes YAML, pod et node',
                  },
                ],
              },
              {
                id: 'control',
                title: 'Plan de contrôle',
                nodes: [
                  {
                    id: 'api',
                    title: 'API gRPC',
                    detail: 'Validation et Protobuf',
                  },
                  {
                    id: 'scheduler',
                    title: 'Scheduler',
                    detail: 'Choix d’un nœud prêt',
                  },
                ],
              },
              {
                id: 'state',
                title: 'État',
                nodes: [
                  {
                    id: 'etcd',
                    title: 'etcd',
                    detail: 'Stockage persistant',
                  },
                  {
                    id: 'memory',
                    title: 'Mémoire',
                    detail: 'Mode de dev et test',
                  },
                ],
              },
              {
                id: 'worker',
                title: 'Nœud',
                nodes: [
                  {
                    id: 'agent',
                    title: 'Agent',
                    detail: 'Enregistre et suit le nœud',
                  },
                  {
                    id: 'kubelet',
                    title: 'Gestionnaire local',
                    detail: 'Cycle de vie des workloads',
                  },
                  {
                    id: 'containerd',
                    title: 'containerd',
                    detail: 'Conteneurs OCI',
                  },
                ],
              },
              {
                id: 'network',
                title: 'Réseau',
                nodes: [
                  {
                    id: 'cni',
                    title: 'barenetes-cni',
                    detail: 'Bridge, IP et ports',
                  },
                  {
                    id: 'vxlan',
                    title: 'VXLAN',
                    detail: 'Réseau multi-nœuds',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'barectl',
                to: 'api',
                label: 'gRPC avec mTLS',
              },
              {
                from: 'api',
                to: 'scheduler',
                label: 'watch des pods et nœuds',
              },
              {
                from: 'scheduler',
                to: 'api',
                label: 'assignation',
              },
              {
                from: 'api',
                to: 'etcd',
                label: 'état persistant',
              },
              {
                from: 'api',
                to: 'memory',
                label: 'alternative dev/test',
              },
              {
                from: 'api',
                to: 'agent',
                label: 'état désiré',
              },
              {
                from: 'scheduler',
                to: 'agent',
                label: 'pod assigné',
              },
              {
                from: 'agent',
                to: 'kubelet',
                label: 'exécute',
              },
              {
                from: 'kubelet',
                to: 'containerd',
                label: 'cycle OCI',
              },
              {
                from: 'agent',
                to: 'cni',
                label: 'socket Unix gRPC',
              },
              {
                from: 'cni',
                to: 'agent',
                label: 'IP et statut',
              },
              {
                from: 'cni',
                to: 'vxlan',
                label: 'réseau multi-nœuds',
              },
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
            'L’application Angular s’authentifie auprès de PocketBase et conserve son jeton dans localStorage. Ses services lisent et modifient les cours, matières et publications via l’API PocketBase. L’image Docker sert les fichiers compilés avec Caddy; PocketBase tourne séparément.',
          diagram: {
            summary:
              'Le client Angular s’authentifie auprès de PocketBase puis effectue les opérations du forum avec son jeton; un conteneur Caddy distinct sert les fichiers statiques.',
            groups: [
              {
                id: 'browser',
                title: 'Navigateur',
                nodes: [
                  {
                    id: 'user',
                    title: 'Utilisateur',
                    detail: 'Connexion et forum',
                  },
                  {
                    id: 'local',
                    title: 'localStorage',
                    detail: 'Jeton et identifiant',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Angular SPA',
                nodes: [
                  {
                    id: 'auth',
                    title: 'Formulaire de connexion',
                    detail: 'Auth PocketBase',
                  },
                  {
                    id: 'views',
                    title: 'Vues et services',
                    detail: 'Cours, matières, posts',
                  },
                ],
              },
              {
                id: 'backend',
                title: 'PocketBase',
                nodes: [
                  {
                    id: 'users',
                    title: 'Collection users',
                    detail: 'Authentification',
                  },
                  {
                    id: 'api',
                    title: 'API PocketBase',
                    detail: 'CRUD des collections',
                  },
                ],
              },
              {
                id: 'records',
                title: 'Relations',
                nodes: [
                  {
                    id: 'courses',
                    title: 'Courses',
                    detail: 'Liées aux comptes',
                  },
                  {
                    id: 'subjects',
                    title: 'Subjects',
                    detail: 'Liées au cours',
                  },
                  {
                    id: 'posts',
                    title: 'Posts',
                    detail: 'Liés à la matière et auteur',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Distribution',
                nodes: [
                  {
                    id: 'build',
                    title: 'Build Angular',
                    detail: 'Fichiers navigateur',
                  },
                  {
                    id: 'caddy',
                    title: 'Caddy non-root',
                    detail: 'Image statique sur 8080',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'user',
                to: 'auth',
                label: 'se connecte',
              },
              {
                from: 'auth',
                to: 'users',
                label: 'auth-with-password',
              },
              {
                from: 'auth',
                to: 'local',
                label: 'enregistre le jeton',
              },
              {
                from: 'local',
                to: 'views',
                label: 'Authorization',
              },
              {
                from: 'views',
                to: 'api',
                label: 'requêtes CRUD',
              },
              {
                from: 'api',
                to: 'courses',
                label: 'lit et modifie',
              },
              {
                from: 'courses',
                to: 'subjects',
                label: 'relation',
              },
              {
                from: 'subjects',
                to: 'posts',
                label: 'relation',
              },
              {
                from: 'build',
                to: 'caddy',
                label: 'copie les fichiers',
              },
              {
                from: 'caddy',
                to: 'user',
                label: 'sert la SPA',
              },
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
              'Config loads the sites and protocols; each request is routed by hostname and served after its path is checked.',
            groups: [
              {
                id: 'config',
                title: 'Configuration',
                nodes: [
                  {
                    id: 'settings',
                    title: 'Config file',
                    detail: 'YAML, TOML or JSON',
                  },
                  {
                    id: 'site_root',
                    title: 'Site directories',
                    detail: 'Named host or default site',
                  },
                ],
              },
              {
                id: 'listeners',
                title: 'Protocols',
                nodes: [
                  {
                    id: 'http',
                    title: 'HTTP/1 and HTTP/2',
                    detail: 'TCP; optional TLS and mTLS',
                  },
                  {
                    id: 'http3',
                    title: 'HTTP/3',
                    detail: 'QUIC; experimental, TLS required',
                  },
                ],
              },
              {
                id: 'request',
                title: 'Request handling',
                nodes: [
                  {
                    id: 'host',
                    title: 'Site selection',
                    detail: 'Host or authority',
                  },
                  {
                    id: 'path',
                    title: 'Safe path resolution',
                    detail: 'Index, HTML and optional SPA fallback',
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
                    detail: 'Read stays inside root',
                  },
                  {
                    id: 'http_response',
                    title: 'HTTP response',
                    detail: 'MIME, status, length; HEAD has no body',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'settings',
                to: 'site_root',
                label: 'loads sites',
              },
              {
                from: 'http',
                to: 'host',
                label: 'request',
              },
              {
                from: 'http3',
                to: 'host',
                label: 'request',
              },
              {
                from: 'host',
                to: 'path',
                label: 'path',
              },
              {
                from: 'site_root',
                to: 'host',
                label: 'site rules',
              },
              {
                from: 'path',
                to: 'file',
                label: 'allowed path',
              },
              {
                from: 'file',
                to: 'http_response',
                label: 'content',
              },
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
            'The student, class-delegate and administration areas use the Axum API with role-scoped routes. PostgreSQL stores accounts and academic data; S3-compatible storage holds photos and resources. Compose and Helm run SQL migrations in separate jobs. SMTP handles account emails, and Vault supplies backend secrets.',
          diagram: {
            summary:
              'User roles use the React interface and Axum API; the API connects to PostgreSQL and object storage, while migrations and email services run in separate flows.',
            groups: [
              {
                id: 'profiles',
                title: 'Roles',
                nodes: [
                  {
                    id: 'student',
                    title: 'Student',
                    detail: 'Courses and progress',
                  },
                  {
                    id: 'delegate',
                    title: 'Class delegate',
                    detail: 'Manages assigned promotion',
                  },
                  {
                    id: 'admin',
                    title: 'Administration',
                    detail: 'Global management',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Interface',
                nodes: [
                  {
                    id: 'react',
                    title: 'React + Vite',
                    detail: 'Role-aware pages',
                  },
                  {
                    id: 'session',
                    title: 'Session',
                    detail: 'Cookie and protected routes',
                  },
                ],
              },
              {
                id: 'api',
                title: 'Axum API',
                nodes: [
                  {
                    id: 'auth',
                    title: 'Authentication',
                    detail: 'Sign-in and account',
                  },
                  {
                    id: 'academic',
                    title: 'Academic areas',
                    detail: 'Courses, homework, events',
                  },
                  {
                    id: 'admin_routes',
                    title: 'Admin routes',
                    detail: 'Users and content',
                  },
                ],
              },
              {
                id: 'storage',
                title: 'Storage',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Accounts and app data',
                  },
                  {
                    id: 's3',
                    title: 'S3 storage',
                    detail: 'Photos and resources',
                  },
                ],
              },
              {
                id: 'operations',
                title: 'Operations',
                nodes: [
                  {
                    id: 'migrations',
                    title: 'Migration job',
                    detail: 'Compose or Helm',
                  },
                  {
                    id: 'smtp',
                    title: 'SMTP',
                    detail: 'Verification and recovery',
                  },
                  {
                    id: 'vault',
                    title: 'Vault',
                    detail: 'Backend secrets',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'student',
                to: 'react',
                label: 'uses',
              },
              {
                from: 'delegate',
                to: 'react',
                label: 'manages promotion',
              },
              {
                from: 'admin',
                to: 'react',
                label: 'administers',
              },
              {
                from: 'react',
                to: 'session',
                label: 'session',
              },
              {
                from: 'session',
                to: 'auth',
                label: 'cookie',
              },
              {
                from: 'react',
                to: 'academic',
                label: '/api',
              },
              {
                from: 'react',
                to: 'admin_routes',
                label: 'role-based /api',
              },
              {
                from: 'auth',
                to: 'postgres',
                label: 'accounts',
              },
              {
                from: 'academic',
                to: 'postgres',
                label: 'data',
              },
              {
                from: 'academic',
                to: 's3',
                label: 'files',
              },
              {
                from: 'admin_routes',
                to: 'postgres',
                label: 'management',
              },
              {
                from: 'migrations',
                to: 'postgres',
                label: 'SQL schema',
              },
              {
                from: 'auth',
                to: 'smtp',
                label: 'email',
              },
              {
                from: 'vault',
                to: 'auth',
                label: 'startup secrets',
              },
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
            'HTTP routes handle accounts and the shop; gameplay uses the `/game` WebSocket. Match sessions stay in server memory, separate from account data that can be stored in PostgreSQL. The code does not define a distinct spectator role.',
          diagram: {
            summary:
              'The Phaser client uses HTTP routes for accounts and a WebSocket for gameplay; game sessions stay in memory, separate from account data.',
            groups: [
              {
                id: 'client',
                title: 'Browser',
                nodes: [
                  {
                    id: 'phaser',
                    title: 'Phaser client',
                    detail: 'Matches and actions',
                  },
                  {
                    id: 'auth_ui',
                    title: 'Account screen',
                    detail: 'Sign-in and shop',
                  },
                ],
              },
              {
                id: 'accounts',
                title: 'HTTP accounts',
                nodes: [
                  {
                    id: 'account_api',
                    title: 'Javalin routes',
                    detail: 'Auth and shop',
                  },
                  {
                    id: 'account_service',
                    title: 'AccountService',
                    detail: 'Accounts and rewards',
                  },
                ],
              },
              {
                id: 'realtime',
                title: 'WebSocket /game',
                nodes: [
                  {
                    id: 'socket',
                    title: 'SocketHandler',
                    detail: 'Game messages',
                  },
                  {
                    id: 'guard',
                    title: 'Chat guard',
                    detail: 'Validation and rate limits',
                  },
                ],
              },
              {
                id: 'game',
                title: 'Match state',
                nodes: [
                  {
                    id: 'game_service',
                    title: 'GameService',
                    detail: 'In-memory sessions',
                  },
                  {
                    id: 'player_service',
                    title: 'PlayerService',
                    detail: 'Players and visibility',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Broadcast',
                nodes: [
                  {
                    id: 'movement',
                    title: 'MovementBroadcastService',
                    detail: 'Batches movement, 66 ms',
                  },
                  {
                    id: 'broadcast',
                    title: 'BroadcastService',
                    detail: 'State, chat and bullets',
                  },
                ],
              },
              {
                id: 'persistence',
                title: 'Persistent accounts',
                nodes: [
                  {
                    id: 'postgres',
                    title: 'Optional PostgreSQL',
                    detail: 'Accounts, skins, rewards',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'phaser',
                to: 'socket',
                label: 'WebSocket actions',
              },
              {
                from: 'auth_ui',
                to: 'account_api',
                label: 'HTTP requests',
              },
              {
                from: 'account_api',
                to: 'account_service',
                label: 'authenticates',
              },
              {
                from: 'account_service',
                to: 'postgres',
                label: 'persists accounts',
              },
              {
                from: 'socket',
                to: 'game_service',
                label: 'creates and updates',
              },
              {
                from: 'socket',
                to: 'player_service',
                label: 'resolves player',
              },
              {
                from: 'socket',
                to: 'guard',
                label: 'checks chat',
              },
              {
                from: 'game_service',
                to: 'movement',
                label: 'movement updates',
              },
              {
                from: 'player_service',
                to: 'broadcast',
                label: 'visible state',
              },
              {
                from: 'movement',
                to: 'broadcast',
                label: 'batched updates',
              },
              {
                from: 'broadcast',
                to: 'phaser',
                label: 'state and events',
              },
              {
                from: 'game_service',
                to: 'account_service',
                label: 'finished match; reward',
              },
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
            'The application still prints Hello World. Tests, quality checks and Trivy scans are separate workflows from the image build. On `main`, a workflow publishes an SHA-tagged multi-architecture image; a separate release workflow can add a version tag.',
          diagram: {
            summary:
              'PR checks, image builds and releases are separate workflows; a release versions an existing SHA image already published to GHCR.',
            groups: [
              {
                id: 'source',
                title: 'Template',
                nodes: [
                  {
                    id: 'code',
                    title: 'Rust service',
                    detail: 'Hello World example',
                  },
                  {
                    id: 'tests_src',
                    title: 'Tests',
                    detail: 'Template tests',
                  },
                ],
              },
              {
                id: 'pr_checks',
                title: 'PR and schedule',
                nodes: [
                  {
                    id: 'tests',
                    title: 'Cargo test',
                    detail: 'Test workflow',
                  },
                  {
                    id: 'quality',
                    title: 'Quality',
                    detail: 'Format and lint',
                  },
                  {
                    id: 'trivy',
                    title: 'Trivy',
                    detail: 'Scheduled and PR scans',
                  },
                ],
              },
              {
                id: 'image',
                title: 'Image build',
                nodes: [
                  {
                    id: 'docker_build',
                    title: 'Multi-arch build',
                    detail: 'amd64 and arm64',
                  },
                  {
                    id: 'pr_image',
                    title: 'Pull request',
                    detail: 'Build without publishing',
                  },
                  {
                    id: 'main_image',
                    title: 'Push to main',
                    detail: 'Publish SHA to GHCR',
                  },
                ],
              },
              {
                id: 'registry',
                title: 'Registry',
                nodes: [
                  {
                    id: 'ghcr_arch',
                    title: 'Per-arch images',
                    detail: 'OCI',
                  },
                  {
                    id: 'manifest',
                    title: 'Multi-arch manifest',
                    detail: 'SHA tag on main',
                  },
                ],
              },
              {
                id: 'release',
                title: 'Version tag',
                nodes: [
                  {
                    id: 'semver',
                    title: 'SemVer validation',
                    detail: 'v* tag or manual run',
                  },
                  {
                    id: 'release_image',
                    title: 'Image alias',
                    detail: 'Checks SHA in GHCR',
                  },
                  {
                    id: 'github_release',
                    title: 'GitHub Release',
                    detail: 'Configured workflow',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'code',
                to: 'tests',
                label: 'source',
              },
              {
                from: 'tests_src',
                to: 'tests',
                label: 'runs',
              },
              {
                from: 'code',
                to: 'quality',
                label: 'source',
              },
              {
                from: 'code',
                to: 'trivy',
                label: 'source',
              },
              {
                from: 'code',
                to: 'docker_build',
                label: 'Dockerfile',
              },
              {
                from: 'docker_build',
                to: 'pr_image',
                label: 'PR: no push',
              },
              {
                from: 'docker_build',
                to: 'ghcr_arch',
                label: 'main only',
              },
              {
                from: 'ghcr_arch',
                to: 'manifest',
                label: 'merges architectures',
              },
              {
                from: 'manifest',
                to: 'semver',
                label: 'existing SHA image',
              },
              {
                from: 'semver',
                to: 'release_image',
                label: 'validates version',
              },
              {
                from: 'release_image',
                to: 'github_release',
                label: 'creates release',
              },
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
              'The browser resolves a localized route, loads content and renders the page; metadata and SEO files complement each view, while CI builds static files.',
            groups: [
              {
                id: 'entry',
                title: 'Web entry',
                nodes: [
                  {
                    id: 'url',
                    title: 'URL',
                    detail: 'French or English route',
                  },
                  {
                    id: 'shell',
                    title: 'index.html',
                    detail: 'Static shell',
                  },
                ],
              },
              {
                id: 'routing',
                title: 'Application',
                nodes: [
                  {
                    id: 'router',
                    title: 'TanStack Router',
                    detail: 'Profile, projects, contact',
                  },
                  {
                    id: 'i18n',
                    title: 'I18nProvider',
                    detail: 'French and English catalogs',
                  },
                ],
              },
              {
                id: 'render',
                title: 'Rendering',
                nodes: [
                  {
                    id: 'page',
                    title: 'React page',
                    detail: 'Sections and shared components',
                  },
                  {
                    id: 'layout',
                    title: 'Layout',
                    detail: 'Navigation, footer, theme',
                  },
                ],
              },
              {
                id: 'behavior',
                title: 'Interactions',
                nodes: [
                  {
                    id: 'theme',
                    title: 'Theme',
                    detail: 'Local or system preference',
                  },
                  {
                    id: 'motion',
                    title: 'GSAP',
                    detail: 'Scroll and reveals; reduced when requested',
                  },
                ],
              },
              {
                id: 'metadata',
                title: 'Search metadata',
                nodes: [
                  {
                    id: 'head',
                    title: 'Page metadata',
                    detail: 'Canonical and hreflang',
                  },
                  {
                    id: 'public_seo',
                    title: 'Public files',
                    detail: 'robots, sitemap and llms.txt',
                  },
                ],
              },
              {
                id: 'ci',
                title: 'CI',
                nodes: [
                  {
                    id: 'quality',
                    title: 'Lint and format',
                    detail: 'GitHub Actions',
                  },
                  {
                    id: 'build',
                    title: 'Build',
                    detail: 'TypeScript and Vite; dist artifact',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'url',
                to: 'router',
                label: 'resolves',
              },
              {
                from: 'shell',
                to: 'router',
                label: 'mounts React',
              },
              {
                from: 'router',
                to: 'i18n',
                label: 'locale',
              },
              {
                from: 'i18n',
                to: 'page',
                label: 'copy and data',
              },
              {
                from: 'page',
                to: 'layout',
                label: 'renders inside',
              },
              {
                from: 'layout',
                to: 'theme',
                label: 'applies',
              },
              {
                from: 'layout',
                to: 'motion',
                label: 'motion preferences',
              },
              {
                from: 'router',
                to: 'head',
                label: 'current route',
              },
              {
                from: 'head',
                to: 'public_seo',
                label: 'complements',
              },
              {
                from: 'quality',
                to: 'build',
                label: 'separate workflows',
              },
              {
                from: 'build',
                to: 'shell',
                label: 'generates dist',
              },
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
              'The React frontend calls Fastify and its Zod validation; Kysely builds PostgreSQL queries. The portfolio also describes local and Kubernetes paths.',
            groups: [
              {
                id: 'users',
                title: 'Users',
                nodes: [
                  {
                    id: 'user',
                    title: 'Members',
                    detail: 'Collaboration use cases',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Frontend',
                nodes: [
                  {
                    id: 'react',
                    title: 'React',
                    detail: 'Web interface',
                  },
                ],
              },
              {
                id: 'api',
                title: 'API',
                nodes: [
                  {
                    id: 'fastify',
                    title: 'Fastify',
                    detail: 'HTTP routes',
                  },
                  {
                    id: 'zod',
                    title: 'Zod',
                    detail: 'Input validation',
                  },
                ],
              },
              {
                id: 'database',
                title: 'Data',
                nodes: [
                  {
                    id: 'kysely',
                    title: 'Kysely',
                    detail: 'Typed SQL queries',
                  },
                  {
                    id: 'postgres',
                    title: 'PostgreSQL',
                    detail: 'Shared data',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Described execution',
                nodes: [
                  {
                    id: 'compose',
                    title: 'Docker Compose',
                    detail: 'Local startup',
                  },
                  {
                    id: 'helm',
                    title: 'Helm chart',
                    detail: 'Cluster configuration',
                  },
                  {
                    id: 'argocd',
                    title: 'Argo CD',
                    detail: 'Kubernetes sync',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'user',
                to: 'react',
                label: 'uses',
              },
              {
                from: 'react',
                to: 'fastify',
                label: 'API requests',
              },
              {
                from: 'fastify',
                to: 'zod',
                label: 'validates',
              },
              {
                from: 'zod',
                to: 'kysely',
                label: 'accepted input',
              },
              {
                from: 'kysely',
                to: 'postgres',
                label: 'SQL',
              },
              {
                from: 'compose',
                to: 'react',
                label: 'runs locally',
              },
              {
                from: 'helm',
                to: 'argocd',
                label: 'describes delivery',
              },
              {
                from: 'argocd',
                to: 'fastify',
                label: 'deploys on Kubernetes',
              },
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
              'The CLI validates a local pipeline, builds a DAG and runs its blocks; analyze is a separate command, and channels connect steps.',
            groups: [
              {
                id: 'cli',
                title: 'CLI',
                nodes: [
                  {
                    id: 'init',
                    title: 'init',
                    detail: 'Creates starter YAML',
                  },
                  {
                    id: 'validate',
                    title: 'validate',
                    detail: 'Checks a pipeline',
                  },
                  {
                    id: 'run',
                    title: 'run',
                    detail: 'Runs the pipeline',
                  },
                  {
                    id: 'analyze',
                    title: 'analyze',
                    detail: 'Separate optional path',
                  },
                ],
              },
              {
                id: 'inputs',
                title: 'Local inputs',
                nodes: [
                  {
                    id: 'yaml',
                    title: 'Pipeline YAML',
                    detail: 'Blocks, links and variables',
                  },
                  {
                    id: 'media',
                    title: 'Media',
                    detail: 'Local video or image folder',
                  },
                ],
              },
              {
                id: 'plan',
                title: 'Validation and plan',
                nodes: [
                  {
                    id: 'validator',
                    title: 'Validator',
                    detail: 'Fields, blocks and references',
                  },
                  {
                    id: 'dag',
                    title: 'DAG',
                    detail: 'Dependencies and topological order',
                  },
                ],
              },
              {
                id: 'execution',
                title: 'Execution',
                nodes: [
                  {
                    id: 'scheduler',
                    title: 'Scheduler',
                    detail: 'Independent steps',
                  },
                  {
                    id: 'matrix',
                    title: 'Matrix',
                    detail: 'Pipeline variants',
                  },
                  {
                    id: 'state',
                    title: 'RunContext and cache',
                    detail: 'State and reruns',
                  },
                ],
              },
              {
                id: 'blocks',
                title: 'Media blocks',
                nodes: [
                  {
                    id: 'ffmpeg',
                    title: 'Media processing',
                    detail: 'FFmpeg via imageio-ffmpeg',
                  },
                  {
                    id: 'whisper',
                    title: 'Transcription',
                    detail: 'Local faster-whisper',
                  },
                  {
                    id: 'channels',
                    title: 'Channels',
                    detail: 'Emitted and consumed values',
                  },
                ],
              },
              {
                id: 'outputs',
                title: 'Local outputs',
                nodes: [
                  {
                    id: 'artifacts',
                    title: 'Rendered media',
                    detail: 'Output directory',
                  },
                  {
                    id: 'checkpoints',
                    title: 'Intermediate state',
                    detail: '.lemontage',
                  },
                  {
                    id: 'vso',
                    title: 'VSO analysis',
                    detail: 'Optional JSON manifest',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'init',
                to: 'yaml',
                label: 'generates',
              },
              {
                from: 'yaml',
                to: 'validator',
                label: 'loads',
              },
              {
                from: 'media',
                to: 'validator',
                label: 'referenced by',
              },
              {
                from: 'validate',
                to: 'validator',
                label: 'checks',
              },
              {
                from: 'run',
                to: 'validator',
                label: 'validates before execution',
              },
              {
                from: 'validator',
                to: 'dag',
                label: 'builds',
              },
              {
                from: 'run',
                to: 'dag',
                label: 'runs',
              },
              {
                from: 'dag',
                to: 'scheduler',
                label: 'plan',
              },
              {
                from: 'scheduler',
                to: 'matrix',
                label: 'expands',
              },
              {
                from: 'matrix',
                to: 'channels',
                label: 'feeds',
              },
              {
                from: 'channels',
                to: 'ffmpeg',
                label: 'inputs',
              },
              {
                from: 'channels',
                to: 'whisper',
                label: 'audio',
              },
              {
                from: 'ffmpeg',
                to: 'artifacts',
                label: 'renders',
              },
              {
                from: 'whisper',
                to: 'artifacts',
                label: 'text',
              },
              {
                from: 'scheduler',
                to: 'state',
                label: 'stores',
              },
              {
                from: 'state',
                to: 'checkpoints',
                label: 'checkpoint',
              },
              {
                from: 'analyze',
                to: 'vso',
                label: 'optionally produces',
              },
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
              'The 3D campus links exploration to points of interest and player progress; PeerJS provides signaling for an optional WebRTC multiplayer path.',
            groups: [
              {
                id: 'browser',
                title: 'Browser',
                nodes: [
                  {
                    id: 'react',
                    title: 'React + Vite',
                    detail: 'Web application',
                  },
                ],
              },
              {
                id: 'world',
                title: '3D campus',
                nodes: [
                  {
                    id: 'scene',
                    title: 'React Three Fiber',
                    detail: 'Three.js scene',
                  },
                  {
                    id: 'player',
                    title: 'Player',
                    detail: 'Movement and camera',
                  },
                ],
              },
              {
                id: 'poi',
                title: 'Points of interest',
                nodes: [
                  {
                    id: 'quiz',
                    title: 'Quizzes',
                    detail: 'Answers and goals',
                  },
                  {
                    id: 'facts',
                    title: 'Content',
                    detail: 'Facts and videos',
                  },
                  {
                    id: 'chatbot',
                    title: 'Gemini chatbot',
                    detail: 'Optional; API key required',
                  },
                ],
              },
              {
                id: 'progress',
                title: 'Progress',
                nodes: [
                  {
                    id: 'quests',
                    title: 'Quests and XP',
                    detail: 'Completed challenges',
                  },
                  {
                    id: 'badges',
                    title: 'Level and badges',
                    detail: 'Player progress',
                  },
                  {
                    id: 'local',
                    title: 'localStorage',
                    detail: 'Browser save',
                  },
                ],
              },
              {
                id: 'multiplayer',
                title: 'Optional multiplayer',
                nodes: [
                  {
                    id: 'peerjs',
                    title: 'PeerJS',
                    detail: 'Signaling',
                  },
                  {
                    id: 'webrtc',
                    title: 'WebRTC',
                    detail: 'Positions and rotations',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'react',
                to: 'scene',
                label: 'renders',
              },
              {
                from: 'scene',
                to: 'player',
                label: 'controls',
              },
              {
                from: 'player',
                to: 'quiz',
                label: 'opens a POI',
              },
              {
                from: 'player',
                to: 'facts',
                label: 'opens a POI',
              },
              {
                from: 'player',
                to: 'chatbot',
                label: 'opens when configured',
              },
              {
                from: 'quiz',
                to: 'quests',
                label: 'completes',
              },
              {
                from: 'facts',
                to: 'quests',
                label: 'discovery',
              },
              {
                from: 'quests',
                to: 'badges',
                label: 'advances',
              },
              {
                from: 'badges',
                to: 'local',
                label: 'saves',
              },
              {
                from: 'peerjs',
                to: 'webrtc',
                label: 'establishes connection',
              },
              {
                from: 'webrtc',
                to: 'scene',
                label: 'syncs players',
              },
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
            'The barectl CLI calls a Protobuf-defined gRPC API. The API sends workloads to the scheduler, which assigns them to agents; agents then communicate with containerd. The repository is still early-stage and not production-ready. Its CNI is integrated with the agent and has multi-node network integration coverage.',
          diagram: {
            summary:
              'barectl controls the API; the scheduler assigns pods, the agent calls containerd and the CNI configures networking. The project is early-stage and not production-ready.',
            groups: [
              {
                id: 'operator',
                title: 'Operator',
                nodes: [
                  {
                    id: 'barectl',
                    title: 'barectl',
                    detail: 'YAML, pod and node commands',
                  },
                ],
              },
              {
                id: 'control',
                title: 'Control plane',
                nodes: [
                  {
                    id: 'api',
                    title: 'gRPC API',
                    detail: 'Validation and Protobuf',
                  },
                  {
                    id: 'scheduler',
                    title: 'Scheduler',
                    detail: 'Chooses a ready node',
                  },
                ],
              },
              {
                id: 'state',
                title: 'State',
                nodes: [
                  {
                    id: 'etcd',
                    title: 'etcd',
                    detail: 'Persistent store',
                  },
                  {
                    id: 'memory',
                    title: 'Memory',
                    detail: 'Development and test mode',
                  },
                ],
              },
              {
                id: 'worker',
                title: 'Node',
                nodes: [
                  {
                    id: 'agent',
                    title: 'Agent',
                    detail: 'Registers and tracks node',
                  },
                  {
                    id: 'kubelet',
                    title: 'Local manager',
                    detail: 'Workload lifecycle',
                  },
                  {
                    id: 'containerd',
                    title: 'containerd',
                    detail: 'OCI containers',
                  },
                ],
              },
              {
                id: 'network',
                title: 'Networking',
                nodes: [
                  {
                    id: 'cni',
                    title: 'barenetes-cni',
                    detail: 'Bridge, IP and ports',
                  },
                  {
                    id: 'vxlan',
                    title: 'VXLAN',
                    detail: 'Multi-node network',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'barectl',
                to: 'api',
                label: 'gRPC with mTLS',
              },
              {
                from: 'api',
                to: 'scheduler',
                label: 'watches pods and nodes',
              },
              {
                from: 'scheduler',
                to: 'api',
                label: 'assignment',
              },
              {
                from: 'api',
                to: 'etcd',
                label: 'persistent state',
              },
              {
                from: 'api',
                to: 'memory',
                label: 'dev/test alternative',
              },
              {
                from: 'api',
                to: 'agent',
                label: 'desired state',
              },
              {
                from: 'scheduler',
                to: 'agent',
                label: 'assigned pod',
              },
              {
                from: 'agent',
                to: 'kubelet',
                label: 'runs',
              },
              {
                from: 'kubelet',
                to: 'containerd',
                label: 'OCI lifecycle',
              },
              {
                from: 'agent',
                to: 'cni',
                label: 'Unix socket gRPC',
              },
              {
                from: 'cni',
                to: 'agent',
                label: 'IP and status',
              },
              {
                from: 'cni',
                to: 'vxlan',
                label: 'multi-node network',
              },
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
              'The Angular client authenticates with PocketBase, then performs forum operations using its token; a separate Caddy container serves static files.',
            groups: [
              {
                id: 'browser',
                title: 'Browser',
                nodes: [
                  {
                    id: 'user',
                    title: 'User',
                    detail: 'Sign-in and forum',
                  },
                  {
                    id: 'local',
                    title: 'localStorage',
                    detail: 'Token and user ID',
                  },
                ],
              },
              {
                id: 'frontend',
                title: 'Angular SPA',
                nodes: [
                  {
                    id: 'auth',
                    title: 'Sign-in form',
                    detail: 'PocketBase auth',
                  },
                  {
                    id: 'views',
                    title: 'Views and services',
                    detail: 'Courses, subjects, posts',
                  },
                ],
              },
              {
                id: 'backend',
                title: 'PocketBase',
                nodes: [
                  {
                    id: 'users',
                    title: 'users collection',
                    detail: 'Authentication',
                  },
                  {
                    id: 'api',
                    title: 'PocketBase API',
                    detail: 'Collection CRUD',
                  },
                ],
              },
              {
                id: 'records',
                title: 'Relations',
                nodes: [
                  {
                    id: 'courses',
                    title: 'Courses',
                    detail: 'Linked to users',
                  },
                  {
                    id: 'subjects',
                    title: 'Subjects',
                    detail: 'Linked to course',
                  },
                  {
                    id: 'posts',
                    title: 'Posts',
                    detail: 'Linked to subject and author',
                  },
                ],
              },
              {
                id: 'delivery',
                title: 'Delivery',
                nodes: [
                  {
                    id: 'build',
                    title: 'Angular build',
                    detail: 'Browser files',
                  },
                  {
                    id: 'caddy',
                    title: 'Non-root Caddy',
                    detail: 'Static image on 8080',
                  },
                ],
              },
            ],
            edges: [
              {
                from: 'user',
                to: 'auth',
                label: 'signs in',
              },
              {
                from: 'auth',
                to: 'users',
                label: 'auth-with-password',
              },
              {
                from: 'auth',
                to: 'local',
                label: 'stores token',
              },
              {
                from: 'local',
                to: 'views',
                label: 'Authorization',
              },
              {
                from: 'views',
                to: 'api',
                label: 'CRUD requests',
              },
              {
                from: 'api',
                to: 'courses',
                label: 'reads and writes',
              },
              {
                from: 'courses',
                to: 'subjects',
                label: 'relation',
              },
              {
                from: 'subjects',
                to: 'posts',
                label: 'relation',
              },
              {
                from: 'build',
                to: 'caddy',
                label: 'copies files',
              },
              {
                from: 'caddy',
                to: 'user',
                label: 'serves SPA',
              },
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
