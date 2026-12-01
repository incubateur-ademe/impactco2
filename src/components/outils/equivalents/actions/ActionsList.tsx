'use client'

import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { type Action as ActionType, getActions } from 'src/serverFunctions/action'
import { track } from 'src/utils/matomo'
import DropdownArrowDownIcon from 'src/components/base/icons/dropdown-arrow-down'
import DropdownArrowUpIcon from 'src/components/base/icons/dropdown-arrow-up'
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
