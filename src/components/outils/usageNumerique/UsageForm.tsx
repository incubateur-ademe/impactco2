'use client'

import { useTranslations } from 'next-intl'
import type { SetStateAction } from 'preact/compat'
import type { Dispatch } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import useTrackingContext from 'src/providers/TrackingProvider'
import { track } from 'utils/matomo'
import HiddenLabel from 'components/form/HiddenLabel'
import NumberInput from 'components/form/NumberInput'
import Select from 'components/form/Select'
import { usageNumeriqueConfig } from './config'
import styles from './UsageForm.module.css'

const UsageForm = ({
  slug,
  engineValue,
  value,
  setValue,
}: {
  slug: 'email' | 'visio' | 'streaming'
  engineValue?: string
  value?: number
  setValue?: Dispatch<SetStateAction<number>>
}) => {
  const { trackOnce } = useTrackingContext()
  const {
    usageNumerique: { situation, setSituation, setModified },
  } = useParamContext()

  const t = useTranslations('usage-numerique')
  const tEquivalent = useTranslations('equivalent.usage-numerique')
  const values = usageNumeriqueConfig[slug]
  return (
    <div className={styles.container}>
      <label htmlFor={`input-main-value-${slug}`}>
        <b>{t(`${slug}-title`)}</b> {t('by-week')}
      </label>
      <div className={styles.inputs}>
        <div className={styles.firstRow}>
          <NumberInput
            id={`main-value-${slug}`}
            unit={`${t(values.unit)}${(engineValue ? (situation[engineValue] as number) / 60 : (value as number) > 1) ? 's' : ''}`}
            value={engineValue ? (situation[engineValue] as number) / 60 : (value as number)}
            setValue={(newValue) => {
              setModified(true)
              track('Usage numérique', `Input ${slug} value`, newValue.toString())
              trackOnce(`Input ${slug} value`)
              if (engineValue) {
                setSituation({ ...situation, [engineValue]: (newValue * 60).toString() })
              } else if (setValue) {
                setValue(newValue)
              }
            }}
          />
          <HiddenLabel htmlFor={`text-select-appareil-${slug}`}>
            Appareil utilisé pour {tEquivalent(`${slug}-title`)}
          </HiddenLabel>
          <Select
            id={`appareil-${slug}`}
            title={`Appareil utilisé pour ${tEquivalent(`${slug}-title`)}`}
            value={situation[values.device] as string}
            onChange={(event) => {
              setModified(true)
              track('Usage numérique', `Select ${slug} appareil`, event.target.value)
              trackOnce(`Select ${slug} appareil`)
              setSituation({ ...situation, [values.device]: event.target.value })
            }}>
            {values.appareils.map((option) => (
              <option key={option} value={`'${option}'`}>
                {t(option)}
              </option>
            ))}
          </Select>
        </div>
        <div className={styles.secondRow}>
          <HiddenLabel htmlFor={`text-select-type-${slug}`}>Type d'{tEquivalent(`${slug}-title`)}</HiddenLabel>
          <Select
            id={`type-${slug}`}
            title={`Type d'${tEquivalent(`${slug}-title`)}`}
            value={situation[values.type] as string}
            onChange={(event) => {
              setModified(true)
              track('Usage numérique', `Select ${slug} type`, event.target.value)
              trackOnce(`Select ${slug} type`)
              setSituation({ ...situation, [values.type]: event.target.value })
            }}>
            {values.types.map((option) => (
              <option key={option} value={`'${option}'`}>
                {t(option.toString().replace(/\./g, ''))}
              </option>
            ))}
          </Select>
          <HiddenLabel htmlFor={`text-select-network-${slug}`}>
            Réseaux utilisé pour {tEquivalent(`${slug}-title`)}
          </HiddenLabel>
          <Select
            id={`network-${slug}`}
            title={`Réseaux utilisé pour ${tEquivalent(`${slug}-title`)}`}
            value={situation[values.network] as string}
            onChange={(event) => {
              setModified(true)
              track('Usage numérique', `Select ${slug} réseau`, event.target.value)
              trackOnce(`Select ${slug} réseau`)
              setSituation({ ...situation, [values.network]: event.target.value })
            }}>
            {values.networks.map((option) => (
              <option key={option} value={`'${option}'`}>
                {t(option)}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </div>
  )
}

export default UsageForm
