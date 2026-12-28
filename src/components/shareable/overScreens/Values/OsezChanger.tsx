import dynamic from 'next/dynamic'
import type { OverScreenInfo } from 'types/overscreen'
import Actions from 'src/components/outils/equivalents/actions/Actions'
import Integrate from '../Integrate'
import Share from '../Share'

const OsezChangerData = dynamic(() => import('../Data/OsezChangerData'))

export const overScreenOsezChangerValues: () => Record<string, OverScreenInfo> = () => {
  return {
    partager: {
      title: 'share',
      children: (
        <Share
          category={{
            slug: 'osez-changer',
            name: 'Défi chaussures',
          }}
          path='outils/habillement'
          tracking='OsezChanger'
          anchor='osez-changer'
        />
      ),
    },
    integrer: {
      title: 'integrate',
      children: <Integrate path='habillement/osez-changer' tracking='OsezChanger' />,
    },
    actions: {
      image: '/images/icn-actions.svg',
      title: 'actions',
      children: <Actions overscreen category='Habillement' tracking='OsezChanger' />,
      fullHeight: true,
    },
    data: {
      image: '/images/icn-understand.svg',
      title: 'understand',
      children: <OsezChangerData />,
    },
  }
}
