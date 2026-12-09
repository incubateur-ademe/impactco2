'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import useParamContext from 'src/providers/ParamProvider'
import ActionsList from './ActionsList'
import styles from './Actions.module.css'

const Actions = ({
  overscreen,
  tracking,
  category,
  equivalent,
}: {
  overscreen?: boolean
  tracking: string
  category: string
  equivalent?: string
}) => {
  const { language } = useParamContext()
  const t = useTranslations('actions')

  if (language === 'es') {
    return null
  }

  return (
    <>
      <div className={styles.container}>
        <Image className={styles.mainIcon} src='/images/idea.svg' alt='' width={64} height={64} />
        <div>
          {overscreen ? <p className={styles.title}>{t('title')}</p> : <h2>{t('title')}</h2>}
          <p>{t('subtitle')}</p>
        </div>
      </div>
      <ActionsList full={overscreen} tracking={tracking} category={category} equivalent={equivalent} />
    </>
  )
}

export default Actions
