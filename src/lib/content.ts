export const site = {
  name: "Véronique Kaba",
  tagline: "Magnétiseuse & énergéticienne · Coupeuse de feu",
  profession: "Thérapeute magnétiseuse & énergéticienne",
  /** URL canonique de production (sert de base aux métadonnées et au sitemap) */
  url: "https://veronique-kaba.fr",
  location: "Longwy et alentours (15 km)",
  locationDetail:
    "Séances en présentiel dans un rayon de 15 km autour de Longwy, et partout à distance (visio).",
  phone: "07 71 17 67 27",
  phoneHref: "tel:+33771176727",
  phoneInternational: "+33771176727",
  /** Lien WhatsApp « click-to-chat » (même numéro) */
  whatsapp: "https://wa.me/33771176727",
  siret: "98027438500015",
  /** Adresse réellement relevée par Véronique (boîte Gmail active). */
  email: "Eyaelle54350@gmail.com",
  practiceSince: 2015,
  trainedSince: 2012,
  /** Données de localisation pour le référencement local (Schema.org / GBP) */
  geo: {
    streetAddress: "41 rue du Général Pershing",
    addressLocality: "Longwy",
    postalCode: "54400",
    addressRegion: "Grand Est",
    addressCountry: "FR",
    latitude: 49.5217,
    longitude: 5.7608,
    /** Rayon de la zone desservie en présentiel (mètres) */
    serviceRadiusMeters: 15000,
  },
  social: {
    facebook: "https://www.facebook.com/vero.kaba",
    instagram: "https://www.instagram.com/vero.kaba",
  },
  /**
   * Horaires réels, relevés sur la fiche Google Business Profile le 11/09/2026.
   * Doivent rester identiques à ceux de la fiche : une divergence site/fiche est
   * un signal négatif pour le référencement local.
   */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "18:00" },
    { days: ["Friday"], opens: "09:00", closes: "16:30" },
    { days: ["Saturday"], opens: "10:00", closes: "16:00" },
    // Dimanche fermé — un jour non déclaré est interprété comme fermé.
  ],
  /** Fiche Google (avis publics — toujours à jour) */
  googleProfile: "https://www.google.com/search?kgmid=/g/11q4yzvyhn",
  seoKeywords: [
    "magnétiseuse Longwy",
    "magnétiseur Longwy",
    "soin énergétique Longwy",
    "coupeuse de feu Longwy",
    "magnétiseur à distance",
    "énergéticien Longwy",
  ],
} as const;

/** Questions fréquentes — alimente la section FAQ et le balisage FAQPage */
export const faqs = [
  {
    question: "Le magnétisme, comment ça fonctionne ?",
    answer:
      "Le magnétisme consiste à transmettre de l'énergie pour relancer la circulation énergétique du corps et l'aider à retrouver son équilibre. Il soulage de nombreuses douleurs physiques et tensions émotionnelles. C'est une approche complémentaire qui ne remplace jamais un suivi médical.",
  },
  {
    question: "Un soin énergétique à distance est-il aussi efficace qu'en présentiel ?",
    answer:
      "Oui. Le soin à distance (en visio) repose sur les mêmes principes que le présentiel : l'énergie n'est pas limitée par la distance. De nombreuses personnes ressentent les mêmes bienfaits, où qu'elles se trouvent.",
  },
  {
    question: "Combien de séances faut-il prévoir ?",
    answer:
      "Cela dépend de votre situation. Certaines personnes ressentent un mieux-être dès la première séance, d'autres ont besoin de plusieurs rendez-vous. Nous en parlons ensemble lors de l'échange préalable.",
  },
  {
    question: "Où se déroulent les séances en présentiel ?",
    answer:
      "Les séances en présentiel ont lieu dans un rayon de 15 km autour de Longwy (54400). Pour les personnes plus éloignées, le soin à distance en visio est proposé partout.",
  },
  {
    question: "Combien coûte une séance et combien de temps dure-t-elle ?",
    answer:
      "Une séance de soin coûte 60 € et dure environ 40 minutes, en présentiel ou en visio. La formation existe en deux niveaux : le Niveau 1 est un format court de 2 h, le Niveau 2 (plus long) est en préparation.",
  },
  {
    question: "Le magnétisme remplace-t-il un traitement médical ?",
    answer:
      "Non. Les soins énergétiques complètent un suivi médical mais ne remplacent jamais un avis ou un traitement professionnel de santé. La démarche dialogue avec la médecine conventionnelle.",
  },
] as const;

/** Infos communes à toutes les séances de soin */
export const sessionInfo = {
  price: 60,
  duration: "environ 40 min",
  modes: "En visio ou en présentiel",
  flow: [
    "Un rendez-vous pour échanger autour de votre problématique",
    "Le soin en position assise ou allongée, dans un moment de détente",
  ],
  disclaimer:
    "Les soins énergétiques complètent un suivi médical : ils ne remplacent jamais un avis professionnel de santé.",
} as const;

export const about = {
  journey: `Après des ennuis de santé que la médecine classique n'avait pas réussi à soulager, un magnétiseur m'a aidée à me défaire durablement de douleurs névralgiques. Au fil des années, j'ai rencontré d'autres soignants (soins énergétiques, reiki…) et je me suis formée en 2012. J'exerce en tant que magnétiseuse et énergéticienne depuis 2015.`,
  approach:
    "Mon approche vise à libérer les tensions et à apaiser le corps. En favorisant une détente profonde, je soulage les douleurs physiques liées au stress pour retrouver un meilleur équilibre au quotidien.",
  values: [
    {
      title: "Écoute attentive",
      text: "Comprendre vos besoins avant d'agir : chaque séance est personnalisée selon mon ressenti et ce dont vous avez besoin.",
    },
    {
      title: "Bienveillance",
      text: "Un espace de confiance où vous pouvez vous confier sur votre santé en toute sérénité.",
    },
    {
      title: "Vitalité retrouvée",
      text: "Rétablir autant que possible un équilibre physique pour retrouver durablement votre énergie au quotidien.",
    },
  ],
  professionalTone:
    "Dans une démarche holistique, je veille à ce que vous ressentiez du professionnalisme et une approche qui dialogue avec la médecine conventionnelle, pour que vous vous sentiez à l'aise en parlant de votre santé.",
  searcher:
    "Je suis d'une nature « chercheuse » : j'écoute des conférences de guérisseurs et chamans, je me forme à de nouvelles techniques qui m'apportent du bien-être, puis je les propose lorsqu'elles peuvent vous servir.",
  formerEducator:
    "Éducatrice de métier, j'accompagne aussi les enfants, pour des ennuis physiques ou un soutien émotionnel léger (accompagnement bienveillant, pas de psychiatrie).",
  notMedium:
    "Je ne tire pas les cartes et ne suis pas médium : ce sont d'autres métiers. Mon accompagnement repose sur le magnétisme, les soins énergétiques et des pratiques que je maîtrise et forme.",
} as const;

/** Les trois soins regroupés sur une page */
export const careTypes = [
  {
    id: "magnetisme",
    title: "Magnétisme",
    emoji: "✨",
    description:
      "Le magnétisme soulage les douleurs physiques et émotionnelles en insufflant une nouvelle énergie. Je relance la circulation énergétique du corps pour l'aider à retrouver son fonctionnement optimal.",
    forWho: [
      "Douleurs articulaires (sportifs)",
      "Inflammations : migraine, entorse, troubles digestifs…",
      "Stress, burn-out, tensions émotionnelles",
    ],
  },
  {
    id: "energetique",
    title: "Soin énergétique",
    emoji: "🌟",
    description:
      "Harmoniser les systèmes nerveux et émotionnels pour rétablir l'équilibre. Chaque séance est unique : j'adapte le soin à ce que votre corps exprime ce jour-là.",
    forWho: [
      "Fatigue, manque de vitalité",
      "Blocages émotionnels",
      "Besoin de recentrage et de lâcher-prise",
    ],
  },
  {
    id: "coupe-feu",
    title: "Coupeuse de feu",
    emoji: "🔥",
    description:
      "Intervention sur les brûlures et sensations de chaleur localisées. Une pratique complémentaire, en lien avec le magnétisme, pour apaiser rapidement l'inconfort.",
    forWho: ["Brûlures légères", "Sensation de chaleur ou d'inflammation localisée"],
  },
] as const;

export const careMetaphors = [
  {
    title: "La batterie déchargée",
    text: "Comme un téléphone à plat, votre corps peut manquer d'énergie : le soin aide à « recharger » ce qui s'est épuisé.",
  },
  {
    title: "L'évier qui peine à s'évacuer",
    text: "Quand l'énergie circule mal, tout s'accumule. L'objectif est de relancer un flux plus fluide, plus naturel.",
  },
] as const;

export const clientele = {
  summary: "Enfants, adultes, seniors, sportifs, personnes en surcharge émotionnelle, familles.",
  sportifs:
    "Beaucoup de sportifs me consultent : j'ai développé un accompagnement type coaching énergétique (blessures, appréhension de reprendre le sport, blocages liés à l'échec ou à la performance).",
  repartition: "Environ 60 % de demandes pour des douleurs physiques, 40 % pour l'émotionnel.",
} as const;

export const soulRetrieval = {
  title: "Recouvrement d'âme",
  emoji: "🥁",
  subtitle: "Soin au tambour, une pratique récemment intégrée à mon accompagnement",
  description:
    "Le recouvrement d'âme est un soin profond, accompagné au tambour, qui vise à retrouver des parts de vous-même laissées en chemin après des chocs, fatigue intense ou périodes de grande tension. C'est une démarche douce, respectueuse, loin de toute voyance.",
  points: [
    "Séance personnalisée, en présentiel ou à distance selon votre situation",
    "Accompagnement au tambour pour favoriser un ancrage et un apaisement profonds",
    "Idéal si vous vous sentez « incomplet·e », épuisé·e ou déconnecté·e de vous-même",
  ],
  note: "Tarif et durée selon votre besoin : échangeons lors d'un premier contact.",
  /** Déroulé d'une séance — structure la page en sections H2 (SEO + lisibilité) */
  flow: [
    "Un premier échange, par téléphone ou en visio, pour comprendre votre situation et répondre à vos questions. Rien ne commence avant que vous vous sentiez à l'aise.",
    "Le soin lui-même, en position assise ou allongée, accompagné au tambour. Vous n'avez rien à faire : vous vous laissez porter.",
    "Un temps d'échange après la séance, pour mettre des mots sur ce que vous avez ressenti et envisager la suite si besoin.",
  ],
  /** À qui ce soin s'adresse */
  forWhom: [
    "Après un choc, un deuil ou une rupture qui a laissé une trace durable",
    "En cas de fatigue profonde qui ne cède pas au repos",
    "Quand vous vous sentez « à côté de vous-même », déconnecté·e de vos élans",
    "Après une longue période de tension ou de suradaptation",
  ],
} as const;

/**
 * Éléments communs aux deux niveaux de formation (affichés une fois sur la page).
 */
export const formationShared = {
  quote: "Tout le monde peut magnétiser, il suffit d'apprendre à ressentir !",

  /** Déroulé — rassure sur le format */
  flow: [
    {
      title: "Un échange avant de vous inscrire",
      text: "On se parle d'abord, pour vérifier que la formation correspond à ce que vous cherchez. Personne ne s'inscrit à l'aveugle.",
    },
    {
      title: "La formation, en visio ou en présentiel",
      text: "Théorie courte, pratique longue. Vous manipulez dès les premières minutes : le ressenti s'apprend par l'expérience, pas par les diapositives.",
    },
    {
      title: "L'espace membre, ensuite",
      text: "Vos vidéos restent accessibles dans l'espace membre : de courtes vidéos qui s'enchaînent pour revoir la formation à votre rythme, autant de fois que vous le souhaitez.",
    },
  ],

  /** Pourquoi avec Véronique — signaux E-E-A-T */
  why: [
    "Formée en 2012, en exercice depuis 2015 : la formation sort d'une pratique quotidienne, pas d'un manuel",
    "Éducatrice de métier : transmettre est mon premier savoir-faire",
    "Des mots simples, jamais de jargon mystérieux ni de promesses magiques",
    "Une pratique qui dialogue avec la médecine conventionnelle et connaît ses limites",
  ],
} as const;

/**
 * Deux niveaux de formation, chacun avec sa liste de leçons vidéo. L'accès à
 * l'espace élève se fait avec un mot de passe commun par niveau (voir
 * src/lib/auth.ts et les variables FORMATION_*_PASSWORD).
 *
 * Les leçons sont de courtes vidéos qui s'enchaînent : `video: null` affiche un
 * état « bientôt disponible » tant que Véronique n'a pas fourni la vidéo.
 * Chaque vidéo accepte 3 formats — { type: "youtube" | "vimeo" | "mp4", src }.
 *   - youtube : `src` = identifiant de la vidéo (ex "dQw4w9WgXcQ")
 *   - vimeo   : `src` = identifiant numérique (ex "76979871")
 *   - mp4     : `src` = URL du fichier (ex "/videos/lecon-1.mp4")
 *
 * ⚠️ Prix et durées à confirmer par Véronique (placeholders).
 */
export const formations = [
  {
    id: "niveau-1",
    level: 1,
    title: "Magnétisme, niveau 1",
    shortTitle: "Niveau 1",
    emoji: "🌱",
    price: 70, // À CONFIRMER — ancien tarif ½ journée, désormais format 2 h
    duration: "2 h",
    format: "En visio ou en présentiel (15 km autour de Longwy)",
    tagline: "Réveiller et ressentir son magnétisme",
    serviceId: "formation-niveau-1",
    stripePriceEnv: "STRIPE_PRICE_FORMATION_N1",
    promise:
      "En 2 heures, repartez avec un ressenti concret entre vos mains et les bases d'un soin que vous saurez dérouler seul·e.",
    description:
      "Découvrez votre capacité à magnétiser et à pratiquer un soin énergétique. Apprenez à ressentir votre magnétisme et vos centres bio-énergétiques, avec des explications claires et accessibles, sans jargon mystérieux.",
    details: [
      "Techniques énergétiques & magnétisme moderne, ancré dans le quotidien",
      "Confiance pour démarrer un soin en solo",
      "Accès à l'espace membre (vidéos) après inscription",
      "Format court de 2 h, en visio ou en présentiel",
    ],
    prerequisites: "Aucun prérequis. Ni diplôme, ni expérience, ni « don » préalable.",
    /**
     * Support de cours PDF, réservé à l'espace du niveau. Le fichier est stocké
     * dans `private/formation/` et servi uniquement par l'API authentifiée
     * `/api/formation/niveau-1/support` (jamais par une URL publique).
     */
    supportDoc: {
      title: "Fiche récap à imprimer (PDF)",
      description:
        "Les essentiels de la formation sur une fiche, à garder sous la main et à imprimer. Le contenu détaillé est dans les leçons ci-dessous.",
      filename: "magnetisme-niveau-1.pdf",
    },
    forWhom: [
      {
        emoji: "🌱",
        title: "Vous partez de zéro",
        text: "Aucun prérequis, aucune expérience demandée. La formation commence par le tout premier ressenti dans les paumes.",
      },
      {
        emoji: "💫",
        title: "Vous ressentez déjà « quelque chose »",
        text: "Des mains qui chauffent, des intuitions physiques : vous voulez comprendre ce qui se passe et en faire quelque chose de structuré.",
      },
      {
        emoji: "🤲",
        title: "Vous accompagnez déjà des personnes",
        text: "Soignant·e, masseur·se, thérapeute : ajoutez une corde énergétique à votre pratique existante.",
      },
      {
        emoji: "🏡",
        title: "Vous voulez soulager vos proches",
        text: "Apprendre pour votre entourage (un enfant, un conjoint, un parent), sans viser une activité professionnelle.",
      },
    ],
    outcomes: [
      "Percevoir votre magnétisme dans vos mains et savoir le relancer quand il s'estompe",
      "Repérer les centres bio-énergétiques et faire un scan avant d'intervenir",
      "Dérouler une séance complète du début à la fin, avec une fermeture énergétique propre",
      "Vous protéger et vous nettoyer après un soin : l'hygiène de pratique qu'on oublie souvent d'enseigner",
      "Savoir ce que vous ne devez pas faire : les limites, les cas à renvoyer vers un médecin",
    ],
    /**
     * Leçons de la formation. Chaque leçon a un emplacement vidéo (`video`) et
     * un support écrit (`body`). Tant que la vidéo n'est pas tournée, mettre
     * `video: null` : la leçon affiche « vidéo bientôt » et reste utile grâce
     * au texte. Pour publier une vidéo, remplacer `null` par
     * `{ type: "youtube" | "vimeo" | "mp4", src }` : rien d'autre à changer.
     *
     * Le texte reprend la fiche « Les Essentiels à Retenir » de Véronique et
     * sert de trame pour organiser et tourner les vidéos, leçon par leçon.
     */
    lessons: [
      {
        id: "n1-01",
        title: "Bienvenue & état d'esprit",
        duration: "à venir",
        summary: "Tour d'horizon de la formation et de l'état d'esprit à garder.",
        video: { type: "mp4", src: "/videos/bienvenue.mp4" },
        body: [
          {
            kind: "p",
            text: "Bienvenue dans ton espace. Tu y retrouves l'essentiel de la formation, que tu peux revoir à ton rythme, aussi souvent que tu le souhaites.",
          },
          {
            kind: "callout",
            tone: "info",
            title: "Si le doute s'installe",
            text: "Avant ou pendant un soin, repense à ta première expérience du magnétisme : ce que tu as senti dans le fruit, aussi bien la part positive que la part négative. Ce souvenir te rappelle que ton ressenti est bien réel.",
          },
          {
            kind: "p",
            text: "Que tu veuilles en faire ton métier ou simplement te soigner, soigner tes proches ou tes animaux, l'essentiel est ailleurs : ton chemin s'ouvrira de lui-même, à force de pratiquer, encore et encore.",
          },
          {
            kind: "callout",
            tone: "tip",
            title: "Garder la forme et de belles vibrations",
            text: "Prends quelques minutes, une à plusieurs fois par semaine, pour refaire l'exercice de la balle énergétique et faire remonter l'énergie dans tes chakras. Tu resteras ainsi protégé·e, en pleine forme et avec un taux vibratoire élevé.",
          },
        ],
      },
      {
        id: "n1-02",
        title: "La balle énergétique",
        duration: "à venir",
        summary: "Premier exercice pour activer et ressentir son magnétisme dans les paumes.",
        video: null,
        body: [
          {
            kind: "p",
            text: "C'est le tout premier exercice, celui par lequel on commence toujours. Son but est simple : sentir ton magnétisme entre tes mains, sans jamais forcer. Il n'y a pas de bonne ni de mauvaise sensation, seulement la tienne, qui s'affine avec la pratique.",
          },
          {
            kind: "list",
            items: [
              {
                label: "Le principe",
                text: "Place tes mains l'une face à l'autre et imagine entre elles une balle remplie d'une couleur claire et douce : beige, rose ou dorée.",
              },
              {
                label: "Comment faire",
                text: "Appuie doucement dessus, comme si tu la comprimais, pour activer ton magnétisme. Reste bien concentré·e et respire profondément : ta respiration facilite l'arrivée de l'énergie et fluidifie son passage d'une main à l'autre.",
              },
              {
                label: "L'astuce",
                text: "Recommence autant de fois que tu le veux. Plus tu cherches à activer ton magnétisme, plus tu le ressens nettement avec le temps. Et surtout, amuse-toi.",
              },
              {
                label: "Le meilleur entraînement",
                text: "Entraîne-toi partout et sur tout le monde : ta famille, tes amis, tes plantes, un enfant, un animal.",
              },
            ],
          },
          {
            kind: "p",
            text: "Si tu ne sens rien les premières fois, c'est tout à fait normal. Recommence tranquillement, sans attente : le ressenti vient avec la répétition.",
          },
        ],
      },
      {
        id: "n1-03",
        title: "Nettoyer et harmoniser ses chakras",
        duration: "à venir",
        summary: "Repérer ses 7 chakras et les nettoyer, surtout avant un soin.",
        video: null,
        body: [
          {
            kind: "p",
            text: "Avant d'apprendre à soigner les autres, on apprend à prendre soin de soi. Fini le temps où les guérisseurs épuisaient toute leur énergie à soigner sans jamais se protéger. Avant chaque soin, commence toujours par te nettoyer énergétiquement : c'est la condition pour rester en forme.",
          },
          {
            kind: "p",
            text: "Installe-toi, assis·e et détendu·e, après quelques respirations. Tu sais désormais situer tes sept chakras principaux.",
          },
          {
            kind: "steps",
            items: [
              "Pose deux doigts sur ton chakra et tourne tout doucement, dans le sens des aiguilles d'une montre, en comptant jusqu'à six.",
              "Commence par le chakra racine, à la base de la colonne, puis remonte chakra après chakra de la même façon.",
              "Recommence ensuite dans l'autre sens, du chakra racine jusqu'au chakra coronal, toujours en prenant ton temps sur six temps.",
            ],
          },
          {
            kind: "callout",
            tone: "info",
            title: "Le résultat",
            text: "Tu te sens plus aligné·e, les idées plus claires et les émotions apaisées.",
          },
          {
            kind: "callout",
            tone: "tip",
            title: "Quand le pratiquer",
            text: "Dès qu'une émotion forte te traverse, en cas de fatigue, ou quand tu as besoin de t'ancrer parce que tu es « trop dans le mental ».",
          },
        ],
      },
      {
        id: "n1-04",
        title: "Dérouler une séance complète",
        duration: "à venir",
        summary: "La trame d'un soin, de l'ouverture à la fermeture énergétique.",
        video: null,
        body: [
          {
            kind: "p",
            text: "Une séance suit toujours le même fil : tu t'y prépares, tu soignes, puis tu te nettoies. C'est ce cadre qui rend le soin fluide et sûr, pour la personne accompagnée comme pour toi.",
          },
          {
            kind: "callout",
            tone: "info",
            title: "Montré en vidéo",
            text: "Le déroulé complet, de l'ouverture à la fermeture, se découvre en vidéo. En attendant, garde cette trame en tête à chaque soin.",
          },
          {
            kind: "steps",
            items: [
              "Avant tout, nettoie tes chakras.",
              "Juste avant le soin, fais ton ancrage et jette à la terre les énergies dont tu n'as pas besoin.",
              "Une fois le soin terminé, nettoie-toi à ton tour.",
            ],
          },
        ],
      },
      {
        id: "n1-05",
        title: "Ancrage, protection & nettoyage",
        duration: "à venir",
        summary: "L'ancrage, le nettoyage après un soin et les pierres de protection.",
        video: null,
        body: [
          {
            kind: "p",
            text: "Se protéger n'est pas un détail : c'est ce qui te permet de pratiquer longtemps, sans t'épuiser. Voici les gestes simples à adopter avant et après chaque soin.",
          },
          { kind: "h", text: "L'ancrage" },
          {
            kind: "p",
            text: "Assis·e, les pieds bien à plat sur le sol, prends trois grandes respirations. Tu vas appeler les esprits de la terre et les remercier :",
          },
          {
            kind: "quote",
            text: "Au nom de Je Suis qui Je Suis, je fais appel aux esprits de la terre. Chers esprits de la terre, je vous salue et vous remercie de me relier au cœur de la terre, ma mère, maintenant.",
          },
          {
            kind: "p",
            text: "Respire encore trois fois pour bien sentir ton ancrage s'installer.",
          },
          { kind: "h", text: "Se nettoyer après un soin" },
          {
            kind: "list",
            items: [
              {
                label: "L'eau",
                text: "Passe tes mains sous l'eau fraîche ou froide pour couper ton magnétisme, en disant, mentalement ou à voix haute : « Que tout reparte en belle lumière. »",
              },
              {
                label: "Le sel",
                text: "Si tu te sens lourd·e ou fatigué·e, prends une douche en mélangeant du gros sel de mer à ton gel douche, avec un gant de toilette. C'est très efficace, et tu y gagnes un bon gommage.",
              },
              {
                label: "La nature",
                text: "Va en forêt et pose tes mains sur un arbre : l'effet est immédiat. Demande-lui de te purifier des énergies lourdes, puis respire profondément pendant quelques secondes à une minute.",
              },
              {
                label: "L'intérieur",
                text: "Pense aussi à purifier tes pièces et tes vêtements avec de la sauge blanche. Tu peux aussi l'utiliser sous forme liquide, à ajouter à ta lessive, à raison de cinq à sept gouttes.",
              },
            ],
          },
          { kind: "h", text: "Les pierres de protection" },
          {
            kind: "p",
            text: "Beaucoup de guérisseurs portent une pierre pendant un soin. Le choix dépend de tes croyances et de tes connaissances en lithothérapie.",
          },
          {
            kind: "list",
            items: [
              {
                label: "Pour toi",
                text: "L'obsidienne ou la labradorite : passe-les sur tes mains après un soin pour te libérer des énergies basses.",
              },
              {
                label: "Pour un lieu",
                text: "Pour protéger une pièce, comme une chambre d'enfant, l'œil du tigre et l'œil du taureau sont très puissants.",
              },
            ],
          },
          {
            kind: "callout",
            tone: "info",
            title: "L'essentiel à retenir",
            text: "Ta plus grande protection, c'est d'avoir conscience de qui tu es, de tes corps subtils, et de t'être donné une routine simple : nettoyer tes chakras, t'ancrer avant chaque soin, te nettoyer après.",
          },
          {
            kind: "p",
            text: "Tu as maintenant toutes les clefs de mes années de recherche et de pratique pour magnétiser sereinement. Belle pratique à toi, et n'hésite jamais à revenir vers moi à la moindre question ou hésitation.",
          },
        ],

      },
    ],
  },
  {
    id: "niveau-2",
    level: 2,
    title: "Magnétisme, niveau 2",
    shortTitle: "Niveau 2",
    emoji: "🔥",
    price: 0, // À DÉFINIR par Véronique
    duration: "Format long, durée à définir",
    format: "En visio ou en présentiel",
    tagline: "Approfondir sa pratique et gagner en autonomie",
    serviceId: "formation-niveau-2",
    stripePriceEnv: "STRIPE_PRICE_FORMATION_N2",
    promise:
      "Pour celles et ceux qui ont validé le Niveau 1 et veulent aller plus loin dans la pratique.",
    description:
      "Le programme détaillé du Niveau 2 est en préparation. Il approfondit les techniques du Niveau 1, avec des protocoles plus avancés et davantage de pratique guidée. Contactez Véronique pour être informé·e de son ouverture.",
    details: [
      "Approfondissement des protocoles de soin",
      "Pratique guidée plus poussée",
      "Accès à l'espace membre (vidéos) dédié",
    ],
    prerequisites: "Avoir suivi le Niveau 1 (ou une pratique équivalente).",
    supportDoc: null,
    forWhom: [
      {
        emoji: "🚀",
        title: "Vous avez suivi le Niveau 1",
        text: "Vous maîtrisez les bases et voulez structurer une pratique plus régulière.",
      },
      {
        emoji: "🤲",
        title: "Vous pratiquez déjà",
        text: "Vous cherchez à approfondir vos protocoles et gagner en assurance.",
      },
    ],
    outcomes: [
      "Programme détaillé à venir",
    ],
    lessons: [],
  },
] as const;

/**
 * Alias de compatibilité : le Niveau 1 reste la formation « principale »
 * pour le référencement et les composants existants.
 */
export const formation = formations[0];

/** FAQ de la page Formation — alimente aussi le balisage FAQPage */
export const formationFaqs = [
  {
    question: "Faut-il avoir un don pour apprendre le magnétisme ?",
    answer:
      "Non. Le magnétisme n'est pas un don réservé à quelques-uns : c'est une capacité que chacun possède et qu'il s'agit d'apprendre à ressentir, puis à diriger. La formation commence justement par ce premier ressenti dans les paumes.",
  },
  {
    question: "La formation se fait-elle à distance ou en présentiel ?",
    answer:
      "Les deux. En présentiel dans un rayon de 15 km autour de Longwy, ou à distance en visio. Le format à distance fonctionne bien : les exercices de ressenti se pratiquent sur vous-même, guidé·e en direct.",
  },
  {
    question: "Combien de temps dure la formation et combien coûte-t-elle ?",
    answer:
      "Le Niveau 1 est un format court de 2 h. L'accès à l'espace membre est inclus : de courtes vidéos qui s'enchaînent, disponibles après la formation pour réviser à votre rythme. Le Niveau 2, plus long, est en préparation.",
  },
  {
    question: "Puis-je exercer professionnellement après cette formation ?",
    answer:
      "Cette formation vous donne les bases pour pratiquer un soin en confiance, d'abord pour vous et vos proches. En faire une activité professionnelle demande de la pratique, du recul et des démarches administratives : nous pouvons en parler lors de l'échange préalable.",
  },
  {
    question: "Peut-on se former à plusieurs ?",
    answer:
      "Oui. Les sessions en groupe sont possibles, parfois animées en duo avec un·e collègue formateur·rice. Contactez-moi pour organiser une session dédiée.",
  },
  {
    question: "Le magnétisme remplace-t-il un traitement médical ?",
    answer:
      "Non, jamais, et c'est un point que la formation aborde explicitement. Le magnétisme est une approche complémentaire : savoir reconnaître les situations qui relèvent d'un médecin fait partie de ce qui est enseigné.",
  },
] as const;

/** Services réservables en ligne (PayPal) */
export const services = [
  {
    id: "soin",
    title: "Séance de soin",
    emoji: "✨",
    price: sessionInfo.price,
    duration: sessionInfo.duration,
    mode: sessionInfo.modes,
    description:
      "Magnétisme, soin énergétique ou coupe de feu : séance personnalisée selon vos besoins du moment.",
    details: [
      "Échange préalable sur votre problématique",
      "Soin assis ou allongé, en détente",
      "Présentiel (15 km autour de Longwy) ou visio",
    ],
    stripePriceEnv: "STRIPE_PRICE_SOIN",
  },
  {
    id: formations[0].serviceId,
    title: formations[0].title,
    emoji: formations[0].emoji,
    price: formations[0].price,
    duration: formations[0].duration,
    mode: formations[0].format,
    description: formations[0].description,
    details: formations[0].details,
    stripePriceEnv: formations[0].stripePriceEnv,
  },
  {
    id: formations[1].serviceId,
    title: formations[1].title,
    emoji: formations[1].emoji,
    price: formations[1].price,
    duration: formations[1].duration,
    mode: formations[1].format,
    description: formations[1].description,
    details: formations[1].details,
    stripePriceEnv: formations[1].stripePriceEnv,
  },
] as const;

/**
 * Témoignages réels uniquement.
 * - Les 3 premiers : retours authentiques transmis par les clientes (par SMS).
 * - Avis Google : reliés via `googleReviewsUrl` plutôt que recopiés (voir page Témoignages/Accueil).
 */
export const testimonials = [
  {
    name: "Jessica",
    context: "Recouvrement d'âme",
    text: "Merci à Véronique pour ce soin. J'ai été transporté au son du tambour et de sa voix puis un allègement physique et émotionnel qui m'a fait le plus grand bien. Je la recommande pour toutes les âmes qui ont besoin d'apaisement (entre autres).",
    stars: 5,
  },
  {
    name: "Kadya",
    context: "Soin à distance (Sénégal)",
    text: "Je fais appel à Véronique pour des soins à distance car je vis au Sénégal. J'avais mal à l'épaule et j'ai été agréablement surprise par l'efficacité du traitement et la qualité d'écoute de Véro. Grâce à son suivi j'ai pu observer de réels changements malgré la distance. Je recommande vivement.",
    stars: 5,
  },
  {
    // Reçu par SMS en août 2026 — la cliente préfère rester anonyme.
    name: "Une cliente",
    context: "Soin de magnétisme",
    text: "J'ai fait appel à Véronique pour un premier soin de magnétisme. Son approche est globale, douce et bienveillante. Les bénéfices dans mon corps ont, dans mon expérience, été immédiats avec un déblocage des zones sensibles et verrouillées. Je la recommande vivement et son écoute sincère est très appréciable !",
    stars: 5,
  },
] as const;

/** Source vidéo d'une leçon (3 formats supportés). */
export type LessonVideo =
  | { type: "youtube"; src: string }
  | { type: "vimeo"; src: string }
  | { type: "mp4"; src: string };

/**
 * Bloc de contenu écrit d'une leçon. Permet d'afficher le support de cours
 * directement dans la page (sous la vidéo), de façon lisible et responsive :
 *  - p       : paragraphe
 *  - h       : sous-titre à l'intérieur de la leçon
 *  - list    : liste à puces, chaque item avec un intitulé optionnel en gras
 *  - steps   : étapes numérotées
 *  - quote   : citation / formule à dire (encadré)
 *  - callout : encadré « astuce » (tip) ou « info »
 */
export type LessonBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "list"; items: readonly { label?: string; text: string }[] }
  | { kind: "steps"; items: readonly string[] }
  | { kind: "quote"; text: string }
  | { kind: "callout"; tone: "tip" | "info"; title: string; text: string };

/** Type d'une leçon vidéo d'un niveau de formation. */
export type FormationLesson = {
  id: string;
  title: string;
  duration: string;
  summary: string;
  video: LessonVideo | null;
  /** Support de cours écrit, affiché sous la vidéo (optionnel). */
  body?: readonly LessonBlock[];
};
export type Formation = (typeof formations)[number];
