'use client'

import classNames from 'classnames'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import type { ReactNode, RefObject } from 'react'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import useParamContext from 'src/providers/ParamProvider'
import { TrackingProvider } from 'src/providers/TrackingProvider'
import TranslationProvider from 'src/providers/TranslationProvider'
import type { Language } from 'types/equivalent'
import type { OverScreenInfo } from 'types/overscreen'
import { track } from 'utils/matomo'
import useScreenshot from 'hooks/useScreenshot'
import GhostButton from 'components/base/GhostButton'
import Logos from 'components/base/Logo/Logos'
import CloseIcon from 'components/base/icons/close'
import LanguageIcon from 'components/base/icons/language'
import HiddenLabel from 'components/form/HiddenLabel'
import Select from 'components/form/Select'
import Link from '../base/buttons/Link'
import UserFeedback from '../nps/UserFeedback'
import Actions from './Actions'
import Feature from './Feature'
import styles from './Shareable.module.css'

type ShareableProps = {
  children: ReactNode
  slug: string
  tracking: string
  withoutIntegration?: boolean
  withoutButtons?: boolean
  overScreens?: Record<string, OverScreenInfo>
  secondary?: ReactNode
  noBottomBorders?: boolean
  small?: boolean
  smallPadding?: boolean
  withNPS?: boolean
  integrateLabel?: string
  header?: ReactNode
  screenshotRef?: RefObject<HTMLDivElement | null>
}

const Shareable = ({
  children,
  slug,
  tracking,
  withoutIntegration,
  withoutButtons,
  integrateLabel,
  overScreens,
  secondary,
  noBottomBorders,
  small,
  smallPadding,
  withNPS,
  header,
  screenshotRef: customScreenshotRef,
}: ShareableProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const overscreenRef = useRef<HTMLDialogElement>(null)
  const shareableRef = useRef<HTMLDivElement>(null)
  const hadOverscreenRef = useRef(false)
  const previousOverscreenRef = useRef<string | undefined>(undefined)
  const t = useTranslations('overscreen')
  const tModal = useTranslations('modal')
  const { theme, hideActions, overscreen, setOverscreen, language, setLanguage } = useParamContext()
  const { takeScreenshot } = useScreenshot(
    tracking.replace(/ /g, '-').toLowerCase(),
    tracking,
    customScreenshotRef || ref
  )

  const overScreenToDisplay = useMemo(
    () => (overScreens && overscreen ? overScreens[overscreen[slug]] : undefined),
    [overScreens, overscreen, slug]
  )

  const onClose = useCallback(() => {
    if (overScreenToDisplay?.onClose) {
      overScreenToDisplay.onClose()
    } else {
      setOverscreen(slug, '')
    }
  }, [slug, setOverscreen, overScreenToDisplay])

  const searchParams = useSearchParams()
  const showButtons = useMemo(
    () => (withoutButtons ? false : searchParams.get('hideButtons') !== 'true'),
    [searchParams, withoutButtons]
  )

  useEffect(() => {
    const activeOverscreen = overscreen[slug]
    const overscreenChanged = previousOverscreenRef.current !== activeOverscreen
    previousOverscreenRef.current = activeOverscreen

    if (overScreenToDisplay && overscreenRef.current) {
      hadOverscreenRef.current = true
      const modalElement = overscreenRef.current
      if (overscreenChanged) {
        modalElement.focus()
        const modalTop = modalElement.getBoundingClientRect().top + window.scrollY
        window.scrollTo({ top: Math.max(modalTop - 24, 0), behavior: 'smooth' })
      }

      //add any focusable HTML element you want to include to this string
      const focusableElements = modalElement.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

      const handleTabKeyPress = (event: KeyboardEvent) => {
        if (event.key === 'Tab') {
          if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault()
            lastElement.focus()
          } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault()
            firstElement.focus()
          }
        } else if (event.key === 'Escape') {
          onClose()
        }
      }
      modalElement.addEventListener('keydown', handleTabKeyPress)
      return () => modalElement.removeEventListener('keydown', handleTabKeyPress)
    } else if (overScreenToDisplay === undefined && hadOverscreenRef.current && shareableRef.current) {
      hadOverscreenRef.current = false
      const shareableElement = shareableRef.current
      const shareableTop = shareableElement.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: Math.max(shareableTop - 24, 0), behavior: 'smooth' })
    }
  }, [overScreenToDisplay, onClose, overscreen])

  return (
    <div
      ref={shareableRef}
      lang={language}
      className={classNames(styles.card, {
        [styles.secondaryCard]: secondary !== undefined,
        night: theme === 'night',
        [styles.smallCard]: small,
      })}>
      {withNPS && <UserFeedback tracking={tracking} />}
      <div ref={secondary !== undefined ? undefined : ref}>
        {overScreenToDisplay && (
          <>
            <div className={classNames(styles.filler, { [styles.noBorder]: secondary !== undefined })} />
            <dialog
              role='dialog'
              ref={overscreenRef}
              tabIndex={-1}
              aria-modal='true'
              aria-label={t(overScreenToDisplay.title)}
              className={classNames(styles.overScreen, { [styles.fullHeight]: overScreenToDisplay.fullHeight })}>
              {!overScreenToDisplay.hideTitle ? (
                <div>
                  <div className={overScreenToDisplay.noHeaderSeparator ? styles.headerWithBorder : styles.header}>
                    <h1 className='text-lg'>{t(overScreenToDisplay.title)}</h1>
                    <GhostButton
                      icon={<CloseIcon />}
                      iconPosition='right'
                      onClick={onClose}
                      title={tModal('close-title')}>
                      {tModal('close')}
                    </GhostButton>
                  </div>
                  {!overScreenToDisplay.noHeaderSeparator && <div className={styles.separatorBothBorders} />}
                </div>
              ) : (
                <h1 className='ico2-hidden'>{t(overScreenToDisplay.title)}</h1>
              )}
              <div
                className={classNames(styles.overScreenChildren, {
                  [styles.noScroll]: overScreenToDisplay.hideTitle,
                })}>
                {overScreenToDisplay.children}
              </div>
              {!overScreenToDisplay.hideTitle && !overScreenToDisplay.hideFooter && (
                <div>
                  <div className={styles.separatorBothBorders} />
                  <div className={styles.footer}>
                    <GhostButton
                      icon={<CloseIcon />}
                      iconPosition='right'
                      onClick={onClose}
                      title={tModal('close-title')}
                      data-testid='cancel-button'>
                      {tModal(overScreenToDisplay.bottomButtonLabel || 'close')}
                    </GhostButton>
                  </div>
                </div>
              )}
            </dialog>
          </>
        )}
        {header}
        <div
          className={classNames(secondary !== undefined ? styles.secondaryContainer : '', {
            [styles.smallPadding]: smallPadding,
            [styles.withHeader]: !!header,
          })}>
          {secondary &&
            (typeof secondary === 'string' ? <h3 className={styles.secondaryText}>{secondary}</h3> : secondary)}
          <div
            ref={secondary !== undefined ? ref : undefined}
            className={secondary !== undefined ? styles.secondaryContent : ''}>
            {children}
          </div>
        </div>
        {secondary === undefined && (
          <>
            {hideActions !== slug &&
            overScreens &&
            ('data' in overScreens || 'faq' in overScreens || (language !== 'es' && 'actions' in overScreens)) ? (
              <div className={classNames('no-screenshot', styles.ressources)}>
                {language !== 'es' && 'actions' in overScreens && (
                  <Feature
                    slug={slug}
                    type='actions'
                    info={overScreens.actions}
                    name='Actions'
                    tracking={tracking}
                    secondary
                  />
                )}
                {'data' in overScreens && (
                  <Feature
                    slug={slug}
                    type='data'
                    tracking={tracking}
                    name='Comprendre les données'
                    info={overScreens.data}
                  />
                )}
                {'faq' in overScreens && (
                  <Feature
                    slug={slug}
                    type='faq'
                    info={overScreens.faq}
                    name='Questions fréquentes'
                    tracking={tracking}
                  />
                )}
              </div>
            ) : (
              !noBottomBorders && <div className={classNames('no-screenshot', styles.separator)} />
            )}
            {language !== 'fr' && (
              <p className={styles.disclaimer}>
                {t('disclaimer')} <Link href='https://base-empreinte.ademe.fr/donnees/jeu-donnees'>ADEME</Link>
              </p>
            )}
            <div className={styles.logos}>
              <Logos small />
              {showButtons && (
                <div className={classNames('no-screenshot', small ? styles.bottomLanguage : styles.language)}>
                  <HiddenLabel htmlFor={`text-select-${slug}-language`}>{t('language.label')}</HiddenLabel>
                  <Select
                    title={t('language.label')}
                    id={`${slug}-language`}
                    value={language}
                    onChange={(event) => {
                      track(tracking, 'Language', event.target.value)
                      setLanguage(event.target.value as Language)
                    }}>
                    <option value='fr' lang='fr'>
                      FR
                    </option>
                    <option value='en' lang='en'>
                      EN
                    </option>
                    <option value='es' lang='es'>
                      ES
                    </option>
                  </Select>
                  <LanguageIcon />
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {showButtons && (
        <div className={classNames(styles.actions, { [styles.secondaryActions]: secondary !== undefined })}>
          <Actions
            onClick={(action) => {
              if (action === 'telecharger') {
                takeScreenshot()
              } else {
                setOverscreen(slug, action)
              }
            }}
            tracking={tracking}
            withoutIntegration={withoutIntegration}
            integrateLabel={integrateLabel}
          />
        </div>
      )}
    </div>
  )
}

const ShareableWithTranslation = (props: ShareableProps) => (
  <TranslationProvider>
    <TrackingProvider tracking={props.tracking}>
      <Shareable {...props} />
    </TrackingProvider>
  </TranslationProvider>
)

export default ShareableWithTranslation
