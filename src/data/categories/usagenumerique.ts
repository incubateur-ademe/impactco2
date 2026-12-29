import type { Equivalent } from 'types/equivalent'

export const usageNumeriques = [
  {
    slug: 'email',
    unit: 'param',
    category: 10,
    ecv: [
      {
        id: 41,
        value: 0.000656885815,
      },
      {
        id: 42,
        value: 0.0000013419446779144,
      },
      {
        id: 43,
        value: 0.0000294028229327329,
      },
    ],
  },
  {
    slug: 'spam',
    unit: 'email',
    category: 10,
    ecv: [
      {
        value: 0.0026857,
        id: 15,
      },
      {
        value: 0.00093525547,
        id: 16,
      },
      {
        value: 0.00011768151,
        id: 17,
      },
    ],
  },
  {
    slug: 'stockagedonnee',
    unit: 'an',
    category: 10,
    ecv: [
      {
        id: 43,
        value: 0.0006094622738864915,
      },
    ],
  },
  {
    slug: 'rechercheweb',
    unit: 'recherche',
    category: 10,
    ecv: [
      {
        value: 0.000369,
        id: 13,
      },
      {
        value: 0.000246,
        id: 14,
      },
      {
        value: 0.0000197,
        id: 15,
      },
      {
        value: 0.0003395,
        id: 16,
      },
      {
        value: 0.0002263,
        id: 17,
      },
      {
        value: 0.0000295,
        id: 18,
      },
    ],
  },
  {
    slug: 'streamingvideo',
    category: 10,
    ecv: [
      {
        id: 41,
        value: 0.006915,
      },
      {
        id: 42,
        value: 0.004679344343263336,
      },
      {
        id: 43,
        value: 0.0022117731487499084,
      },
    ],
    unit: 'param',
  },
  {
    slug: 'visioconference',
    category: 10,
    ecv: [
      {
        id: 41,
        value: 0.0031809000000000004,
      },
      {
        id: 42,
        value: 0.009358688686526673,
      },
      {
        id: 43,
        value: 0.004656280974127096,
      },
    ],
    unit: 'param',
  },
  {
    slug: 'telechargement',
    category: 10,
    ecv: [
      {
        value: 0.0092693467,
        id: 15,
      },
      {
        value: 0.00012454537,
        id: 16,
      },
      {
        value: 0.0001107888,
        id: 17,
      },
    ],
  },
] satisfies Equivalent[]
