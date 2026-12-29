import type { Equivalent } from 'types/equivalent'

export const boissons = [
  {
    id: 24283,
    slug: 'eaudurobinet',
    category: 3,
    total: 0.000132,
  },
  {
    id: 31000,
    slug: 'eauenbouteille',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.00106,
      },
      {
        id: 32,
        value: 0.187,
      },
      {
        id: 33,
        value: 0.116,
      },
      {
        id: 34,
        value: 0.0157,
      },
      {
        id: 35,
        value: 0.000975,
      },
    ],
  },
  {
    id: 31001,
    slug: 'soda',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.0902,
      },
      {
        id: 31,
        value: 0.013,
      },
      {
        id: 32,
        value: 0.138,
      },
      {
        id: 33,
        value: 0.209,
      },
      {
        id: 34,
        value: 0.0363,
      },
      {
        id: 35,
        value: 0.00683,
      },
    ],
  },
  {
    id: 31002,
    slug: 'biere',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.0799,
      },
      {
        id: 31,
        value: 0.273,
      },
      {
        id: 32,
        value: 0.621,
      },
      {
        id: 33,
        value: 0.33,
      },
      {
        id: 34,
        value: 0.0363,
      },
      {
        id: 35,
        value: 0.00683,
      },
    ],
  },
  {
    id: 31003,
    slug: 'vin',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.301,
      },
      {
        id: 31,
        value: 0.0331,
      },
      {
        id: 32,
        value: 0.679,
      },
      {
        id: 33,
        value: 0.233,
      },
      {
        id: 34,
        value: 0.0157,
      },
      {
        id: 35,
        value: 0.00683,
      },
    ],
  },
  {
    id: 31004,
    slug: 'laitdevache',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.812,
      },
      {
        id: 31,
        value: 0.0124,
      },
      {
        id: 32,
        value: 0.0959,
      },
      {
        id: 33,
        value: 0.214,
      },
      {
        id: 34,
        value: 0.0162,
      },
    ],
  },
  {
    synonyms: ['lait'],
    slug: 'soja',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.0874,
      },
      {
        id: 31,
        value: 0.0934,
      },
      {
        id: 32,
        value: 0.0964,
      },
      {
        id: 33,
        value: 0.135,
      },
      {
        id: 34,
        value: 0.015,
      },
    ],
    total: 0.42,
  },
  {
    slug: 'the',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.0224,
      },
      {
        id: 32,
        value: 0.00639,
      },
      {
        id: 33,
        value: 0.00313,
      },
      {
        id: 34,
        value: 0.000167,
      },
      {
        id: 35,
        value: 0.0115,
      },
    ],
  },
  {
    slug: 'cafe',
    category: 3,
    ecv: [
      {
        id: 30,
        value: 0.436,
      },
      {
        id: 31,
        value: 0.0181,
      },
      {
        id: 32,
        value: 0.129,
      },
      {
        id: 33,
        value: 0.0402,
      },
      {
        id: 34,
        value: 0.000963,
      },
      {
        id: 35,
        value: 0.0112,
      },
    ],
  },
] satisfies Equivalent[]
