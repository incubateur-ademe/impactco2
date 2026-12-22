'use client'

import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import BarSeparatorSVG from './BarSeparator'
import styles from './CategoryBar.module.css'

const MIN_SIZE = 9
const CategoryBar = ({
  width,
  segments,
}: {
  width: string
  segments: {
    label?: string
    style: string
    value: number
    hasSeparator?: boolean
  }[]
}) => {
  const barRef = useRef<HTMLDivElement>(null)
  const [sizes, setSizes] = useState<number[]>([])

  useEffect(() => {
    const bar = barRef.current
    if (!bar) {
      return
    }

    const observer = new ResizeObserver(([entry]) => {
      setSizes(segments.map(({ value }) => (value * entry.contentRect.width) / 100))
    })

    observer.observe(bar)
    return () => observer.disconnect()
  }, [segments])

  return (
    <div ref={barRef} className={classNames(styles.fullBar, { [styles.two]: segments.length === 2 })} style={{ width }}>
      {segments.map(({ label, style, value, hasSeparator }, index) => {
        const isSmall = sizes[index] < MIN_SIZE
        const hasSmallSeparator = isSmall || (index > 0 && sizes[index - 1] < MIN_SIZE)
        return (
          <div
            key={label}
            className={classNames(styles[style], {
              [styles.first]: index === 0,
              [styles.last]: index === segments.length - 1,
              [styles.small]: isSmall,
              [styles.withSeparator]: hasSeparator,
            })}
            style={isSmall ? undefined : { width: `${value}%` }}>
            {hasSeparator &&
              (hasSmallSeparator ? (
                <div className={styles.smallSeparator} />
              ) : (
                <div className={styles.barSeparator}>
                  <BarSeparatorSVG />
                </div>
              ))}
          </div>
        )
      })}
    </div>
  )
}

export default CategoryBar
