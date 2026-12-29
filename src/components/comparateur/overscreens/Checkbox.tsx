import classNames from 'classnames'
import { useTranslations } from 'next-intl'
import type { ForwardedRef } from 'react'
import { forwardRef, useEffect, useState } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import type { ComputedEquivalent } from 'types/equivalent'
import { getName } from 'utils/Equivalent/equivalent'
import EquivalentIcon from 'components/base/EquivalentIcon'
import InformationFillIcon from 'components/base/icons/information-fill'
import CheckboxInput from 'components/form/CheckboxInput'
import styles from './Checkbox.module.css'

const Checkbox = (
  {
    equivalent,
    equivalents,
    setEquivalents,
    simple,
  }: {
    equivalent: ComputedEquivalent
    equivalents: string[]
    setEquivalents: (value: string[]) => void
    simple?: boolean
  },
  ref: ForwardedRef<HTMLInputElement>
) => {
  const { language } = useParamContext()
  const t = useTranslations('comparateur.overscreen')
  const [interacted, setInteracted] = useState(false)
  const selectEquivalent = (checked: boolean, equivalent: ComputedEquivalent) => {
    if (checked) {
      if (equivalents.length < 8) {
        setEquivalents([...equivalents, equivalent.slug])
      }
    } else {
      setEquivalents(equivalents.filter((e) => e !== equivalent.slug))
    }
  }

  useEffect(() => {
    if (interacted) {
      setInteracted(false)
    }
  }, [equivalents])

  return (
    <CheckboxInput
      ref={ref}
      key={equivalent.slug}
      id={equivalent.slug}
      className={classNames(interacted && equivalents.length > 7 ? styles.warningEquivalent : styles.equivalent, {
        [styles.simpleEquivalent]: simple,
      })}
      checked={equivalents.includes(equivalent.slug)}
      setChecked={(checked) => {
        if (equivalents.length > 7) {
          setInteracted(true)
        }
        selectEquivalent(checked, equivalent)
      }}
      labelClassName={styles.equivalentLabel}
      label={
        <>
          <div className={styles.equivalentName}>
            <div>{getName(language, equivalent, false, 0, false, true)}</div>
            {interacted && equivalents.length > 7 && (
              <div className={styles.warning}>
                <InformationFillIcon />
                <span>
                  <b>8 / 8 {t('max')}</b>
                </span>
              </div>
            )}
          </div>
          {!simple && <EquivalentIcon height={2} equivalent={equivalent} />}
        </>
      }
    />
  )
}

export default forwardRef(Checkbox)
