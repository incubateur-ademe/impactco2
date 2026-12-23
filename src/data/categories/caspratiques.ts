import { Equivalent } from 'types/equivalent'

export const casPratiques = [
  {
    slug: 'avion-pny',
    category: 13,
    total: 2060,
  },
  {
    slug: 'tgv-paris-berlin',
    category: 13,
    total: 7.26,
  },
  {
    slug: 'tgv-paris-marseille',
    category: 13,
    total: 4.4,
  },
  {
    slug: 'voiture-lille-nimes',
    category: 13,
    total: 481.1379734242751,
  },
  {
    unit: 'an',
    slug: 'francais',
    category: 13,
    percentage: true,
    total: 8200,
    sources: [
      {
        label: 'Nos Gestes Climat',
        href: 'https://nosgestesclimat.fr/?utm_source=relais_ico2&utm_medium=link&utm_campaign=integration&utm_content=empreinte_francais',
      },
    ],
  },
  {
    synonyms: ['streaming', 'série', 'netflix'],
    unit: 'épisode',
    slug: 'game-of-thrones',
    category: 13,
    total: 0.013806117492013256,
  },
  {
    synonyms: ['streaming', 'série', 'netflix'],
    unit: 'intégrale',
    slug: 'friends',
    category: 13,
    total: 1.1946893669755454,
  },
  {
    synonyms: ['sport', 'montagne', 'neige', 'vacances'],
    slug: 'ski',
    category: 13,
    total: 48.9,
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/ged/6913/guide_sectoriel_montagne_02062022.pdf',
      },
      {
        label: 'Infographie',
        href: 'https://mtaterre.fr/wp-content/uploads/2023/12/infographie-empreinte-carbone-une-journee-au-ski.pdf',
      },
    ],
  },
  {
    synonyms: ['eau', 'bassin', 'baignade', 'nager'],
    slug: 'piscine',
    category: 13,
    total: 7.54,
    sources: [
      {
        label: 'Base Empreinte ADEME',
        href: 'https://base-empreinte.ademe.fr/donnees/jeu-donnees',
      },
    ],
  },
  {
    synonyms: ['voyage', 'parcourir'],
    slug: 'terre-voiture',
    category: 13,
    total: 15280.519328890012,
    sources: [
      {
        label: 'Base Empreinte ADEME',
        href: 'https://base-empreinte.ademe.fr/donnees/jeu-donnees',
      },
    ],
  },
  {
    synonyms: ['intégrale', 'séries'],
    slug: 'harry-potter',
    category: 13,
    total: 0.2705999028434598,
  },
  {
    synonyms: ['voyage'],
    slug: 'hotel',
    category: 13,
    ecv: [
      {
        id: 50,
        value: 2.1,
      },
      {
        id: 51,
        value: 1.5,
      },
      {
        id: 52,
        value: 0.3,
      },
      {
        id: 53,
        value: 0.4,
      },
    ],
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/changement-climatique/7637-bilan-des-emissions-de-gaz-a-effet-de-serre-du-secteur-du-tourisme-en-france-en-2022.html',
      },
    ],
  },
  {
    synonyms: ['voyage', 'tente'],
    slug: 'camping',
    category: 13,
    total: 1.4,
  },
  {
    synonyms: ['voyage', 'airbnb'],
    slug: 'location',
    category: 13,
    ecv: [
      {
        id: 50,
        value: 2,
      },
      {
        id: 51,
        value: 2.7,
      },
      {
        id: 53,
        value: 0.5,
      },
    ],
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/changement-climatique/7637-bilan-des-emissions-de-gaz-a-effet-de-serre-du-secteur-du-tourisme-en-france-en-2022.html',
      },
    ],
  },
  {
    slug: 'residencesecondaire',
    category: 13,
    ecv: [
      {
        id: 50,
        value: 2.4,
      },
      {
        id: 51,
        value: 1.2,
      },
      {
        id: 53,
        value: 3.4,
      },
    ],
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/changement-climatique/7637-bilan-des-emissions-de-gaz-a-effet-de-serre-du-secteur-du-tourisme-en-france-en-2022.html',
      },
    ],
  },
  {
    unit: 'an',
    slug: '2050',
    category: 13,
    percentage: true,
    total: 2000,
    sources: [
      {
        label: 'ADEME',
        href: 'https://agirpourlatransition.ademe.fr/particuliers/conso/conso-responsable/connaissez-vous-votre-empreinte-climat',
      },
    ],
  },
  {
    slug: 'voiturefrancaisejour',
    category: 13,
    total: 193699000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'voiturefrancaisean',
    category: 13,
    total: 70700135000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'populationfrancaise',
    category: 13,
    total: 562569200000,
    sources: [
      {
        label: 'Nos Gestes Climat',
        href: 'https://nosgestesclimat.fr/blog/environnement/definition-empreinte-carbone#empreinte-carbone-individuelle-nationale-ou-dentreprise-quelles-differences/?utm_source=relais_ico2&utm_medium=link&utm_campaign=integration&utm_content=empreinte_population_francais',
      },
    ],
  },
  {
    slug: 'parcbovin',
    category: 13,
    total: 38032000000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'chauffageenfrance',
    category: 13,
    total: 43320025000,
    sources: [
      {
        label: 'Batizoom',
        href: 'https://batizoom.ademe.fr/indicateurs/emissions-de-ges-liees-a-lexploitation-des-batiments-residentiels-par-usage/',
      },
    ],
  },
  {
    slug: 'numeriqueenfrance',
    category: 13,
    total: 29500000000,
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/societe-et-politiques-publiques/7880-evaluation-de-l-impact-environnemental-du-numerique-en-france.html',
      },
    ],
  },
  {
    slug: 'aviationcivileenfrance',
    category: 13,
    total: 4380000000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'agricoleenfrancejour',
    category: 13,
    total: 216439000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'chauffageenfrancejour',
    category: 13,
    total: 118685000,
    sources: [
      {
        label: 'Batizoom',
        href: 'https://batizoom.ademe.fr/indicateurs/emissions-de-ges-liees-a-lexploitation-des-batiments-residentiels-par-usage/',
      },
    ],
  },
  {
    slug: 'foretenfranceannee',
    category: 13,
    total: 39000000000,
    sources: [
      {
        label: 'Inventaire forestier national IGN 2025',
        href: 'https://www.ign.fr/professionnels/actualites/linventaire-forestier-2025-des-forets-sous-pression-des-donnees-disponibles-pour-chaque-territoire',
      },
    ],
  },
  {
    slug: 'climatisationenfrancejour',
    category: 13,
    total: 3277000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'voiturefrancaiseheure',
    category: 13,
    total: 8071000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'numeriqueenfrancejour',
    category: 13,
    total: 80822000,
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/changement-climatique/7880-evaluation-de-l-impact-environnemental-du-numerique-en-france.html',
      },
    ],
  },
  {
    slug: 'traitementdechetsjour',
    category: 13,
    total: 5178000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'trainenfrancejour',
    category: 13,
    total: 1178000,
    sources: [
      {
        label: 'Citepa - Secten',
        href: 'https://www.citepa.org/explorateur-de-donnees/',
      },
    ],
  },
  {
    slug: 'datacenterjour',
    category: 13,
    total: 185000,
    sources: [
      {
        label: 'ADEME',
        href: 'https://operat.ademe.fr/public/home/',
      },
      {
        label: 'The Conversation',
        href: 'https://theconversation.page.link/V6Nj/',
      },
    ],
  },
  {
    slug: 'avion-johannesburg-paris-rugby',
    category: 13,
    total: 139787.32626,
    sources: [
      {
        label: 'Base Empreinte ADEME',
        href: 'https://base-empreinte.ademe.fr/donnees/jeu-donnees',
      },
    ],
  },
  {
    slug: 'maisonneuve',
    category: 13,
    total: 50000,
    sources: [
      {
        label: 'ADEME',
        href: 'https://librairie.ademe.fr/changement-climatique/7472-9086-bilan-carbone-de-logements-a-saint-pierre-et-miquelon.html/',
      },
    ],
  },
  {
    slug: 'onepiece',
    category: 13,
    total: 6.5164874562302515,
  },
  {
    slug: 'liveinstagram',
    category: 13,
    total: 0.006255630346006624,
  },
  {
    slug: 'arparistokyo',
    category: 13,
    total: 3455.45930844,
  },
  {
    slug: 'arparisbangkok',
    category: 13,
    total: 3358.20110076,
  },
  {
    slug: 'aravionmarseille',
    category: 13,
    total: 296.75393224,
  },
  {
    slug: 'arcovoituragemarseille',
    category: 13,
    total: 197.87502201402174,
  },
] satisfies Equivalent[]
