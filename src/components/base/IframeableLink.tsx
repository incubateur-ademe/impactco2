'use client'

import type { LinkProps } from 'next/link'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { AnchorHTMLAttributes, ForwardedRef } from 'react'
import { forwardRef } from 'react'

const IframeableLink = (
  props: LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>,
  ref: ForwardedRef<HTMLAnchorElement>
) => {
  const pathname = usePathname()
  const isIFramed = pathname?.includes('iframes') ?? false

  return (
    <Link
      {...props}
      ref={ref}
      href={encodeURI(props.href)}
      target={isIFramed ? '_blank' : props.target}
      rel={isIFramed ? 'noreferrer noopener' : props.rel}
    />
  )
}

export default forwardRef(IframeableLink)
