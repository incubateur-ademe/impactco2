import classNames from 'classnames'
import { useEffect, useMemo, useState } from 'react'
import type { Language } from 'types/equivalent'
import CO2Quantity from 'components/base/CO2Quantity'
import EqualIcon from 'components/base/icons/equal'
import RefreshIcon from 'components/base/icons/refresh'
import useTrackingContext from '../../../providers/TrackingProvider'
import Logo from '../Logo'
import SimpleValue from '../SimpleValue'
import Disclaimer from './Disclaimer'
import Progress from './Progress'
import styles from './ColumnEquivalent.module.css'
import baseStyles from './Equivalent.module.css'

const ColumnEquivalent = ({
  baseValue,
  comparisons,
  language,
  randomize,
  animated,
}: {
  baseValue: string | number
  comparisons: string[]
  language: Language
  randomize?: () => void
  animated?: boolean
}) => {
  const { trackOnce } = useTrackingContext()
  const isAnimated = useMemo(() => animated && comparisons.length > 1, [animated, comparisons])
  const [toDisplay, setToDisplay] = useState(0)
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    if (isAnimated) {
      setToDisplay(0)
      setFadeIn(false)
    }
  }, [isAnimated, comparisons])

  const intValue = Number(baseValue)
  const preciseValue = Number.isNaN(intValue) ? 100000 : intValue

  return (
    <div className={classNames(styles.container, { [styles.withRandomize]: !!randomize })}>
      <div className={baseStyles.top}>
        <CO2Quantity
          quantity={preciseValue / 1000}
          className={styles.leftContent}
          valueClassName={baseStyles.value}
          data-testid='etiquette-value'
          secondary
          language={language}
        />
        <Logo
          value={preciseValue}
          right
          onClick={() => trackOnce('Logo')}
          comparisons={
            comparisons.length > 2
              ? comparisons
              : [comparisons[0] || 'random', comparisons[1] || 'random', comparisons[2] || 'random']
          }
        />
      </div>
      <div className={baseStyles.rightColumn}>
        <div className={isAnimated ? baseStyles.animatedEqualColumn : baseStyles.equalColumn}>
          <EqualIcon />
        </div>
        <div className={styles.rightContent}>
          {isAnimated && (
            <Progress
              className={baseStyles.progressBarColumn}
              comparisons={comparisons}
              setFadeIn={setFadeIn}
              setToDisplay={setToDisplay}
            />
          )}
          {!randomize && (
            <Disclaimer
              language={language}
              comparisons={comparisons}
              baseValue={preciseValue}
              column
              id={animated ? 'animated' : 'static'}
            />
          )}
          <ul className={isAnimated ? styles.animatedComparisonsColumn : ''}>
            {comparisons.map((comparison, index) => (
              <li
                key={comparison}
                className={
                  isAnimated
                    ? index === toDisplay && !fadeIn
                      ? styles.visibleAnimatedComparison
                      : styles.animatedComparison
                    : styles.comparison
                }>
                <SimpleValue value={preciseValue} comparison={comparison} language={language} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {randomize && (
        <button className={baseStyles.columnRandomize} title='Obtenir une nouvelle comparaison' onClick={randomize}>
          <RefreshIcon />
        </button>
      )}
    </div>
  )
}

export default ColumnEquivalent
