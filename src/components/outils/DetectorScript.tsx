'use client'

import { useMemo, useState } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import ClipboardBox from 'components/base/ClipboardBox'
import type { CustomParamValue } from 'components/shareable/overScreens/CustomParam'
import CustomParam from 'components/shareable/overScreens/CustomParam'
import IntegratePreview from 'components/shareable/overScreens/IntegratePreview'
import styles from './DetectorScript.module.css'

const DetectorScript = () => {
  const { language, setLanguage, theme, setTheme } = useParamContext()
  const [category, setCategory] = useState('all')
  const search = useMemo(
    () => `theme=${theme}&language=${language}${category === 'all' ? '' : `&category=${category}`}`,
    [language, theme, category]
  )
  return (
    <>
      <fieldset>
        <legend className={styles.title}>Intégrer le Détecteur</legend>
        <p className={styles.description}>
          Vous pouvez choisir les paramètres qui vous conviennent ci-dessous, puis copier/coller la balise HTML dans
          votre CMS pour intégrer le Détecteur dans vos contenus.
        </p>
        <div lang={language}>
          <CustomParam
            tracking={'Detecteur CO2'}
            slug='category'
            param={{ value: category, setter: setCategory } as CustomParamValue}
            visible
          />
          <div className={styles.separator} />
          <CustomParam
            tracking={'Detecteur CO2'}
            slug='theme'
            param={{ value: theme, setter: setTheme } as CustomParamValue}
            visible
          />
          <CustomParam
            tracking={'Detecteur CO2'}
            slug='languageNoEs'
            param={{ value: language, setter: setLanguage } as CustomParamValue}
            visible
          />
        </div>
      </fieldset>
      <div lang={language}>
        <ClipboardBox tracking='Detecteur carbone'>{`<script id="script-detecteur-impact-co2" src="https://impactco2.fr/scripts/detection.js" data-search="?${search}"></script>`}</ClipboardBox>
        <IntegratePreview tracking='Detecteur carbone' path='detecteur' urlParams={search} />
      </div>
    </>
  )
}

export default DetectorScript
