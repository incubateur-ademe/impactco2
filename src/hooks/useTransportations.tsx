import { useMemo } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import type { DeplacementType } from 'types/equivalent'
import type { ComputedEquivalent, Equivalent, Language } from 'types/equivalent'
import type { TransportSimulateur } from 'types/transport'
import { deplacements } from 'data/categories/deplacement'
import { filterByDistance } from 'src/utils/transport'
import { getComparisonSlug, getName, personNumber } from 'utils/Equivalent/equivalent'
import { computeECV } from 'utils/computeECV'
import formatNumber from 'utils/formatNumber'
import formatUsage from 'utils/formatUsage'
import { track } from 'utils/matomo'

type TransportationEquivalent = ComputedEquivalent & {
  usage: number
  onClick: () => void
}

type TransportationParams = {
  carInfos: Record<string, { size: string; engine: string }>
  carpool: Record<string, number>
  comparisonMode: string
  displayAll: boolean
  itineraries?: Record<DeplacementType, number> | null
  km: number
  language: Language
  modes: string[]
  roundTrip: boolean
  tracking: string
}

const getDistance = (type: Equivalent['type'], itineraries: TransportationParams['itineraries'], km: number) =>
  itineraries && type ? itineraries[type] : km

const selectDistanceEquivalent = (equivalent: Equivalent, distance: number) => {
  if (!equivalent.ecvs) {
    return equivalent
  }

  const currentECV = equivalent.ecvs.find((value) => (value.display?.max ? value.display.max >= distance : true))
  if (!currentECV) {
    return equivalent
  }

  return {
    ...equivalent,
    ...currentECV,
    slug: `${equivalent.slug}-${currentECV.subtitle}`,
  }
}

const computeEquivalent = (equivalent: Equivalent, distance: number, language: Language, tracking: string) => ({
  ...equivalent,
  link: `/outils/transport/${equivalent.slug}`,
  name: getName(language, { ...equivalent, carpool: 0 }),
  value: computeECV(equivalent) * distance,
  usage: formatUsage(equivalent) * distance,
  onClick: () => track(tracking, 'Navigation equivalent', equivalent.slug),
})

const getRealEquivalent = (
  equivalent: TransportationEquivalent,
  equivalentsBySlug: Map<string, TransportationEquivalent>,
  carInfos: TransportationParams['carInfos']
) => {
  const carInfo = carInfos[equivalent.slug]
  if (!carInfo) {
    return equivalent
  }

  const slug = equivalent.slug.startsWith('voiture')
    ? `voiture-${carInfo.size}-${carInfo.engine}`
    : carInfo.size === 'moyenne'
      ? 'moto'
      : `moto-${carInfo.size}`

  return equivalentsBySlug.get(slug) || equivalent
}

const expandCarpoolOptions = (
  equivalent: TransportationEquivalent,
  equivalentsBySlug: Map<string, TransportationEquivalent>,
  { carInfos, carpool, language, itineraries }: TransportationParams,
  distance: number,
  roundTripFactor: number
) => {
  const realEquivalent = getRealEquivalent(equivalent, equivalentsBySlug, carInfos)
  const initialValue =
    equivalent.slug === 'moto' ? (equivalentsBySlug.get('moto-petite')?.value ?? equivalent.value) : equivalent.value

  const carpoolCarInfo = carInfos[`covoiturage${equivalent.slug.replace('voiture', '')}`]
  const carpoolEquivalent =
    (carpoolCarInfo && equivalentsBySlug.get(`voiture-${carpoolCarInfo.size}-${carpoolCarInfo.engine}`)) || equivalent
  const carpoolSelected =
    equivalent.withCarpool && carpool[equivalent.slug] !== undefined ? carpool[equivalent.slug] : 1
  const distanceText = itineraries ? ` - ${formatNumber(distance * roundTripFactor).toLocaleString()} km` : ''

  if (!carpoolEquivalent.withCarpool) {
    return [
      {
        ...realEquivalent,
        default: equivalent.default,
        ignore: equivalent.ignore,
        name: `${equivalent.name}${distanceText}`,
        slug: equivalent.slug,
        initialValue,
      },
    ]
  }

  const carpoolEquivalents = Array.from({ length: 4 }, (_, index) => index + 1).map((carpoolValue) => ({
    ...carpoolEquivalent,
    id: (carpoolEquivalent.id || 0) + carpoolValue,
    default: equivalent.default,
    ignore: equivalent.ignore || carpoolValue !== carpoolSelected,
    slug: `${equivalent.slug}+${carpoolValue}`,
    carpool: carpoolValue,
    name: `${getName(language, { ...equivalent, carpool: carpoolValue })} (${personNumber[carpoolValue + 1][language]})${distanceText}`,
    initialValue: initialValue / 2,
    value: carpoolEquivalent.value / (carpoolValue + 1),
    ecv: carpoolEquivalent.ecv?.map((ecv) => ({ ...ecv, value: ecv.value / (carpoolValue + 1) })),
    usage: carpoolEquivalent.usage / (carpoolValue + 1),
    link: `${carpoolEquivalent.link}+${carpoolValue}`,
  }))

  const singlePassengerEquivalent = equivalent.onlyCarpool
    ? {
        ...realEquivalent,
        default: equivalent.default,
        ignore: equivalent.ignore || carpoolSelected !== 0,
        carpool: 0,
        name: `${equivalent.name} (${personNumber[1][language]})${distanceText}`,
        slug: equivalent.slug,
        initialValue: initialValue / 2,
      }
    : {
        ...realEquivalent,
        default: equivalent.default,
        ignore: equivalent.ignore,
        name: `${equivalent.name} (${personNumber[1][language]})${distanceText}`,
        slug: equivalent.slug,
        initialValue,
      }

  return [...carpoolEquivalents, singlePassengerEquivalent]
}

const isModeSelected = (equivalent: ComputedEquivalent, modes: string[]) => {
  // Carpool case, check slug+1
  const infos = equivalent.slug.split('+')
  let slug = infos[0]
  if (equivalent.slug.startsWith('voiture-')) {
    if (equivalent.slug.includes('hybride')) {
      slug = 'voiturehybride'
    } else if (equivalent.slug.includes('electrique')) {
      slug = 'voitureelectrique'
    } else {
      slug = 'voiturethermique'
    }
  }

  if ('carpool' in equivalent && equivalent.carpool && !equivalent.onlyCarpool) {
    return modes.includes(`${slug}+1`)
  }

  // Without carpool, check slug
  return modes.includes(getComparisonSlug(slug))
}

const buildTransportationEquivalents = (params: TransportationParams) => {
  const { comparisonMode, displayAll, itineraries, km, language, modes, roundTrip, tracking } = params
  const roundTripFactor = itineraries && roundTrip ? 2 : 1

  const equivalentsBySlug = new Map<string, TransportationEquivalent>()
  const transportationEquivalents =
    itineraries || km
      ? deplacements.flatMap((sourceEquivalent) => {
          const distance = getDistance(sourceEquivalent.type, itineraries, km)
          if (!distance) {
            return []
          }

          const equivalent = selectDistanceEquivalent(sourceEquivalent, distance)
          const result = {
            equivalent: computeEquivalent(equivalent, distance * roundTripFactor, language, tracking),
            distance,
          }
          if (!equivalentsBySlug.has(equivalent.slug)) {
            equivalentsBySlug.set(equivalent.slug, result.equivalent)
          }
          return [result]
        })
      : []

  const allEquivalents = transportationEquivalents
    .flatMap(({ equivalent, distance }) =>
      expandCarpoolOptions(equivalent, equivalentsBySlug, params, distance, roundTripFactor).map(
        (expandedEquivalent) => ({ equivalent: expandedEquivalent, distance })
      )
    )
    .filter(({ equivalent }) => isModeSelected(equivalent, modes))

  const equivalents =
    displayAll || comparisonMode === 'comparison'
      ? allEquivalents
      : allEquivalents
          .filter(({ equivalent }) => equivalent.default)
          .filter(({ equivalent, distance }) => filterByDistance(equivalent.display, distance))

  return {
    hasMore: (displayAll || allEquivalents.length > equivalents.length) && equivalents.length !== 0,
    equivalents: (equivalents.length === 0 ? allEquivalents : equivalents).map(({ equivalent }) => equivalent),
  }
}

export default function useTransportations(
  tracking: string,
  type: TransportSimulateur,
  itineraries?: Record<DeplacementType, number> | null
) {
  const {
    transport: { carInfos, modes, comparisonMode },
    distance: { km },
    itineraire: { roundTrip },
    language,
    [type]: { displayAll, carpool },
  } = useParamContext()

  return useMemo(
    () =>
      buildTransportationEquivalents({
        carInfos,
        carpool,
        comparisonMode,
        displayAll,
        itineraries,
        km,
        language,
        modes,
        roundTrip,
        tracking,
      }),
    [carInfos, carpool, comparisonMode, displayAll, itineraries, km, language, modes, roundTrip, tracking]
  )
}
