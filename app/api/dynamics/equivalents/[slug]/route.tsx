import type { FontStyle, FontWeight } from 'next/dist/compiled/@vercel/og/satori'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { computedEquivalents } from 'src/providers/equivalents'
import type { Category } from 'types/category'
import type { Language } from 'types/equivalent'
import { categories } from 'data/categories'
import { getName } from 'utils/Equivalent/equivalent'
import Equivalent from 'components/metaImages/Equivalent'

export const runtime = 'edge'

const getFont = async (url: URL) => {
  const res = await fetch(url)
  return await res.arrayBuffer()
}

let fonts: { name: string; data: ArrayBuffer; style: FontStyle; weight: FontWeight }[] = []

export async function GET(req: NextRequest, context: { params: Promise<{ slug: string }> }) {
  if (process.env.NO_IMAGE === 'true') {
    return NextResponse.json(`Please use ${process.env.NEXT_PUBLIC_IMAGE_URL}`, { status: 400 })
  }

  const slugParam = decodeURIComponent((await context.params).slug)
  const [slug, carpool] = slugParam.split('+')
  if (!slug) {
    return NextResponse.json('No slug specified', { status: 400 })
  }
  const equivalent = computedEquivalents.find((equivalent) => equivalent.slug === slug)
  if (!equivalent) {
    return NextResponse.json('Equivalent not found', { status: 400 })
  }

  const category = categories.find((category) => category.id === equivalent.category) as Category

  if (fonts.length === 0) {
    fonts = (
      await Promise.all([
        getFont(new URL('https://cdn.jsdelivr.net/npm/@gouvfr/dsfr/dist/fonts/Marianne-Regular.woff', import.meta.url)),
        getFont(new URL('https://cdn.jsdelivr.net/npm/@gouvfr/dsfr/dist/fonts/Marianne-Medium.woff', import.meta.url)),
        getFont(new URL('https://cdn.jsdelivr.net/npm/@gouvfr/dsfr/dist/fonts/Marianne-Bold.woff', import.meta.url)),
      ])
    ).map((font, index) => ({
      name: 'Marianne',
      data: font,
      style: 'normal',
      weight: index === 0 ? 400 : index === 1 ? 500 : index === 2 ? 700 : 900,
    }))
  }

  const { searchParams } = new URL(req.url)
  const language = (searchParams.get('language') as Language) || 'fr'

  return new ImageResponse(
    <Equivalent
      slug={slug}
      carpool={!!carpool}
      name={getName(language, { ...equivalent, slug: slugParam, carpool: Number(carpool) }, false, 1, false, true)}
      quantity={equivalent.value / ((Number(carpool) || 0) + 1)}
      unit={equivalent.unit || category.unit}
      language={language}
    />,
    {
      width: 1200,
      height: 630,
      fonts,
    }
  )
}
