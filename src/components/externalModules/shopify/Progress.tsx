import type { Dispatch, SetStateAction } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import PauseIcon from 'components/base/icons/pause'
import PlayIcon from 'components/base/icons/play'
import styles from './Progress.module.css'

const duration = process.env.NEXT_PUBLIC_PROGRESS_TIME ? parseInt(process.env.NEXT_PUBLIC_PROGRESS_TIME, 10) : 50

const Progress = ({
  className,
  comparisons,
  setFadeIn,
  setToDisplay,
}: {
  className: string
  comparisons: string[]
  setFadeIn: Dispatch<SetStateAction<boolean>>
  setToDisplay: Dispatch<SetStateAction<number>>
}) => {
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)

  const displayedTimeoutRef = useRef<NodeJS.Timeout>(undefined)
  const fadeInTimeoutRef = useRef<NodeJS.Timeout>(undefined)

  const updateWithTimeout = useCallback(() => {
    setProgress((value) => value + 1)
    displayedTimeoutRef.current = setTimeout(updateWithTimeout, duration)
  }, [])

  useEffect(() => {
    if (paused) {
      if (displayedTimeoutRef.current) {
        clearTimeout(displayedTimeoutRef.current)
      }

      if (fadeInTimeoutRef.current) {
        clearTimeout(fadeInTimeoutRef.current)
      }
    } else {
      displayedTimeoutRef.current = setTimeout(updateWithTimeout, duration)
    }
  }, [paused])

  useEffect(() => {
    if (progress > 99) {
      clearTimeout(displayedTimeoutRef.current)
      setFadeIn(true)
      fadeInTimeoutRef.current = setTimeout(() => {
        setFadeIn(false)
        setToDisplay((value) => (value + 1) % comparisons.length)
        setProgress(0)
        setTimeout(updateWithTimeout, 1000)
      }, 1000)

      return () => {
        if (fadeInTimeoutRef.current) {
          clearTimeout(fadeInTimeoutRef.current)
        }
      }
    }
  }, [progress])

  useEffect(() => {
    setProgress(0)
    updateWithTimeout()

    return () => {
      if (displayedTimeoutRef.current) {
        clearTimeout(displayedTimeoutRef.current)
      }
    }
  }, [comparisons])

  return (
    <>
      <div
        aria-hidden='true'
        className={className}
        style={{
          background: `conic-gradient(var(--primary-50) ${progress}%, transparent 0), radial-gradient(closest-side, white 59%, var(--primary-30) 60% 84%, transparent 85% 100%)`,
        }}>
        <progress value={progress} className={styles.progress} max={100}>
          {progress}%
        </progress>
      </div>
      <button title={paused ? 'Play' : 'Pause'} className={styles.button} onClick={() => setPaused(!paused)}>
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </>
  )
}

export default Progress
