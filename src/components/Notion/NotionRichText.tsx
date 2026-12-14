import React from 'react'
import Link from '../base/buttons/Link'

type RichTextProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  richText: any[]
}

export function NotionRichText({ richText }: RichTextProps) {
  return (
    <>
      {richText.map((item, index) => {
        if (item.type === 'equation') {
          return <span key={index}>{item.equation.expression}</span>
        }

        const { annotations } = item
        let content: React.ReactNode = item.plain_text

        if (annotations.code) {
          content = <code>{content}</code>
        }
        if (annotations.bold) {
          content = <strong>{content}</strong>
        }
        if (annotations.italic) {
          content = <em>{content}</em>
        }
        if (annotations.strikethrough) {
          content = <s>{content}</s>
        }
        if (annotations.underline) {
          content = <u>{content}</u>
        }

        if (item.href) {
          content = (
            <Link href={item.href} target='_blank' rel='noopener noreferrer'>
              {content}
            </Link>
          )
        }

        return <React.Fragment key={index}>{content}</React.Fragment>
      })}
    </>
  )
}
