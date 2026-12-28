import { useTranslations } from 'next-intl'
import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useMemo } from 'react'
import type { ComputedEquivalent } from 'types/equivalent'
import { computedEquivalents } from 'data/categories/computedEquivalents'
import { deplacements } from 'data/categories/deplacement'
import { getEquivalentWithCarpool } from 'utils/carpool'
import SelectEquivalent from 'components/form/SelectEquivalent'
import customStyles from './CustomParam.module.css'
import styles from './TransportListParam.module.css'

const equivalents = computedEquivalents('transport', deplacements).flatMap(getEquivalentWithCarpool)

const findNextEquivalent = (equivalents: ComputedEquivalent[], comparison: string) => {
  const [slug] = comparison.split('+')
  let equivalent = equivalents.find((equivalent) => {
    const [equivalentSlug] = equivalent.slug.split('+')
    return slug !== equivalentSlug
  })
  if (equivalent) {
    return equivalent.slug
  }

  equivalent = equivalents.find((equivalent) => slug !== equivalent.slug)
  if (equivalent) {
    return equivalent.slug
  }

  return equivalents[0].slug
}

const TransportComparison = ({
  comparison,
  setComparison,
  modes,
}: {
  comparison: string[]
  setComparison: Dispatch<SetStateAction<string[]>>
  modes: string[]
}) => {
  const t = useTranslations('overscreen.transport')

  const filteredEquivalents = useMemo(
    () =>
      equivalents
        .filter((equivalent) => {
          const infos = equivalent.slug.split('+')
          let slug = infos[0]
          if (equivalent.slug.startsWith('voiture-')) {
            if (equivalent.slug.includes('hybride')) {
              slug = `voiturehybride`
            } else if (equivalent.slug.includes('electrique')) {
              slug = `voitureelectrique`
            } else {
              slug = 'voiturethermique'
            }
          }
          return infos[1] ? modes.includes(`${slug}+1`) : modes.includes(slug)
        })
        .sort((a, b) => a.slug.localeCompare(b.slug)),
    [modes]
  )

  const equivalent1 = useMemo(
    () =>
      comparison.length > 0 ? filteredEquivalents.find((deplacement) => deplacement.slug === comparison[0]) : null,
    [comparison, filteredEquivalents]
  )
  const equivalent2 = useMemo(
    () =>
      comparison.length > 1 ? filteredEquivalents.find((deplacement) => deplacement.slug === comparison[1]) : null,
    [comparison, filteredEquivalents]
  )

  useEffect(() => {
    if (!equivalent1 && !equivalent2) {
      if (filteredEquivalents.length >= 2) {
        setComparison([filteredEquivalents[0].slug, filteredEquivalents[1].slug])
      }
    } else if (!equivalent1) {
      setComparison([findNextEquivalent(filteredEquivalents, comparison[1]), comparison[1]])
    } else if (!equivalent2) {
      setComparison([comparison[0], findNextEquivalent(filteredEquivalents, comparison[0])])
    }
  }, [equivalent1, equivalent2])

  return (
    <fieldset>
      <legend className={customStyles.title}>
        {t('comparison-title')}
        <p className={customStyles.hint}>{t('comparison-hint')}</p>
      </legend>
      <div className={styles.modes}>
        <div className={styles.select}>
          {equivalent1 && (
            <SelectEquivalent
              id='comparison-1'
              equivalents={filteredEquivalents}
              value={comparison[0]}
              onChange={(event) => {
                setComparison([event.target.value, comparison[1]])
              }}
            />
          )}
        </div>
        <div className={styles.select}>
          {equivalent2 && (
            <SelectEquivalent
              id='comparison-2'
              equivalents={filteredEquivalents}
              value={comparison[1]}
              onChange={(event) => {
                setComparison([comparison[0], event.target.value])
              }}
            />
          )}
        </div>
      </div>
    </fieldset>
  )
}

export default TransportComparison
