import classNames from 'classnames'
import type { ReactNode } from 'react'
import Link from 'components/base/buttons/Link'
import styles from './Block.module.css'

const getTitle = (title?: string, as?: 'h1') => {
  if (!title) {
    return null
  }
  if (as === 'h1') {
    return <h1>{title}</h1>
  }
  return <h2>{title}</h2>
}

export type BlockProps = {
  children?: ReactNode
  title?: string
  description?: ReactNode
  link?: string
  linkLabel?: string
  as?: 'h1'
  center?: boolean
  id?: string
}

const Block = ({ children, title, description, link, linkLabel, as, id, center }: BlockProps) => {
  return (
    <div className={classNames('main-container', styles.block)} id={id} tabIndex={id ? -1 : undefined}>
      {title && (
        <div className={styles.header}>
          <div className={classNames({ [styles.center]: center })}>
            {getTitle(title, as)}
            {description && (
              <p className={classNames(styles.description, { [styles.mainDescription]: as === 'h1' })}>{description}</p>
            )}
          </div>
          {link && <Link href={link}>{linkLabel}</Link>}
        </div>
      )}
      {children && <div className={classNames(styles.children, { [styles.withMargin]: title })}>{children}</div>}
    </div>
  )
}

export default Block
