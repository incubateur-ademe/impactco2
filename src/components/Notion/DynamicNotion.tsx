'use client'

import type { LinkProps } from 'next/link'
import type { ExtendedRecordMap } from 'notion-types'
import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import type { MapImageUrlFn } from 'react-notion-x'
import { NotionRenderer } from 'react-notion-x'
import { Collection } from 'react-notion-x/build/third-party/collection'
import Link from '../base/buttons/Link'
import NotionErrorBoundary from './NotionErrorBoundary'
import { improveAccessibility } from './utils'
import 'react-notion-x/src/styles.css'

export type DynamicNotionProps = {
  recordMap: ExtendedRecordMap
  mapImageUrl?: MapImageUrlFn
  extraHTML?: (ref: HTMLDivElement) => void
}
const DynamicNotion = ({ recordMap, mapImageUrl, extraHTML }: DynamicNotionProps) => {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (ref.current) {
      improveAccessibility(ref.current, false, extraHTML)
    }
  }, [ref, extraHTML])

  return (
    <div ref={ref} className='notion'>
      <NotionErrorBoundary>
        <NotionRenderer
          recordMap={recordMap}
          components={{
            Collection,
            Link: ({ href, children, ...props }: LinkProps & { children: ReactNode }) => {
              return (
                // @ts-expect-error: notion type error
                <Link href={href} {...props} target='_blank' rel='noopener noreferrer'>
                  {children}
                </Link>
              )
            },
          }}
          mapImageUrl={mapImageUrl}
        />
      </NotionErrorBoundary>
    </div>
  )
}

export default DynamicNotion
