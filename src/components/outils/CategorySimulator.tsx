'use client'
import classNames from 'classnames'
import { useTranslations } from 'next-intl'
import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Params } from 'src/providers/ParamProvider'
import useParamContext from 'src/providers/ParamProvider'
import useTrackingContext from 'src/providers/TrackingProvider'
import type { ComputedEquivalent } from 'types/equivalent'
import type { TransportSimulateur } from 'types/transport'
import { getName } from 'utils/Equivalent/equivalent'
import formatNumber from 'utils/formatNumber'
import formatUsage from 'utils/formatUsage'
import EquivalentIcon from 'components/base/EquivalentIcon'
import LocalNumber from 'components/base/LocalNumber'
import Link from 'components/base/buttons/Link'
import HelpIcon from 'components/base/icons/help'
import CategoryBar from './CategoryBar'
import CategoryDisplayAll from './CategoryDisplayAll'
import LivraisonType from './livraison/LivraisonType'
import Carpool from './transport/Carpool'
import barStyles from './CategoryBar.module.css'
import styles from './CategorySimulator.module.css'

const getValue = (equivalent: ComputedEquivalent, params: Params, type?: TransportSimulateur) => {
  if (type && equivalent.initialValue) {
    const carpool = params[type].carpool[equivalent.slug] || 1
    return equivalent.initialValue / (carpool + 1)
  }

  const distance = params.livraison.distance[equivalent.slug]
  const transport = params.livraison.transport[equivalent.slug]
  if (distance && transport && equivalent.initialValue) {
    return equivalent.initialValue
  }

  return equivalent.value
}

const livraisonECVs = [54, 55]
const deplacementECVs = [56, 57]

const computeLegends = (equivalents: ComputedEquivalent[]) => {
  if (!equivalents) {
    return null
  }

  if (
    equivalents.some(
      (equivalent) =>
        'ecv' in equivalent && equivalent.ecv && equivalent.ecv?.some((ecv) => livraisonECVs.includes(ecv.id))
    )
  ) {
    const livraisonECVs = []
    if (
      equivalents.some(
        (equivalent) => 'ecv' in equivalent && equivalent.ecv && equivalent.ecv?.some((ecv) => ecv.id === 58)
      )
    ) {
      livraisonECVs.push({ label: 'fabrication', style: 'gray' })
    }

    livraisonECVs.push({ label: 'logistique', style: 'plain', hasSeparator: livraisonECVs.length > 0 })

    if (equivalents.some((equivalent) => equivalent.livraison)) {
      livraisonECVs.push({ label: 'deplacement', style: 'stripped', hasSeparator: true })
    }
    return livraisonECVs
  }

  if (equivalents.some((equivalent) => formatUsage(equivalent))) {
    return [
      { label: 'construction', style: 'plain' },
      { label: 'usage', style: 'stripped', hasSeparator: true },
    ]
  }
}

const getDetail = (equivalent: ComputedEquivalent) => {
  if ('ecv' in equivalent && equivalent.ecv && equivalent.ecv?.some((ecv) => livraisonECVs.includes(ecv.id))) {
    const deplacement =
      (100 *
        equivalent.ecv.filter((ecv) => deplacementECVs.includes(ecv.id)).reduce((acc, ecv) => acc + ecv.value, 0)) /
      equivalent.value
    if (equivalent.ecv.some((ecv) => ecv.id === 58)) {
      const fabrication = (100 * (equivalent.ecv.find((ecv) => ecv.id === 58)?.value || 0)) / equivalent.value
      return [
        { label: 'fabrication', value: fabrication },
        { label: 'logistique', value: 100 - fabrication - deplacement },
        { label: 'deplacement', value: deplacement },
      ]
    } else {
      return [
        { label: 'logistique', value: 100 - deplacement },
        { label: 'deplacement', value: deplacement },
      ]
    }
  }

  const usage = formatUsage(equivalent)
  const percent = (100 * usage) / equivalent.value
  return [
    { label: 'usage', value: percent },
    { label: 'construction', value: 100 - percent },
  ]
}

const CategorySimulator = ({
  id,
  tracking,
  equivalents,
  displayAll,
  setDisplayAll,
  moreText,
  withSimulator,
  type,
  reverse,
  forceLegendDown,
  withFaq,
}: {
  id?: string
  tracking: string
  equivalents: ComputedEquivalent[]
  displayAll?: boolean
  setDisplayAll?: Dispatch<SetStateAction<boolean>>
  moreText?: string
  withSimulator?: boolean
  type?: TransportSimulateur
  reverse?: boolean
  forceLegendDown?: boolean
  withFaq?: boolean
}) => {
  const { trackOnce } = useTrackingContext()
  const params = useParamContext()
  const t = useTranslations('category-simulator')
  const tUnit = useTranslations('unit')

  const ref = useRef<HTMLUListElement>(null)
  const firstElementRef = useRef<HTMLAnchorElement>(null)
  const max = Math.max.apply(
    null,
    equivalents?.filter((equivalent) => !equivalent.ignore).map((equivalent) => equivalent.value) || []
  )
  const legends = useMemo(() => computeLegends(equivalents), [equivalents])
  const [basePercent, setBasePercent] = useState(80)
  const [legendRelative, setLegendRelative] = useState(false)
  const initialParams = useMemo(() => params, [])

  useEffect(() => {
    const onResize = () => {
      if (typeof ref !== 'function' && ref && ref.current && ref.current.parentElement) {
        const { width } = ref.current.parentElement.getBoundingClientRect()
        setBasePercent(width > 750 ? 80 : width > 700 ? 75 : width > 600 ? 70 : width > 450 ? 60 : 50)
        setLegendRelative((max && equivalents[0]?.value / max > 0.6) || false)
      }
    }
    onResize()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [equivalents, ref, max])

  useEffect(() => {
    if (displayAll && firstElementRef.current) {
      firstElementRef.current.focus()
    }
  }, [displayAll, firstElementRef])

  return (
    <div className={styles.container}>
      <ul ref={ref} id={`category-${id || ''}-equivalents-list`}>
        {equivalents &&
          equivalents
            .filter((equivalent) => !equivalent.ignore)
            .sort((a, b) => (getValue(a, initialParams, type) - getValue(b, initialParams, type)) * (reverse ? -1 : 1))
            .map((equivalent, index) => {
              const detail = getDetail(equivalent)
              const barExplanation = detail.map(({ label, value }) => `${label} : ${value.toFixed(0)}%`).join(', ')
              const percent = max ? (basePercent * equivalent.value) / max : 0
              const size = percent < 70 ? 'large' : percent < 80 ? 'medium' : 'small'
              return (
                <li
                  key={equivalent.carpool ? `${equivalent.slug}-carpool` : equivalent.slug}
                  className={classNames(styles.equivalent, { [styles.noFirst]: withSimulator })}>
                  <Link
                    ref={index === 0 ? firstElementRef : undefined}
                    data-testid='category-link'
                    href={equivalent.link}
                    className={styles.link}
                    aria-live='polite'
                    aria-label={`${equivalent.name || getName(params.language, equivalent)} ${formatNumber(equivalent.value)} kg CO₂e${type ? ` ${tUnit('par')} ${t('perPerson.large')}` : ''} (${barExplanation})`}
                    onClick={() => trackOnce('ClickEquivalent')}>
                    <EquivalentIcon equivalent={equivalent} height={3} />
                    <div className={styles.content} data-testid={`category-${equivalent.slug}`}>
                      <p className={styles.name}>{equivalent.name || getName(params.language, equivalent)}</p>
                      <div className={styles.data}>
                        {equivalent.value !== 0 && (
                          <CategoryBar
                            width={max ? `${percent}%` : '0px'}
                            segments={
                              legends?.flatMap((legend) => {
                                const value = detail.find(({ label }) => legend.label === label)?.value
                                return value !== undefined && value > 0 ? [{ ...legend, value }] : []
                              }) || [
                                {
                                  label: 'main',
                                  style: 'plain',
                                  value: 100,
                                },
                              ]
                            }
                          />
                        )}
                        <p>
                          <span className={styles.value} data-testid={`category-${equivalent.slug}-value`}>
                            <LocalNumber number={formatNumber(equivalent.value)} />
                          </span>{' '}
                          kg CO₂e{type && <span className={styles.perPerson}> / {t(`perPerson.${size}`)}</span>}
                        </p>
                      </div>
                      {legends && <p className='ico2-hidden'>{barExplanation}</p>}
                    </div>
                  </Link>
                  {(equivalent.slug.startsWith('voiture') ||
                    equivalent.slug.startsWith('moto') ||
                    equivalent.slug.startsWith('van') ||
                    equivalent.slug.startsWith('campingcar')) &&
                    type && <Carpool carpoolValue={equivalent.carpool} type={type} equivalent={equivalent} />}
                  {!!equivalent.livraison && <LivraisonType equivalent={equivalent} />}
                </li>
              )
            })}
      </ul>
      {setDisplayAll && displayAll !== undefined && moreText && (
        <CategoryDisplayAll
          id={id}
          tracking={tracking}
          displayAll={displayAll}
          setDisplayAll={(value) => {
            setDisplayAll(value)
            trackOnce('DisplayAll')
          }}
          displayAllText={t(`${moreText}.display`)}
          hideAllText={t(`${moreText}.hide`)}
        />
      )}
      {legends && (
        <div
          className={classNames(styles.legend, {
            [styles.legendRelative]:
              equivalents[0]?.carpool || equivalents[1]?.carpool || legendRelative || forceLegendDown,
          })}>
          {legends.map((legend) => (
            <div key={legend.label}>
              <div
                className={classNames(barStyles[legend.style], barStyles[`${legend.style}Legend`], styles.legendBar)}
              />
              <p>{t(`legend.${legend.label}`)}</p>
            </div>
          ))}
          {withFaq && (
            <button
              onClick={() => {
                params.setFaqAnchor('A quoi ça correspond')
                params.setOverscreen('transport', 'faq')
              }}
              className={styles.faqLegend}
              aria-label={t('legend.faq')}
              title={t('legend.faq')}>
              <HelpIcon />
              <p className={styles.faqLegendTitle}>{t('legend.faq')}</p>
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default CategorySimulator
