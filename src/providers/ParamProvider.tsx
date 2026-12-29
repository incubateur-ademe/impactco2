'use client'

import type { ReadonlyURLSearchParams } from 'next/navigation'
import { useSearchParams } from 'next/navigation'
import type { ASTNode, PublicodesExpression } from 'publicodes'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
import React, { useContext, useEffect, useRef, useState } from 'react'
import type { ComputedEquivalent, Equivalent, Language } from 'types/equivalent'
import type { TransportSimulateur } from 'types/transport'
import { deplacements } from 'data/categories/deplacement'
import { LivraisonMode, LivraisonType } from 'components/outils/livraison/Type'
import { comparisons } from 'components/outils/transport/TransportComparisonSimulator'
import { displayAddress } from 'utils/address'
import { AlimentationCategories } from 'utils/alimentation'
import { slugs } from 'utils/months'
import { searchAddress } from 'hooks/useAddress'
import type { Point } from 'hooks/useItineraries'
import { getRandomEquivalents } from 'components/comparateur/random'
import useTheme from 'components/layout/UseTheme'
import { computedEquivalents } from './equivalents'
import { usageNumeriqueDefaultValues } from './usageNumeriqueDefaultValues'

const defaultAddresses: [Point, Point][] = [
  [
    { auto: true, latitude: 47.4739884, longitude: -0.5515588, city: 'Angers', address: 'Angers France' },
    { auto: true, latitude: 47.2186371, longitude: -1.5541362, city: 'Nantes', address: 'Nantes France' },
  ],
  [
    {
      auto: true,
      latitude: 48.8400624,
      longitude: 2.3191085,
      city: 'Paris',
      address: 'Gare Montparnasse Allée de la deuxième D.B. Paris 75015 France',
    },
    {
      auto: true,
      latitude: 48.9244726,
      longitude: 2.3601325,
      city: 'Saint-Denis',
      address: 'Stade de France Avenue du Stade de France Saint-Denis 93200 France',
    },
  ],
  [
    { auto: true, latitude: 45.9366592, longitude: -0.9616399, city: 'Rochefort', address: 'Rochefort 17300 France' },
    {
      auto: true,
      latitude: 46.153276,
      longitude: -1.150621,
      city: 'La Rochelle',
      address: 'Aquarium de La Rochelle Quai Louis Prunier La Rochelle 17000 France',
    },
  ],
  [
    { auto: true, latitude: 47.4739884, longitude: -0.5515588, city: 'Angers', address: 'Angers France' },
    {
      auto: true,
      latitude: 47.5004787,
      longitude: -0.5698605,
      city: 'Angers',
      address: "Terra Botanica Route d'Epinard Angers 49100 France",
    },
  ],
  [
    { auto: true, latitude: 43.2775332, longitude: -1.2087111, city: 'Bayonne', address: 'Bayonne France' },
    { auto: true, latitude: 43.4832523, longitude: -1.5592776, city: 'Biarritz', address: 'Biarritz 64200 France' },
  ],
  [
    { auto: true, latitude: 44.841225, longitude: -0.5800364, city: 'Bordeaux', address: 'Bordeaux France' },
    { auto: true, latitude: 43.6044638, longitude: 1.4442433, city: 'Toulouse', address: 'Toulouse France' },
  ],
  [
    { auto: true, latitude: 48.8534951, longitude: 2.3483915, city: 'Paris', address: 'Paris France' },
    {
      auto: true,
      latitude: 45.7774551,
      longitude: 3.0819427,
      city: 'Clermont-Ferrand',
      address: 'Clermont-Ferrand France',
    },
  ],
  [
    { auto: true, latitude: 50.6365654, longitude: 3.0635282, city: 'Lille', address: 'Lille France' },
    {
      auto: true,
      latitude: 49.1357591,
      longitude: 2.5647133,
      city: 'Plailly',
      address: 'Parc Astérix Autoroute du Nord Plailly 60128 France',
    },
  ],
  [
    { auto: true, latitude: 43.2963986, longitude: 5.3777888, city: 'Marseille', address: 'Marseille France' },
    { auto: true, latitude: 43.7009358, longitude: 7.2683912, city: 'Nice', address: 'Nice France' },
  ],
  [
    { auto: true, latitude: 50.6365654, longitude: 3.0635282, city: 'Lille', address: 'Lille France' },
    { auto: true, latitude: 47.9960325, longitude: -4.1024782, city: 'Quimper', address: 'Quimper 29000 France' },
  ],
  [
    { auto: true, latitude: 48.584614, longitude: 7.7507127, city: 'Strasbourg', address: 'Strasbourg France' },
    { auto: true, latitude: 45.7578137, longitude: 4.8320114, city: 'Lyon', address: 'Lyon France' },
  ],
  [
    { auto: true, latitude: 48.8534951, longitude: 2.3483915, city: 'Paris', address: 'Paris France' },
    { auto: true, latitude: 43.6112422, longitude: 3.8767337, city: 'Montpellier', address: 'Montpellier France' },
  ],
  [
    { auto: true, latitude: 48.3905283, longitude: -4.4860088, city: 'Brest', address: 'Brest 29200 France' },
    { auto: true, latitude: 47.9027336, longitude: 1.9086066, city: 'Orléans', address: 'Orléans 45000 France' },
  ],
]

const completeAddress = (setter: Dispatch<SetStateAction<Point | undefined>>, value: string) => {
  if (value) {
    searchAddress(value, 1).then((result) => {
      if (result.length > 0) {
        const address = result[0]
        setter({
          latitude: address.geometry.coordinates[1],
          longitude: address.geometry.coordinates[0],
          city: address.properties.city,
          address: displayAddress(address),
        })
      }
    })
  }
}

const getInt = (query: ReadonlyURLSearchParams, key: string) => {
  const number = Number.parseInt(query.get(key) as string)
  if (Number.isNaN(number)) {
    return 0
  }
  return number
}

const getFloat = (query: ReadonlyURLSearchParams, key: string) => {
  const number = Number.parseFloat(query.get(key) as string)
  if (Number.isNaN(number)) {
    return 0
  }
  return number
}

export type Params = {
  faqAnchor: string | undefined
  setFaqAnchor: Dispatch<SetStateAction<string | undefined>>
  hideActions: string
  setHideActions: Dispatch<SetStateAction<string>>
  overscreen: Record<string, string>
  setOverscreen: (slug: string, value: string) => void
  theme: string
  setTheme: Dispatch<SetStateAction<string>>
  language: Language
  setLanguage: Dispatch<SetStateAction<Language>>
  alimentation: {
    category: AlimentationCategories
    setCategory: Dispatch<SetStateAction<AlimentationCategories>>
    customList: boolean
    setCustomList: Dispatch<SetStateAction<boolean>>
    equivalents: string[]
    setEquivalents: Dispatch<SetStateAction<string[]>>
  }
  livraison: {
    withFabrication: boolean
    setWithFabrication: Dispatch<SetStateAction<boolean>>
    distance: Record<string, number>
    setDistance: Dispatch<SetStateAction<Record<string, number>>>
    transport: Record<string, string>
    setTransport: Dispatch<SetStateAction<Record<string, string>>>
    type: LivraisonType
    setType: Dispatch<SetStateAction<LivraisonType>>
    types: LivraisonType[]
    modes: LivraisonMode[]
  }
  comparateur: {
    weight: number
    baseValue: number
    setBaseValue: Dispatch<SetStateAction<number>>
    equivalents: string[]
    setEquivalents: (equivalents: string[]) => void
    tiles: Equivalent[]
    setTiles: Dispatch<SetStateAction<Equivalent[]>>
    comparedEquivalent: ComputedEquivalent | undefined
    setComparedEquivalent: (equivalent: ComputedEquivalent | undefined) => void
    modified: boolean
    setModified: Dispatch<SetStateAction<boolean>>
  }
  transport: {
    comparisonMode: 'list' | 'comparison'
    setComparisonMode: Dispatch<SetStateAction<'list' | 'comparison'>>
    comparison: string[]
    setComparison: Dispatch<SetStateAction<string[]>>
    modes: string[]
    setModes: Dispatch<SetStateAction<string[]>>
    selected: TransportSimulateur
    setSelected: Dispatch<SetStateAction<TransportSimulateur>>
    carInfos: Record<string, { size: string; engine: string }>
    setCarInfos: Dispatch<SetStateAction<Record<string, { size: string; engine: string }>>>
  }
  distance: {
    km: number
    setKm: Dispatch<SetStateAction<number>>
    carpool: Record<string, number>
    setCarpool: Dispatch<SetStateAction<Record<string, number>>>
    displayAll: boolean
    setDisplayAll: Dispatch<SetStateAction<boolean>>
  }
  itineraire: {
    start?: Point
    setStart: Dispatch<SetStateAction<Point | undefined>>
    end?: Point
    setEnd: Dispatch<SetStateAction<Point | undefined>>
    carpool: Record<string, number>
    setCarpool: Dispatch<SetStateAction<Record<string, number>>>
    displayAll: boolean
    setDisplayAll: Dispatch<SetStateAction<boolean>>
    roundTrip: boolean
    setRoundTrip: Dispatch<SetStateAction<boolean>>
  }
  teletravail: {
    start?: Point
    setStart: Dispatch<SetStateAction<Point | undefined>>
    end?: Point
    setEnd: Dispatch<SetStateAction<Point | undefined>>
    carpool: Record<string, number>
    setCarpool: Dispatch<SetStateAction<Record<string, number>>>
    displayAll: boolean
    setDisplayAll: Dispatch<SetStateAction<boolean>>
    transport: string
    setTransport: Dispatch<SetStateAction<string>>
    presentiel: number
    setPresentiel: Dispatch<SetStateAction<number>>
    homeOffice: number
    setHomeOffice: Dispatch<SetStateAction<number>>
    equivalents: string[]
    setEquivalents: Dispatch<SetStateAction<string[]>>
  }
  chauffage: {
    m2: number
    setM2: Dispatch<SetStateAction<number>>
  }
  fruitsetlegumes: {
    month: number
    setMonth: Dispatch<SetStateAction<number>>
    search: string
    setSearch: Dispatch<SetStateAction<string>>
    sorting: string
    setSorting: Dispatch<SetStateAction<string>>
  }
  visio: {
    withConstruction: boolean
    setWithConstruction: Dispatch<SetStateAction<boolean>>
    situation: Partial<Record<string, PublicodesExpression | ASTNode>>
    setSituation: Dispatch<SetStateAction<Partial<Record<string, PublicodesExpression | ASTNode>>>>
  }
  email: {
    withConstruction: boolean
    setWithConstruction: Dispatch<SetStateAction<boolean>>
    situation: Partial<Record<string, PublicodesExpression | ASTNode>>
    setSituation: Dispatch<SetStateAction<Partial<Record<string, PublicodesExpression | ASTNode>>>>
  }
  streaming: {
    withConstruction: boolean
    setWithConstruction: Dispatch<SetStateAction<boolean>>
    situation: Partial<Record<string, PublicodesExpression | ASTNode>>
    setSituation: Dispatch<SetStateAction<Partial<Record<string, PublicodesExpression | ASTNode>>>>
  }
  usageNumerique: {
    displayAll: boolean
    setDisplayAll: Dispatch<SetStateAction<boolean>>
    numberEmails: number
    setNumberEmails: Dispatch<SetStateAction<number>>
    situation: Partial<Record<string, PublicodesExpression | ASTNode>>
    setSituation: Dispatch<SetStateAction<Partial<Record<string, PublicodesExpression | ASTNode>>>>
    equivalents: string[]
    setEquivalents: Dispatch<SetStateAction<string[]>>
    modified: boolean
    setModified: Dispatch<SetStateAction<boolean>>
  }
  numerique: { displayAll: boolean; setDisplayAll: Dispatch<SetStateAction<boolean>> }
  habillement: { displayAll: boolean; setDisplayAll: Dispatch<SetStateAction<boolean>> }
  quiz: { done: boolean; setDone: Dispatch<SetStateAction<boolean>> }
}

const ParamContext = React.createContext<Params | null>(null)

export function ParamProvider({ children, onWebsite }: { children: ReactNode; onWebsite?: boolean }) {
  const initialTheme = useTheme()
  const [theme, setTheme] = useState(initialTheme.theme)
  const [language, setLanguage] = useState<Language>('fr')

  const [faqAnchor, setFaqAnchor] = useState<string | undefined>(undefined)

  const [hideActions, setHideActions] = useState('')

  const [overscreen, setOverscreen] = useState<Record<string, string>>({})
  const overscreenTrigger = useRef<HTMLElement | null>(null)

  const setOverscreeInternal = (slug: string, value: string) => {
    if (value) {
      overscreenTrigger.current = document.activeElement as HTMLElement
      setOverscreen({ ...overscreen, [slug]: value })
    } else {
      setOverscreen({ ...overscreen, [slug]: '' })
      if (overscreenTrigger.current) {
        overscreenTrigger.current.focus()
      }
    }
  }
  // Alimentation
  const [category, setCategory] = useState(AlimentationCategories.Group)
  const [customList, setCustomList] = useState(false)
  const [alimentationEquivalents, setAlimentationEquivalents] = useState<string[]>([])

  // Livraison
  const [types, setTypes] = useState(Object.values(LivraisonType))
  const [type, setType] = useState(LivraisonType.Courses)
  const [livraisonModes, setLivraisonModes] = useState(Object.values(LivraisonMode))
  const [withFabrication, setWithFabrication] = useState(false)
  const [distance, setDistance] = useState<Record<string, number>>({
    pointrelais: 3.5,
    magasin: 15,
    clickcollect: 15,
  })
  const [transport, setTransport] = useState<Record<string, string>>({
    pointrelais: 'voiturethermique',
    magasin: 'voiturethermique',
    clickcollect: 'voiturethermique',
  })

  // Comparateur
  const [comparateurModified, setComparateurModified] = useState(false)
  const [baseValue, setBaseValue] = useState(100)
  const [equivalents, setEquivalents] = useState<string[]>([])
  const [tiles, setTiles] = useState<Equivalent[]>([])
  const [comparedEquivalent, setComparedEquivalent] = useState<ComputedEquivalent>()

  const internalComparedEquivalentSetter = (equivalent: ComputedEquivalent | undefined) => {
    const filteredEquivalent = equivalent ? equivalents.filter((slug) => slug !== equivalent.slug) : equivalents
    if (comparedEquivalent) {
      setEquivalents([...filteredEquivalent, comparedEquivalent.slug])
    } else {
      setEquivalents([...filteredEquivalent])
    }
    setBaseValue(100)
    setComparedEquivalent(equivalent)
  }

  // Chauffage
  const [m2, setM2] = useState(63)

  // Distance
  const [km, setKm] = useState(10)

  // Itinéraire
  const [roundTrip, setRoundTrip] = useState(false)

  // Transport
  const [carInfos, setCarInfos] = useState<Record<string, { size: string; engine: string }>>({
    voiturethermique: { size: 'compact', engine: 'diesel' },
    covoituragethermique: { size: 'compact', engine: 'diesel' },
    voitureelectrique: { size: 'compact', engine: 'electrique' },
    covoiturageelectrique: { size: 'compact', engine: 'electrique' },
    voiturehybride: { size: 'compact', engine: 'hybride' },
    covoituragehybride: { size: 'compact', engine: 'hybride' },
    moto: { size: 'petite', engine: 'thermique' },
  })

  const [modes, setModes] = useState<string[]>(
    deplacements
      .filter((deplacement) => !deplacement.ignore)
      .flatMap((transport) =>
        transport.withCarpool && !transport.onlyCarpool ? [`${transport.slug}+1`, transport.slug] : [transport.slug]
      )
  )
  const [comparisonMode, setComparisonMode] = useState<'list' | 'comparison'>('list')
  const [comparison, setComparison] = useState<string[]>(['voiturethermique', 'tgv'])
  const [selected, setSelected] = useState<TransportSimulateur>(onWebsite ? 'itineraire' : 'distance')

  const [teletravailStart, setTeletravailStart] = useState<Point>()
  const [teletravailEnd, setTeletravailEnd] = useState<Point>()

  const [itineraireStart, setItineraireStart] = useState<Point>()
  const [itineraireEnd, setItineraireEnd] = useState<Point>()

  const [distanceCarpool, setDistanceCarpool] = useState<Record<string, number>>({})
  const [itineraireCarpool, setItineraireCarpool] = useState<Record<string, number>>({})
  const [teletravailCarpool, setTeletravailCarpool] = useState<Record<string, number>>({})

  const [distanceDisplayAll, setDistanceDisplayAll] = useState(false)
  const [itineraireDisplayAll, setItineraireDisplayAll] = useState(false)
  const [teletravailDisplayAll, settTletravailDisplayAll] = useState(false)

  // Teletravail
  const [teletravailEquivalents, setTeletravailEquivalents] = useState<string[]>([])
  const [teletravailTransport, setTeletravailTransport] = useState('voiturethermique')
  const [presentiel, setPresentiel] = useState(4)
  const [homeOffice, setHomeOffice] = useState(1)

  // Fruits et legumes
  const [month, setMonth] = useState<number>(new Date().getMonth())
  const [sorting, setSorting] = useState('alph_desc')
  const [search, setSearch] = useState('')

  // VisioConference
  const [visioConferenceSituation, setVisioConferenceSituation] =
    useState<Partial<Record<string, PublicodesExpression | ASTNode>>>(usageNumeriqueDefaultValues)
  const [visioConferenceWithConstruction, setVisioConferenceWithConstruction] = useState(false)

  // Email
  const [emailSituation, setEmailSituation] =
    useState<Partial<Record<string, PublicodesExpression | ASTNode>>>(usageNumeriqueDefaultValues)
  const [emailWithConstruction, setEmailWithConstruction] = useState(false)

  // Streaming
  const [streamingSituation, setStreamingSituation] =
    useState<Partial<Record<string, PublicodesExpression | ASTNode>>>(usageNumeriqueDefaultValues)
  const [streamingWithConstruction, setStreamingWithConstruction] = useState(false)

  // Usage Numérique
  const [usageNumeriqueEquivalents, setUsageNumeriqueEquivalents] = useState<string[]>([])
  const [usageNumeriqueDisplayAll, setUsageNumeriqueDisplayAll] = useState(false)
  const [numberEmails, setNumberEmails] = useState<number>(50)
  const [usageNumeriqueSituation, setUsageNumeriqueSituation] =
    useState<Partial<Record<string, PublicodesExpression | ASTNode>>>(usageNumeriqueDefaultValues)
  const [usageNumeriqueModified, setUsageNumeriqueModified] = useState(false)

  // Numérique
  const [numeriqueDisplayAll, setNumeriqueDisplayAll] = useState(false)

  // Habillement
  const [habillementDisplayAll, setHabillementDisplayAll] = useState(false)

  // Quiz
  const [quizDone, setQuizDone] = useState(false)

  const searchParams = useSearchParams()
  useEffect(() => {
    overscreenTrigger.current = null

    if (!searchParams) {
      return
    }

    const language = searchParams.get('language')
    if (language === 'en' || language === 'es') {
      setLanguage(language)
    } else {
      setLanguage('fr')
    }

    if (searchParams.get('alimentationCategory')) {
      const category = searchParams.get('alimentationCategory') as AlimentationCategories
      if (Object.values(AlimentationCategories).includes(category)) {
        setCategory(category)
      }
    }

    if (searchParams.get('alimentationEquivalents')) {
      const equivalents = searchParams.get('alimentationEquivalents')?.split(',') as string[]
      setCustomList(true)
      setAlimentationEquivalents(equivalents)
    }

    if (searchParams.get('value')) {
      const value = Number(searchParams.get('value') as string)
      if (!Number.isNaN(value)) {
        setBaseValue(value)
      }
    }
    if (searchParams.get('equivalent')) {
      const [slug, carpool] = (searchParams.get('equivalent') || '').split(' ')
      const equivalent = computedEquivalents.find((equivalent) => equivalent.slug === slug)
      setComparedEquivalent(
        equivalent && equivalent.withCarpool
          ? {
              ...equivalent,
              carpool: Number(carpool),
              link: `${equivalent.link}+${carpool}`,
              slug: `${equivalent.slug}+${carpool}`,
              value: equivalent.value / (Number(carpool) + 1),
            }
          : equivalent
      )
    }

    const value = Number.parseFloat(searchParams.get('value') as string)
    if (searchParams.get('comparisons')) {
      const newEquivalents = (searchParams.get('comparisons') as string)
        .replace(/ /g, '+')
        .split(',')
        .filter(
          (slug) =>
            slug.includes('+') ||
            slug === 'random' ||
            computedEquivalents.find((equivalent) => equivalent.slug === slug)
        )
      const randomCount = newEquivalents.filter((slug) => slug === 'random').length
      const randomEquivalents =
        randomCount > 0
          ? getRandomEquivalents(
              Number.isNaN(value) ? 100 : value,
              searchParams.get('equivalent') as string,
              randomCount
            )
          : []
      let randomIndex = 0
      setEquivalents(newEquivalents.map((slug) => (slug === 'random' ? randomEquivalents[randomIndex++] : slug)))
    } else {
      setEquivalents(
        getRandomEquivalents(Number.isNaN(value) ? 100 : value, searchParams.get('equivalent') as string, 3)
      )
    }

    if (searchParams.get('m2')) {
      const m2 = Number.parseInt(searchParams.get('m2') as string)
      if (!Number.isNaN(m2)) {
        setM2(m2)
      }
    }

    if (searchParams.get('km')) {
      const km = Number.parseInt(searchParams.get('km') as string)
      if (!Number.isNaN(km)) {
        setKm(km)
      }
    }

    if (searchParams.get('roundTrip')) {
      setRoundTrip(searchParams.get('roundTrip') === 'true')
    }

    if (searchParams.get('modes')) {
      const modes = (searchParams.get('modes') as string).replace(/ /g, '+').split(',')
      if (modes.length > 0) {
        setModes(modes)
        if (!searchParams.get('comparison')) {
          if (modes.length === 2) {
            setComparison(modes)
          } else {
            const firstComparison = comparisons.find(([slug1, slug2]) => modes.includes(slug1) && modes.includes(slug2))
            if (firstComparison) {
              setComparison(firstComparison)
            }
          }
        }
      }
    }

    if (searchParams.get('defaultMode')) {
      setComparisonMode(searchParams.get('defaultMode') === 'list' ? 'list' : 'comparison')
    } else if (searchParams.get('mode')) {
      setComparisonMode(searchParams.get('mode') === 'list' ? 'list' : 'comparison')
    }

    if (searchParams.get('comparison')) {
      const comparison = searchParams.get('comparison')?.replace(/ /g, '+').split(',') as string[]
      setComparison(comparison)
    }
    if (searchParams.get('transport')) {
      setTeletravailTransport(searchParams.get('transport') as string)
    }
    if (searchParams.get('presentiel')) {
      setPresentiel(Number(searchParams.get('presentiel')))
    }
    if (searchParams.get('homeOffice')) {
      setHomeOffice(Number(searchParams.get('homeOffice')))
    }

    const itineraireStart = (searchParams.get('itineraireStart') || searchParams.get('start')) as string
    const itineraireEnd = (searchParams.get('itineraireEnd') || searchParams.get('end')) as string

    if (onWebsite && !itineraireStart && !itineraireEnd) {
      const defautAddresses = defaultAddresses[Math.floor(Math.random() * defaultAddresses.length)]
      setItineraireStart(defautAddresses[0])
      setItineraireEnd(defautAddresses[1])
    } else {
      completeAddress(setItineraireStart, itineraireStart)
      completeAddress(setItineraireEnd, itineraireEnd)
    }
    completeAddress(setTeletravailStart, (searchParams.get('start') || searchParams.get('teletravailStart')) as string)
    completeAddress(setTeletravailEnd, (searchParams.get('end') || searchParams.get('teletravailEnd')) as string)

    if (searchParams.get('month')) {
      const monthIndex = Number.parseInt(searchParams.get('month') as string)
      if (!Number.isNaN(monthIndex)) {
        setMonth(monthIndex)
      } else {
        setMonth(slugs.indexOf(searchParams.get('month') as string))
      }
    }

    if (searchParams.get('emails')) {
      setNumberEmails(getInt(searchParams, 'emails'))
    }

    const situation: Partial<Record<string, PublicodesExpression | ASTNode>> = { ...usageNumeriqueDefaultValues }
    if (searchParams.get('email . appareil')) {
      situation['email . appareil'] = searchParams.get('email . appareil') as string
    }
    if (searchParams.get('email . transmission . émetteur . réseau') || searchParams.get('email . réseau')) {
      situation['email . réseau'] =
        (searchParams.get('email . transmission . émetteur . réseau') as string) ||
        (searchParams.get('email . réseau') as string)
    }

    if (searchParams.get('email . taille')) {
      situation['email . taille'] = getFloat(searchParams, 'email . taille')
    }

    if (searchParams.get('streaming . durée')) {
      situation['streaming . durée'] = getInt(searchParams, 'streaming . durée')
    }

    if (searchParams.get('streaming . appareil')) {
      situation['streaming . appareil'] = searchParams.get('streaming . appareil') as string
    }

    if (searchParams.get('streaming . transmission . réseau') || searchParams.get('streaming . réseau')) {
      situation['streaming . réseau'] =
        (searchParams.get('streaming . transmission . réseau') as string) ||
        (searchParams.get('streaming . réseau') as string)
    }

    if (searchParams.get('streaming . qualité')) {
      situation['streaming . qualité'] = searchParams.get('streaming . qualité') as string
    }

    if (searchParams.get('visio . durée')) {
      situation['visio . durée'] = getInt(searchParams, 'visio . durée')
    }

    if (searchParams.get('visio . appareil')) {
      situation['visio . appareil'] = searchParams.get('visio . appareil') as string
    }

    if (searchParams.get('visio . emplacements')) {
      situation['visio . emplacements'] = getInt(searchParams, 'visio . emplacements')
    }

    if (searchParams.get('visio . transmission . réseau') || searchParams.get('visio . réseau')) {
      situation['visio . réseau'] =
        (searchParams.get('visio . transmission . réseau') as string) || (searchParams.get('visio . réseau') as string)
    }

    if (searchParams.get('visio . qualité')) {
      situation['visio . qualité'] = searchParams.get('visio . qualité') as string
    }

    setUsageNumeriqueSituation(situation)

    if (searchParams.get('withFabrication')) {
      setWithFabrication(searchParams.get('withFabrication') === 'true')
    }
    if (searchParams.get('types')) {
      const allTypes = (searchParams.get('types') as string).split(',') as LivraisonType[]
      setTypes(allTypes)
      setType(allTypes[0])
    }
    if (searchParams.get('modes')) {
      setLivraisonModes((searchParams.get('modes') as string).split(',') as LivraisonMode[])
    }
  }, [searchParams, onWebsite])

  return (
    <ParamContext.Provider
      value={{
        faqAnchor,
        setFaqAnchor,
        hideActions,
        setHideActions,
        overscreen,
        setOverscreen: setOverscreeInternal,
        theme,
        setTheme,
        language,
        setLanguage,
        alimentation: {
          category,
          setCategory,
          customList,
          setCustomList,
          equivalents: alimentationEquivalents,
          setEquivalents: setAlimentationEquivalents,
        },
        livraison: {
          withFabrication,
          setWithFabrication,
          distance,
          setDistance,
          transport,
          setTransport,
          type,
          setType,
          types,
          modes: livraisonModes,
        },
        comparateur: {
          weight: comparedEquivalent ? comparedEquivalent.value / (comparedEquivalent.percentage ? 100 : 1) : 1,
          baseValue,
          setBaseValue,
          equivalents,
          setEquivalents,
          tiles,
          setTiles,
          comparedEquivalent,
          setComparedEquivalent: internalComparedEquivalentSetter,
          modified: comparateurModified,
          setModified: setComparateurModified,
        },
        transport: {
          comparisonMode,
          setComparisonMode,
          comparison,
          setComparison,
          modes,
          setModes,
          selected,
          setSelected,
          carInfos,
          setCarInfos,
        },
        distance: {
          km,
          setKm,
          carpool: distanceCarpool,
          setCarpool: setDistanceCarpool,
          displayAll: distanceDisplayAll,
          setDisplayAll: setDistanceDisplayAll,
        },
        itineraire: {
          roundTrip,
          setRoundTrip,
          start: itineraireStart,
          setStart: setItineraireStart,
          end: itineraireEnd,
          setEnd: setItineraireEnd,
          carpool: itineraireCarpool,
          setCarpool: setItineraireCarpool,
          displayAll: itineraireDisplayAll,
          setDisplayAll: setItineraireDisplayAll,
        },
        teletravail: {
          start: teletravailStart,
          setStart: setTeletravailStart,
          end: teletravailEnd,
          setEnd: setTeletravailEnd,
          carpool: teletravailCarpool,
          setCarpool: setTeletravailCarpool,
          displayAll: teletravailDisplayAll,
          setDisplayAll: settTletravailDisplayAll,
          transport: teletravailTransport,
          setTransport: setTeletravailTransport,
          presentiel,
          setPresentiel,
          homeOffice,
          setHomeOffice,
          equivalents: teletravailEquivalents,
          setEquivalents: setTeletravailEquivalents,
        },
        chauffage: {
          m2,
          setM2,
        },
        fruitsetlegumes: {
          month,
          setMonth,
          sorting,
          setSorting,
          search,
          setSearch,
        },
        usageNumerique: {
          displayAll: usageNumeriqueDisplayAll,
          setDisplayAll: setUsageNumeriqueDisplayAll,
          numberEmails,
          setNumberEmails,
          situation: usageNumeriqueSituation,
          setSituation: setUsageNumeriqueSituation,
          equivalents: usageNumeriqueEquivalents,
          setEquivalents: setUsageNumeriqueEquivalents,
          modified: usageNumeriqueModified,
          setModified: setUsageNumeriqueModified,
        },
        visio: {
          situation: visioConferenceSituation,
          setSituation: setVisioConferenceSituation,
          withConstruction: visioConferenceWithConstruction,
          setWithConstruction: setVisioConferenceWithConstruction,
        },
        email: {
          situation: emailSituation,
          setSituation: setEmailSituation,
          withConstruction: emailWithConstruction,
          setWithConstruction: setEmailWithConstruction,
        },
        streaming: {
          situation: streamingSituation,
          setSituation: setStreamingSituation,
          withConstruction: streamingWithConstruction,
          setWithConstruction: setStreamingWithConstruction,
        },
        numerique: {
          displayAll: numeriqueDisplayAll,
          setDisplayAll: setNumeriqueDisplayAll,
        },
        habillement: {
          displayAll: habillementDisplayAll,
          setDisplayAll: setHabillementDisplayAll,
        },
        quiz: {
          done: quizDone,
          setDone: setQuizDone,
        },
      }}>
      {children}
    </ParamContext.Provider>
  )
}

const useParamContext = () => {
  const context = useContext(ParamContext)

  if (!context) {
    throw new Error('useParamContext has to be used within <ParamProvider>')
  }

  return context
}

export default useParamContext
