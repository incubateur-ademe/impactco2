'use client'

import classNames from 'classnames'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { useMemo } from 'react'
import { track } from 'utils/matomo'
import Link from 'components/base/buttons/Link'
import FullArrowRightIcon from 'components/base/icons/full-arrow-right'
import styles from './ToolCard.module.css'

export type ToolCardProps = {
  slug: string
  title: string
  subTitle?: string
  description?: ReactNode
  linkLabel: string
  horizontal?: boolean
  link?: string
  image?: string
  now?: boolean
  imageBorder?: boolean
  blurImage?: boolean
  smallTitle?: boolean
  asDiv?: boolean
}

const populaire = 'transport'

const ToolCard = ({
  slug,
  title,
  subTitle,
  description,
  linkLabel,
  horizontal,
  link,
  image,
  now,
  imageBorder,
  blurImage,
  smallTitle,
  asDiv,
}: ToolCardProps) => {
  const isNew = useMemo(() => {
    const news = process.env.NEXT_PUBLIC_NEWS
    if (news) {
      const tools = JSON.parse(news)
      const limit = tools[slug]
      if (limit) {
        const now = new Date().getTime()
        const limitTime = new Date(limit).getTime()
        return now < limitTime
      }
    }
    return false
  }, [slug])
  const Container = asDiv ? 'div' : 'li'
  return (
    <Container
      className={classNames(styles.list, {
        [styles.horizontalList]: horizontal,
        [styles.withTag]: isNew || slug === populaire || now,
      })}>
      {isNew && (
        <div className={classNames(styles.tag, { [styles.horizontalTag]: horizontal })}>
          {horizontal ? 'Nouveau !' : 'Nouvel outil !'}
        </div>
      )}
      {now && <div className={classNames(styles.tag, { [styles.horizontalTag]: horizontal })}>En cours</div>}
      {slug === populaire && (
        <div className={classNames(styles.paleTag, { [styles.horizontalTag]: horizontal })}>Le + Populaire</div>
      )}
      <Link
        href={link || `/outils/${slug}`}
        target={link && (link.startsWith('http://') || link.startsWith('https://')) ? '_blank' : undefined}
        rel={link && (link.startsWith('http://') || link.startsWith('https://')) ? 'noreferrer noopener' : undefined}
        className={classNames(styles.card, {
          [styles.horizontalCard]: horizontal,
        })}
        onClick={() => {
          track('Outils', link || `/outils/${slug}`, 'click')
        }}
        noIcon>
        <div
          className={classNames({
            [styles.blurImage]: blurImage,
            [styles.imageBorder]: imageBorder,
          })}>
          <Image src={image || `/images/tools-${slug}.svg`} width={220} height={180} alt='' />
        </div>
        <div className={styles.content}>
          <div>
            {subTitle && <p className={styles.subTitle}>{subTitle}</p>}
            <p className={smallTitle ? styles.smallTitle : styles.title}>{title}</p>
            {description && (typeof description === 'string' ? <p>{description}</p> : <div>{description}</div>)}
          </div>
          <div className={styles.link}>
            {linkLabel}
            <FullArrowRightIcon />
          </div>
        </div>
      </Link>
    </Container>
  )
}

export default ToolCard
