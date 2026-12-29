'use client'

import useParamContext from 'src/providers/ParamProvider'
import type { ComputedEquivalent } from 'types/equivalent'
import { getName, getPrefix } from 'utils/Equivalent/equivalent'
import styles from './Name.module.css'

const Name = ({ equivalent, value }: { equivalent: ComputedEquivalent; value: number }) => {
  const { language } = useParamContext()
  return (
    <p>
      <span className={styles.equivalentValue}>
        {value} {getPrefix(language, equivalent, value)}
      </span>
      {getName(language, equivalent, false, value, false, true)}
    </p>
  )
}

export default Name
