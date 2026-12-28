'use client'

import classNames from 'classnames'
import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'
import type SwaggerUIProps from 'swagger-ui-react/swagger-ui-react'
import styles from './Page.module.css'

const SwaggerUI = dynamic(() => import('swagger-ui-react'), {
  ssr: false,
  loading: () => <p role='status'>Chargement de la documentation…</p>,
})

const APIDocPage = ({ spec }: SwaggerUIProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }

    const improveSwagger = () => {
      for (const main of container.querySelectorAll('main')) {
        main.replaceWith(...Array.from(main.childNodes))
      }

      const serverSelect = container.querySelector<HTMLSelectElement>('select#servers')
      if (serverSelect && !serverSelect.getAttribute('aria-label')) {
        serverSelect.setAttribute('aria-label', 'Serveur API')
      }
    }

    const observer = new MutationObserver(() => {
      observer.disconnect()
      improveSwagger()
      observer.observe(container, { childList: true, subtree: true })
    })

    improveSwagger()
    observer.observe(container, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={classNames(styles.container, 'main-container')}>
      <h1>Documentation de l'API</h1>
      <SwaggerUI spec={spec} />
    </div>
  )
}

export default APIDocPage
