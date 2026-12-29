'use client'

import classNames from 'classnames'
import { useEffect, useState } from 'react'
import type { Language } from 'types/equivalent'
import { getName } from 'utils/Equivalent/equivalent'
import formatNumber from 'utils/formatNumber'
import { getNumberPrecision } from 'utils/formatNumberPrecision'
import CloseIcon from 'components/base/icons/close'
import InformationIcon from 'components/base/icons/information'
import { getValues } from '../SimpleValue'
import styles from './Disclaimer.module.css'

const getDisclaimer = (language: Language, comparisons: string[], factor: number) => {
  const equivalent = comparisons.length === 1 && comparisons[0] !== 'random' ? getValues(comparisons[0], 1) : ''

  if (language === 'en') {
    return equivalent
      ? `CO2e corresponds to the carbon impact of ${formatNumber(factor)} ${getName(language, { slug: equivalent.slug, ...equivalent.equivalent }, true, factor)}.`
      : comparisons.length === 1
        ? `CO2e corresponds to the carbon impact of the equivalent listed in this tag.`
        : `CO2e corresponds to the carbon impact of the ${comparisons.length} equivalents listed in this tag.`
  }

  if (language === 'es') {
    return equivalent
      ? `de CO2e corresponden al impacto de carbono de ${formatNumber(factor)} ${getName(language, { slug: equivalent.slug, ...equivalent.equivalent }, true, factor)}`
      : comparisons.length === 1
        ? `de CO2e corresponden al impacto de carbono del equivalente enumerado en esta etiqueta.`
        : `de CO2e corresponden al impacto de carbono de los ${comparisons.length} equivalentes enumerados en esta etiqueta`
  }

  return equivalent
    ? `CO2e correspondent à l’impact carbone de ${formatNumber(factor)} ${getName(language, { slug: equivalent.slug, ...equivalent.equivalent }, true, factor)}`
    : comparisons.length === 1
      ? `CO2e correspondent à l’impact carbone de l'équivalent listé dans cette étiquette.`
      : `CO2e correspondent à l’impact carbone des ${comparisons.length} équivalents listés dans cette étiquette.`
}

const basis = {
  fr: 'L’ADEME garantit exclusivement',
  en: 'ADEME exclusively guarantees',
  es: 'ADEME garantiza exclusivamente',
} as Record<Language, string>

const ques = {
  fr: 'que ',
  en: 'that ',
  es: 'que ',
} as Record<Language, string>

const Disclaimer = ({
  id,
  comparisons,
  language,
  baseValue,
  column,
}: {
  id: string
  comparisons: string[]
  language: Language
  baseValue: number
  column?: boolean
}) => {
  const { unit, value } = getNumberPrecision(baseValue / 1000)

  const [display, setDisplay] = useState(false)
  const [factor, setFactor] = useState<number | null>(
    comparisons.length !== 1 || comparisons[0] === 'random'
      ? null
      : getValues(comparisons[0], value)?.equivalent.value || null
  )

  useEffect(() => {
    setFactor(
      comparisons.length !== 1 || comparisons[0] === 'random'
        ? null
        : getValues(comparisons[0], value)?.equivalent.value || null
    )
  }, [comparisons, value])

  return (
    <>
      {display && (
        <div
          className={classNames(styles.disclaimer, { [styles.disclaimerColumn]: column })}
          id={`etiquette-${id}-disclaimer`}>
          {basis[language]}
          <br />
          {ques[language]} {value} {unit} {getDisclaimer(language, comparisons, factor ? baseValue / factor : 0)}
        </div>
      )}
      <button
        aria-controls={`etiquette-${id}-disclaimer`}
        aria-expanded={display}
        title='Afficher les informations de contenus'
        className={classNames(styles.button, { [styles.opened]: display, [styles.buttonColumn]: column })}
        onClick={() => setDisplay(!display)}>
        {display ? <CloseIcon /> : <InformationIcon />}
      </button>
    </>
  )
}

export default Disclaimer
