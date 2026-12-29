'use client'

import type { ReactNode } from 'react'
import { useMemo } from 'react'
import type { Category } from 'types/category'
import type { ComputedEquivalent } from 'types/equivalent'
import { getName } from 'utils/Equivalent/equivalent'
import Shareable from 'components/shareable/Shareable'
import { overScreenEquivalentValues } from 'components/shareable/overScreens/Values/Equivalent'
import EquivalentSimulator from './simulators/EquivalentSimulator'

const Equivalent = ({
  category,
  equivalent,
  simulator,
  tracking,
}: {
  category: Category
  equivalent: ComputedEquivalent
  simulator?: ReactNode
  tracking: string
}) => {
  const overScreens = useMemo(() => overScreenEquivalentValues(equivalent), [equivalent])

  return (
    <Shareable slug={equivalent.slug} tracking={tracking} overScreens={overScreens}>
      {simulator || <EquivalentSimulator category={category} equivalent={equivalent} />}
    </Shareable>
  )
}

export default Equivalent
