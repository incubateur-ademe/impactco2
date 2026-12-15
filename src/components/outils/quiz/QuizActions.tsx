import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import { useTranslations } from 'use-intl'
import CategoryDisplayAll from '../CategoryDisplayAll'
import ActionsList from '../equivalents/actions/ActionsList'
import shareableStyles from '../../shareable/Shareable.module.css'
import styles from './QuizInfography.module.css'

const QuizActions = () => {
  const { language } = useParamContext()
  const t = useTranslations('quiz')
  const [displayAll, setDisplayAll] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      if (displayAll) {
        ref.current.getElementsByTagName('li')[0]?.focus()
      } else {
        ref.current.getElementsByTagName('li')[0]?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      }
    }
  }, [ref, displayAll])

  if (language === 'es') {
    return null
  }

  return (
    <>
      <div
        className={classNames(styles.actions, { [styles.displayAll]: displayAll })}
        inert={displayAll ? undefined : true}>
        <p className={styles.text}>{t('actions')}</p>
        <div ref={ref}>
          <ActionsList tracking='Quiz infographie' full category='Quiz' />
        </div>
      </div>
      <CategoryDisplayAll
        displayAll={displayAll}
        setDisplayAll={setDisplayAll}
        tracking='Quiz infographie'
        displayAllText={t('displayAll-actions')}
        hideAllText={t('hideAll-actions')}
      />
      <div className={shareableStyles.separatorBothBorders} />
    </>
  )
}

export default QuizActions
