import type { Metadata } from 'next'
import ComparateurPage from 'components/outils/comparateur/ComparateurPage'
import RedirectEtiquette from 'src/components/outils/comparateur/RedirectEtiquette'
import { toolsJsonLd } from 'utils/jsonLd'
import { metaDescriptions, metaTitles } from 'utils/meta'
import Suggestion from 'components/layout/Suggestion'

export const dynamic = 'force-static'

export async function generateMetadata(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}): Promise<Metadata> {
  const searchParams = await props.searchParams
  const language = (searchParams.language as string) || 'fr'
  const isEtiquette = searchParams.etiquette === 'true'
  if (isEtiquette) {
    return {
      title: `${metaTitles['comparateur-etiquettes'][language]} | Impact CO₂`,
      description: metaDescriptions['comparateur-etiquettes'][language],
      openGraph: {
        creators: 'ADEME',
        images: `meta/comparateur-etiquettes-${language}.png`,
      },
    }
  }
  return {
    title: `${metaTitles.comparateur[language]} | Impact CO₂`,
    description: metaDescriptions.comparateur[language],
    openGraph: {
      creators: 'ADEME',
      images:
        Object.entries(searchParams).length === 0
          ? `meta/comparateur-${language}.png`
          : `${process.env.NEXT_PUBLIC_IMAGE_URL}/api/dynamics/comparateur?${Object.entries(searchParams)
              .map(([key, value]) => `${key}=${value}`)
              .join('&')}`,
    },
  }
}

const page = () => {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsJsonLd.comparateur) }}
      />
      <RedirectEtiquette />
      <ComparateurPage />
      <Suggestion fromLabel='Comparateur' simulatorName='du comparateur carbone' />
    </>
  )
}

export default page
