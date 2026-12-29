import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import TranslationProvider from 'src/providers/TranslationProvider'
import type { Language } from 'types/equivalent'
import { categories } from 'data/categories'
import Equivalent from 'components/outils/equivalents/EquivalentPage'
import { equivalentsSimulators } from 'components/outils/equivalents/simulators/equivalentsSimulators'
import { getName } from 'utils/Equivalent/equivalent'
import Suggestion from 'components/layout/Suggestion'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ tool: string; equivalent: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const prefixes: Record<string, string> = {
  fr: 'Empreinte carbone',
  en: 'Carbon footprint',
  es: 'Huella de carbono',
}

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const searchParams = await props.searchParams
  const params = await props.params
  const category = categories.find((category) => category.slug === params.tool)

  if (!category || !category.equivalents) {
    return parent as Metadata
  }
  const fullSlug = decodeURIComponent(params.equivalent)
  const [slug] = fullSlug.split('+')
  const equivalent = category.equivalents.find((equivalent) => equivalent.slug === slug)
  if (!equivalent) {
    return parent as Metadata
  }

  const language = (searchParams.language as Language) || 'fr'
  return {
    title: `${prefixes[language]} ${getName(language, equivalent)} | Impact CO₂`,
    description:
      language === 'en'
        ? `Discover the carbon impact of a ${getName(language, equivalent, true, 1, true)} thanks to CO2 Impact and ADEME data`
        : language === 'es'
          ? `Décubre el impacto de carbono de ${getName(language, equivalent, true, 1, true)} gracias a Impact CO2 y a los datos de la ADEME`
          : `Découvrir l'impact carbone d'1 ${getName(language, equivalent, true, 1, true)} grâce à Impact CO2 et aux données de l'ADEME`,
    openGraph: {
      creators: 'ADEME',
      images: `meta/${fullSlug}-${language}.png`,
    },
  }
}

const EquivalentPage = async (props: Props) => {
  const params = await props.params
  const category = categories.find((category) => category.slug === params.tool)
  if (!category || !category.equivalents) {
    return notFound()
  }
  const [slug, carpool] = decodeURIComponent(params.equivalent).split('+')
  const equivalent = category.equivalents.find((equivalent) => equivalent.slug === slug)
  if (!equivalent) {
    return notFound()
  }

  return (
    <TranslationProvider>
      <Equivalent
        category={category}
        equivalent={
          carpool
            ? {
                ...equivalent,
                carpool: Number(carpool),
                link: `${equivalent.link}+${carpool}`,
                slug: `${slug}+${carpool}`,
              }
            : equivalent
        }
        simulator={equivalentsSimulators[equivalent.slug]}
      />
      <Suggestion fromLabel={getName('fr', equivalent)} simulatorName={`de l'objet ${category.name}`} />
    </TranslationProvider>
  )
}

export default EquivalentPage
