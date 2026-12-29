import type { Equivalent } from 'types/equivalent'

export const deplacements = [
  {
    id: 1,
    slug: 'avion',
    synonyms: ['voler'],
    type: 'plane',
    category: 4,
    display: {
      min: 300,
    },
    ecvs: [
      {
        display: {
          min: 300,
          max: 1000,
        },
        subtitle: 'courtcourrier',
        ecv: [
          {
            id: 5,
            value: 0.000372,
          },
          {
            id: 6,
            value: 0.1232,
          },
          {
            id: 7,
            value: 0.101,
          },
        ],
      },
      {
        display: {
          min: 1001,
          max: 2000,
        },
        subtitle: 'moyencourrier',
        ecv: [
          {
            id: 5,
            value: 0.000361,
          },
          {
            id: 6,
            value: 0.1013,
          },
          {
            id: 7,
            value: 0.083,
          },
        ],
      },
      {
        display: {
          min: 2001,
          max: 5000,
        },
        subtitle: 'moyenlongcourrier',
        ecv: [
          {
            id: 5,
            value: 0.000294,
          },
          {
            id: 6,
            value: 0.0915,
          },
          {
            id: 7,
            value: 0.075,
          },
        ],
      },
      {
        subtitle: 'longcourrier',
        display: {
          min: 5001,
        },
        ecv: [
          {
            id: 5,
            value: 0.000294,
          },
          {
            id: 6,
            value: 0.0976,
          },
          {
            id: 7,
            value: 0.08,
          },
        ],
      },
    ],
    default: true,
  },
  {
    id: 2,
    synonyms: ['train'],
    slug: 'tgv',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00063,
      },
      {
        id: 6,
        value: 0.0023,
      },
    ],
    default: true,
    display: {
      min: 150,
    },
  },
  {
    id: 3,
    synonyms: ['train'],
    slug: 'intercites',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00318,
      },
      {
        id: 6,
        value: 0.0058,
      },
    ],
    default: true,
    display: {
      min: 31,
    },
  },
  {
    id: 4,
    synonyms: ['conduire'],
    slug: 'voiturethermique',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2141774832222503,
      },
      {
        id: 5,
        value: 0.041475,
      },
    ],
    default: true,
  },
  {
    id: 5,
    synonyms: ['conduire'],
    slug: 'voitureelectrique',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.0213350832222503,
      },
      {
        id: 5,
        value: 0.09583125,
      },
    ],
    default: true,
  },
  {
    id: 6,
    slug: 'autocar',
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00442,
      },
      {
        id: 6,
        value: 0.03314,
      },
    ],
    default: true,
    display: {
      min: 16,
    },
  },
  {
    id: 30,
    synonyms: ['marcher'],
    slug: 'marche',
    type: 'foot',
    category: 4,
    default: true,
    total: 0,
    display: {
      max: 30,
    },
  },
  {
    id: 7,
    synonyms: ['pedaler'],
    slug: 'velo',
    type: 'foot',
    category: 4,
    default: true,
    display: {
      max: 30,
    },
    ecv: [
      {
        id: 5,
        value: 0.00017,
      },
    ],
  },
  {
    id: 8,
    synonyms: ['pedaler'],
    slug: 'veloelectrique',
    type: 'foot',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00872,
      },
      {
        id: 6,
        value: 0.00223,
      },
    ],
    default: true,
    display: {
      max: 30,
    },
  },
  {
    id: 9,
    slug: 'busthermique',
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00892,
      },
      {
        id: 6,
        value: 0.1135,
      },
    ],
    default: false,
    display: {
      max: 15,
    },
  },
  {
    id: 10,
    slug: 'tramway',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00048,
      },
      {
        id: 6,
        value: 0.0038,
      },
    ],
    default: false,
    display: {
      max: 12,
    },
  },
  {
    id: 11,
    synonyms: ['rail'],
    slug: 'metro',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00024,
      },
      {
        id: 6,
        value: 0.0042,
      },
    ],
    default: true,
    display: {
      max: 12,
    },
  },
  {
    id: 12,
    slug: 'scooter',
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.0159,
      },
      {
        id: 6,
        value: 0.0604,
      },
    ],
    default: true,
    display: {
      max: 50,
    },
  },
  {
    id: 13,
    slug: 'moto',
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.0747,
      },
      {
        id: 6,
        value: 0.14,
      },
    ],
    default: true,
    display: {
      min: 11,
    },
  },
  {
    id: 14,
    synonyms: ['train', 'rail'],
    slug: 'rer',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00318,
      },
      {
        id: 6,
        value: 0.0066,
      },
    ],
    default: true,
    display: {
      min: 11,
      max: 100,
    },
  },
  {
    id: 15,
    synonyms: ['train', 'rail'],
    slug: 'ter',
    type: 'rail',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.00479,
      },
      {
        id: 6,
        value: 0.0229,
      },
    ],
    default: false,
    display: {
      max: 150,
    },
  },
  {
    id: 16,
    slug: 'buselectrique',
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.0122,
      },
      {
        id: 6,
        value: 0.0095,
      },
    ],
    default: true,
    display: {
      max: 15,
    },
  },
  {
    id: 17,
    slug: 'trottinette',
    type: 'foot',
    category: 4,
    ecv: [
      {
        id: 5,
        value: 0.0229,
      },
      {
        id: 6,
        value: 0.002,
      },
    ],
    default: true,
    display: {
      max: 30,
    },
  },
  {
    id: 31,
    slug: 'campingcar',
    type: 'car',
    category: 4,
    default: false,
    ecv: [
      {
        id: 6,
        value: 0.4235774832222503,
      },
      {
        id: 5,
        value: 0.08848,
      },
    ],
    withCarpool: true,
    onlyCarpool: true,
  },
  {
    id: 32,
    slug: 'moto-petite',
    type: 'car',
    category: 4,
    default: true,
    ignore: true,
    display: {
      min: 11,
    },
    ecv: [
      {
        id: 5,
        value: 0.0342,
      },
      {
        id: 6,
        value: 0.053,
      },
    ],
  },
  {
    id: 33,
    slug: 'scooterelectrique',
    type: 'car',
    category: 4,
    default: true,
    display: {
      max: 50,
    },
    ecv: [
      {
        id: 6,
        value: 0.0038848,
      },
      {
        id: 5,
        value: 0.056815199999999996,
      },
    ],
  },
  {
    id: 34,
    slug: 'triporteurelectrique',
    type: 'car',
    category: 4,
    default: false,
    display: {
      max: 30,
    },
    ecv: [
      {
        id: 5,
        value: 0.01183,
      },
      {
        id: 6,
        value: 0.002997,
      },
    ],
    sources: [
      {
        label: 'XD Mobilités ADEME',
        href: 'https://xd.ademe.fr/',
      },
    ],
  },
  {
    id: 35,
    slug: 'van',
    type: 'car',
    category: 4,
    default: false,
    ecv: [
      {
        id: 6,
        value: 0.2643706632222503,
      },
      {
        id: 5,
        value: 0.06636,
      },
    ],
    withCarpool: true,
    onlyCarpool: true,
  },
  {
    id: 100,
    synonyms: ['conduire'],
    slug: 'voiture-citadine-essence',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2175614832222503,
      },
      {
        id: 5,
        value: 0.0322583333333333,
      },
    ],
    default: true,
  },
  {
    id: 105,
    synonyms: ['conduire'],
    slug: 'voiture-citadine-diesel',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1722974832222503,
      },
      {
        id: 5,
        value: 0.0322583333333333,
      },
    ],
    default: true,
  },
  {
    id: 110,
    synonyms: ['conduire'],
    slug: 'voiture-citadine-electrique',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.0202286832222503,
      },
      {
        id: 5,
        value: 0.0745354166666667,
      },
    ],
    default: true,
  },
  {
    id: 115,
    synonyms: ['conduire'],
    slug: 'voiture-citadine-hybride',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1798574832222503,
      },
      {
        id: 5,
        value: 0.03531,
      },
    ],
    default: true,
  },
  {
    id: 120,
    synonyms: ['conduire'],
    slug: 'voiture-citadine-hybriderechargeable',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1901690832222503,
      },
      {
        id: 5,
        value: 0.04343625,
      },
    ],
    default: true,
  },
  {
    id: 125,
    synonyms: ['conduire'],
    slug: 'voiture-compact-essence',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2562494832222503,
      },
      {
        id: 5,
        value: 0.041475,
      },
    ],
    default: true,
  },
  {
    id: 130,
    synonyms: ['conduire'],
    slug: 'voiture-compact-diesel',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2141774832222503,
      },
      {
        id: 5,
        value: 0.041475,
      },
    ],
    default: true,
  },
  {
    id: 135,
    synonyms: ['conduire'],
    slug: 'voiture-compact-electrique',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.0213350832222503,
      },
      {
        id: 5,
        value: 0.09583125,
      },
    ],
    default: true,
  },
  {
    id: 140,
    synonyms: ['conduire'],
    slug: 'voiture-compact-hybride',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1985774832222503,
      },
      {
        id: 5,
        value: 0.0450830833333333,
      },
    ],
    default: true,
  },
  {
    id: 145,
    synonyms: ['conduire'],
    slug: 'voiture-compact-hybriderechargeable',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1918286832222503,
      },
      {
        id: 5,
        value: 0.0551017916666667,
      },
    ],
    default: true,
  },
  {
    id: 175,
    synonyms: ['conduire'],
    slug: 'voiture-grandeberline-essence',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.3336254832222503,
      },
      {
        id: 5,
        value: 0.0483875,
      },
    ],
    default: true,
  },
  {
    id: 180,
    synonyms: ['conduire'],
    slug: 'voiture-grandeberline-diesel',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2560574832222503,
      },
      {
        id: 5,
        value: 0.0483875,
      },
    ],
    default: true,
  },
  {
    id: 185,
    synonyms: ['conduire'],
    slug: 'voiture-grandeberline-electrique',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.0241010832222503,
      },
      {
        id: 5,
        value: 0.1401166666666667,
      },
    ],
    default: true,
  },
  {
    id: 190,
    synonyms: ['conduire'],
    slug: 'voiture-grandeberline-hybride',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2360174832222503,
      },
      {
        id: 5,
        value: 0.05389775,
      },
    ],
    default: true,
  },
  {
    id: 195,
    synonyms: ['conduire'],
    slug: 'voiture-grandeberline-hybriderechargeable',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    ignore: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.2798414832222503,
      },
      {
        id: 5,
        value: 0.0685176666666667,
      },
    ],
    default: true,
  },
  {
    id: 200,
    synonyms: ['conduire'],
    slug: 'voiturehybride',
    sources: [
      {
        label: 'Modélisation de l’empreinte carbone de la voiture - 2025',
        href: 'https://www.notion.so/accelerateur-transition-ecologique-ademe/Mod-lisation-de-l-empreinte-carbone-de-la-voiture-1f46523d57d780b3a1a8f1ceb5ff7f87',
      },
    ],
    withCarpool: true,
    type: 'car',
    category: 4,
    ecv: [
      {
        id: 6,
        value: 0.1985774832222503,
      },
      {
        id: 5,
        value: 0.0450830833333333,
      },
    ],
    default: false,
  },
] as Equivalent[]
