'use client'

import classNames from 'classnames'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { type Action as ActionType, getActions } from 'src/serverFunctions/action'
import formatNumber from 'src/utils/formatNumber'
import { track } from 'src/utils/matomo'
import DropdownArrowDownIcon from 'src/components/base/icons/dropdown-arrow-down'
import DropdownArrowUpIcon from 'src/components/base/icons/dropdown-arrow-up'
import FullArrowRightIcon from 'src/components/base/icons/full-arrow-right'
import Action from './Action'
import styles from './ActionsList.module.css'

const ActionsList = ({
  tracking,
  full,
  category,
  equivalent,
}: {
  tracking: string
  full?: boolean
  category: string
  equivalent?: string
}) => {
  const t = useTranslations('actions')
  const [actions, setActions] = useState<ActionType[]>([])
  const firstRef = useRef<HTMLLIElement | null>(null)
  const fourthRef = useRef<HTMLLIElement | null>(null)
  const [displayAll, setDisplayAll] = useState(full ?? false)

  useEffect(() => {
    if (displayAll && fourthRef.current) {
      fourthRef.current.focus()
    } else if (!displayAll && firstRef.current) {
      firstRef.current.focus()
    }
  }, [displayAll])

  useEffect(() => {
    const fetchActions = async () => {
      const actions = await getActions(category, equivalent)
      setActions(actions)
    }
    fetchActions()
  }, [category, equivalent])

  return (
    <>
      <ul className={styles.list} id='actions-list'>
        {actions.map((action, index) => (
          <li
            key={action.slug}
            className={classNames(styles.listItem, { [styles.hidden]: index >= 3 && !displayAll })}
            tabIndex={-1}
            ref={index === 3 ? fourthRef : index === 0 ? firstRef : null}>
            <Action
              tracking={tracking}
              action={action}
              main={index === 0}
              iconColor={index % 3 === 0 ? 'blue' : index % 3 === 1 ? 'yellow' : 'pink'}
            />
          </li>
        ))}
      </ul>
      {displayAll && (
        <>
          <div className={styles.separator} />
          <Link
            href='https://nosgestesclimat.fr/?utm_source=relais_ico2&utm_medium=link&utm_campaign=integration&utm_content=actions'
            target='_blank'
            rel='noopener noreferrer'
            className={styles.ngc}
            onClick={() => track(tracking || category, 'Actions', 'NGC')}>
            <div className={styles.left}>
              <p className={styles.value}>{formatNumber(8.2)}</p>
              <p className={styles.label}>{t('tons')}</p>
              <p>{t('description')}</p>
            </div>
            <div className={styles.right}>
              <div className={styles.info}>
                <p className={styles.you}>{t('you')} </p>
                <p>{t('calculate')}</p>
                <p className={styles.test}>
                  {t('test')}
                  <FullArrowRightIcon />
                </p>
              </div>
              <Image src='/images/nosgestesclimat.png' alt='' width={132} height={53} />
            </div>
          </Link>
        </>
      )}
      {actions.length > 3 && !full && (
        <button
          className={styles.displayAll}
          aria-expanded={displayAll}
          aria-controls='actions-list'
          onClick={() => {
            setDisplayAll(!displayAll)
            track(tracking, 'Actions', displayAll ? 'Réduire les actions' : 'Afficher les autres actions')
          }}>
          {displayAll ? (
            <>
              Réduire les actions <DropdownArrowUpIcon />
            </>
          ) : (
            <>
              Afficher {actions.length - 3} autres actions <DropdownArrowDownIcon />
            </>
          )}
        </button>
      )}
    </>
  )
}

export default ActionsList
