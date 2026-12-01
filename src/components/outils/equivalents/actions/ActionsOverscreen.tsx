'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import formatNumber from 'src/utils/formatNumber'
import { track } from 'src/utils/matomo'
import FullArrowRightIcon from 'src/components/base/icons/full-arrow-right'
import Actions from './Actions'
import styles from './ActionsOverscreen.module.css'

const ActionsOverscreen = ({ category, tracking }: { category: string; tracking?: string }) => {
  const t = useTranslations('actions')
  return (
    <>
      <Actions overscreen tracking={tracking || category} category={category} />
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
  )
}

export default ActionsOverscreen
