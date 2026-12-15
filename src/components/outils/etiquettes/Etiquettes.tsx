'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import Shareable from 'components/shareable/Shareable'
import EquivalentsOverscreen from 'src/components/comparateur/overscreens/EquivalentsOverscreen'
import EtiquetteIntegrate from 'src/components/shareable/overScreens/EtiquetteIntegrate'
import Share from 'src/components/shareable/overScreens/Share'
import EtiquetteSimulator from './EtiquetteSimulator'
import styles from './Etiquettes.module.css'

const Etiquettes = () => {
  const screenshotRef = useRef<HTMLDivElement>(null)
  const { setOverscreen, comparateur, theme, language } = useParamContext()
  const [equivalents, setEquivalents] = useState(comparateur.equivalents)
  const [weight, setWeight] = useState(comparateur.baseValue)
  const [format, setFormat] = useState('static')
  const [integrationTheme, setIntegrationTheme] = useState(theme)
  const [integrationLanguage, setIntegrationLanguage] = useState(language)

  useEffect(() => {
    setEquivalents(comparateur.equivalents)
  }, [comparateur.equivalents])

  const overScreens = useMemo(
    () => ({
      partager: {
        title: 'share',
        children: <Share path='outils/etiquettes' tracking='Étiquette' />,
      },
      integrer: {
        title: 'integrate-new',
        children: (
          <EtiquetteIntegrate
            equivalents={equivalents}
            setEquivalents={setEquivalents}
            weight={weight}
            setWeight={setWeight}
            format={format}
            setFormat={setFormat}
            theme={integrationTheme}
            setTheme={setIntegrationTheme}
            language={integrationLanguage}
            setLanguage={setIntegrationLanguage}
          />
        ),
      },
      equivalents: {
        title: 'equivalent-choose',
        hideFooter: true,
        noHeaderSeparator: true,
        children: (
          <EquivalentsOverscreen
            onClose={() => setOverscreen('etiquette', 'integrer')}
            bottomButtonLabel='validate'
            equivalents={equivalents}
            setEquivalents={setEquivalents}
          />
        ),
        fullHeight: true,
        onClose: () => setOverscreen('etiquette', 'integrer'),
      },
    }),
    [
      setOverscreen,
      equivalents,
      setEquivalents,
      weight,
      setWeight,
      format,
      setFormat,
      integrationTheme,
      setIntegrationTheme,
      integrationLanguage,
      setIntegrationLanguage,
    ]
  )

  return (
    <Shareable
      slug='etiquette'
      tracking='Étiquette'
      overScreens={overScreens}
      secondary
      integrateLabel='integrate-new'
      screenshotRef={screenshotRef}>
      <div className={styles.etiquettes}>
        <div className={styles.etiquette}>
          <div ref={screenshotRef}>
            <EtiquetteSimulator />
          </div>
          <p className={styles.label}>étiquette statique</p>
        </div>
        <hr className={styles.separator} />
        <div className={styles.etiquette}>
          <EtiquetteSimulator animated />
          <p className={styles.label}>étiquette animée</p>
        </div>
      </div>
    </Shareable>
  )
}

export default Etiquettes
