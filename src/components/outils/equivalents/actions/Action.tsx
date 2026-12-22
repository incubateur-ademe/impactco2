import classnames from 'classnames'
import { useTranslations } from 'next-intl'
import { useMemo, useRef, useState } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import type { Action as ActionType } from 'src/serverFunctions/action'
import { track } from 'src/utils/matomo'
import { NotionRichText } from 'src/components/Notion/NotionRichText'
import EquivalentIcon from 'src/components/base/EquivalentIcon'
import DropdownArrowDownIcon from 'src/components/base/icons/dropdown-arrow-down'
import DropdownArrowUpIcon from 'src/components/base/icons/dropdown-arrow-up'
import styles from './Action.module.css'

const Action = ({
  tracking,
  action,
  main,
  iconColor,
}: {
  tracking: string
  action: ActionType
  main: boolean
  iconColor: 'pink' | 'yellow' | 'blue'
}) => {
  const { language } = useParamContext()
  const t = useTranslations('actions')

  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const actionText = open ? t('hide') : t('seeSolution')

  const { title, description, understanding, actionContent, benefits, also } = useMemo(() => {
    if (language === 'en') {
      return {
        title: JSON.parse(action.enTitle),
        description: JSON.parse(action.enDescription),
        understanding: JSON.parse(action.enUnderstanding),
        actionContent: JSON.parse(action.enAction),
        benefits: JSON.parse(action.enBenefits),
        also: JSON.parse(action.enAlso),
      }
    }
    return {
      title: JSON.parse(action.frTitle),
      description: JSON.parse(action.frDescription),
      understanding: JSON.parse(action.frUnderstanding),
      actionContent: JSON.parse(action.frAction),
      benefits: JSON.parse(action.frBenefits),
      also: JSON.parse(action.frAlso),
    }
  }, [action, language])

  const Footer = open ? (
    <button
      className={main ? styles.mainAction : styles.action}
      onClick={() => {
        if (ref.current) {
          let parent = ref.current.parentElement
          while (parent && parent !== document.documentElement) {
            const { overflowY } = window.getComputedStyle(parent)
            if (overflowY !== 'visible' && overflowY !== 'clip' && parent.scrollHeight > parent.clientHeight) {
              const top =
                ref.current.getBoundingClientRect().top -
                parent.getBoundingClientRect().top -
                parent.clientTop +
                parent.scrollTop
              parent.scrollTo({ top: Math.max(top - 24, 0), behavior: 'smooth' })
              break
            }
            parent = parent.parentElement
          }
          if (!parent || parent === document.documentElement) {
            const top = ref.current.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: Math.max(top - 24, 0), behavior: 'smooth' })
          }
        }
        setOpen(false)
      }}
      type='button'
      aria-expanded={true}
      aria-controls={`action-content-${action.slug}`}>
      {actionText} <DropdownArrowUpIcon />
    </button>
  ) : (
    <div className={main ? styles.mainAction : styles.action}>
      {actionText} <DropdownArrowDownIcon />
    </div>
  )

  const Content = (
    <>
      <div className={styles.bar} />
      <div className={main ? styles.mainContent : styles.content} id={`action-content-${action.slug}`}>
        <h3 className={classnames(styles[`${iconColor}Title`], { [styles.open]: open })}>
          <span className={styles.icon}>
            {action.icon ? (
              <EquivalentIcon equivalent={{ slug: action.icon }} height={2} />
            ) : (
              <img src='/images/icn-next-actions.svg' width={32} height={32} alt='' />
            )}
          </span>
          <NotionRichText richText={title} />
        </h3>
        {open ? (
          <>
            <NotionRichText richText={description} />
            {understanding.length > 0 && (
              <div className={styles.section}>
                <p className={classnames(styles.badge, styles.blue)}>{t('understanding')}</p>
                <NotionRichText richText={understanding} />
              </div>
            )}
            {actionContent.length > 0 && (
              <div className={styles.section}>
                <p className={classnames(styles.badge, styles.yellow)}>{t('act')}</p>
                <NotionRichText richText={actionContent} />
              </div>
            )}
            {benefits.length > 0 && (
              <div className={styles.section}>
                <p className={classnames(styles.badge, styles.green)}>{t('benefits')}</p>
                <NotionRichText richText={benefits} />
              </div>
            )}
            {also.length > 0 && (
              <div className={styles.section}>
                <p className={classnames(styles.badge, styles.blue)}>{t('also')}</p>
                <NotionRichText richText={also} />
              </div>
            )}
          </>
        ) : (
          <>
            {main && (
              <div className={styles.description}>
                <NotionRichText richText={description} />
              </div>
            )}
          </>
        )}
        {Footer}
      </div>
    </>
  )

  return (
    <div ref={ref}>
      {open ? (
        <div className={styles.container}>{Content}</div>
      ) : (
        <button
          aria-expanded={false}
          aria-controls={`action-content-${action.slug}`}
          className={styles.buttonContainer}
          type='button'
          onClick={() => {
            setOpen(true)
            track(tracking, 'Actions', action.slug)
          }}>
          {Content}
        </button>
      )}
    </div>
  )
}

export default Action
