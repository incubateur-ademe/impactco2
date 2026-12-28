import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { getCalendarEventById, getCalendarEvents } from 'src/serverFunctions/calendarEvent'
import EventPage from 'src/views/EventPage'
import { toolsJsonLd } from 'src/utils/jsonLd'
import Suggestion from 'components/layout/Suggestion'

type Props = { params: Promise<{ id: string }> }

export const revalidate = 3600

export async function generateStaticParams() {
  const { upcoming, past } = await getCalendarEvents()
  return [...upcoming, ...past].map((event) => ({ id: event.id }))
}

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const params = await props.params
  const event = await getCalendarEventById(params.id)

  if (event) {
    return {
      title: `Kit RSE - ${event.title} | Impact CO₂`,
      description:
        event.description ||
        'Vous êtes en charge des sujets RSE/RSO dans votre organisation ? Chaque année, l’ADEME met à votre disposition des kits de communication liés aux temps forts RSE, gratuits et prêts à l’emploi.',
      openGraph: {
        creators: 'ADEME',
        images: event.metaImage
          ? `https://${process.env.NEXT_PUBLIC_S3_BUCKET_NAME}.s3.fr-par.scw.cloud/${event.metaImage}`
          : 'meta/kit-rse.webp',
      },
    }
  }

  return parent as Metadata
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params

  const event = await getCalendarEventById(id)
  if (!event) {
    return notFound()
  }
  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsJsonLd['kit-rse']) }} />
      <EventPage event={event} />
      <Suggestion noRDV fromLabel='Événement calendrier' simulatorName='du calendrier Kit RSE' />
    </>
  )
}
