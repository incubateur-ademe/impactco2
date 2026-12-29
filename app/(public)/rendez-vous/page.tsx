import type { Metadata } from 'next'
import Breadcrumbs from 'components/breadcrumbs/Breadcrumbs'
import RendezVous from 'components/contact/RendezVous'
import FooterBanner from 'components/layout/FooterBanner'

export const metadata: Metadata = {
  title: 'Prendre rendez-vous | Impact CO₂',
  description:
    "Besoin d'aide ou d'accompagnement dans vos projets de sensibilisation ? Prendre rendez-vous avec l'équipe Impact CO2",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

const RDVPage = () => {
  return (
    <>
      <Breadcrumbs current='Prendre rendez-vous' links={[{ label: 'Accueil', link: '/' }]} />
      <RendezVous />
      <FooterBanner />
    </>
  )
}

export default RDVPage
