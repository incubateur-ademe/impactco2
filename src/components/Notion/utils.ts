import { unstable_cache } from 'next/cache'
import { NotionAPI } from 'notion-client'
import { getRevalidate } from 'utils/revalidate'

const notion = new NotionAPI()
export const getNotionContentProps = unstable_cache(
  async (id: string) => {
    try {
      const result = await notion.getPage(id)
      return result
    } catch (e) {
      console.error('Unable to get content from Notion', e)
      return undefined
    }
  },
  undefined,
  { revalidate: getRevalidate(process.env.NOTION_TABLE_REVALIDATE) }
)

export const improveAccessibility = (
  ref: HTMLDivElement,
  noTitle: boolean,
  extraHTML?: (ref: HTMLDivElement) => void
) => {
  const elements = ref.getElementsByTagName('svg')
  for (const element of elements) {
    element.setAttribute('alt', '')
  }

  const mains = ref.getElementsByTagName('main')
  for (const main of mains) {
    main.outerHTML = `<div>${main.innerHTML}</div>`
  }

  const lists = [...ref.getElementsByTagName('ul'), ...ref.getElementsByTagName('ol')]
  for (const list of lists) {
    for (const child of Array.from(list.children)) {
      if (child.tagName.toLowerCase() === 'br') {
        child.remove()
      }
    }
  }

  const lis = ref.getElementsByTagName('li')
  for (const li of lis) {
    if (!li.firstElementChild || li.firstElementChild.tagName.toLowerCase() !== 'p') {
      li.innerHTML = `<p>${li.innerHTML}</p>`
    }
  }
  const texts = ref.getElementsByClassName('notion-text')
  for (const text of texts) {
    text.innerHTML = `<p>${text.innerHTML}</p>`
  }
  const calloutTexts = ref.getElementsByClassName('notion-callout-text')
  for (const calloutText of calloutTexts) {
    calloutText.innerHTML = `<p>${calloutText.innerHTML}</p>`
  }

  const icons = ref.getElementsByClassName('notion-page-icon')
  for (const icon of icons) {
    if (icon.tagName.toLowerCase() === 'span') {
      icon.removeAttribute('role')
      icon.removeAttribute('aria-label')
      icon.setAttribute('aria-hidden', 'true')
    } else if (icon.tagName.toLowerCase() === 'img') {
      icon.setAttribute('alt', '')
    }
  }
  const fastLinks = ref.getElementsByClassName('notion-hash-link')
  for (const fastLink of fastLinks) {
    fastLink.remove()
  }

  if (noTitle) {
    const headers = ref.getElementsByTagName('h1')
    for (const header of headers) {
      header.remove()
    }
  }

  if (extraHTML) {
    extraHTML(ref)
  }
}
