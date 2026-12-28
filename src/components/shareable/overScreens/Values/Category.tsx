import dynamic from 'next/dynamic'
import type { Category } from 'types/category'
import type { OverScreenInfo } from 'types/overscreen'
import Actions from 'src/components/outils/equivalents/actions/Actions'
import ComparisonOverscreen from 'components/comparateur/overscreens/ComparisonOverscreen'
import FaqsOverscreen from 'components/faq/FaqsOverscreen'
import AlimentationIntegrate from '../AlimentationIntegrate'
import Integrate from '../Integrate'
import LivraisonIntegrate from '../LivraisonIntegrate'
import Share from '../Share'
import TransportIntegrate from '../TransportIntegrate'
import TransportShare from '../TransportShare'

const FruitsEtLegumesData = dynamic(() => import('../Data/FruitsEtLegumesData'))
const LivraisonData = dynamic(() => import('../Data/LivraisonData'))

export const overScreenCategoryValues: (category: Category) => Record<string, OverScreenInfo> = (category) => {
  const values = {
    partager: {
      title: 'share',
      children:
        category.slug === 'transport' ? <TransportShare /> : <Share category={category} tracking={category.name} />,
    },
    integrer: {
      title: 'integrate',
      children: (
        <Integrate
          category={category}
          path={category ? category.slug : 'comparateur'}
          tracking={category ? category.name : 'Comparateur'}
        />
      ),
    },
    actions: {
      image: '/images/icn-actions.svg',
      title: 'actions',
      children: <Actions overscreen tracking={category.name} category={category.name} />,
      fullHeight: true,
    },
  }
  if (category.slug === 'chauffage') {
    return {
      ...values,
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
    }
  }
  if (category.slug === 'teletravail') {
    return {
      ...values,
      actions: {
        image: '/images/icn-actions.svg',
        title: 'actions',
        children: <Actions overscreen tracking='Télétravail' category='Télétravail' />,
        fullHeight: true,
      },
    }
  }
  if (category.slug === 'fruitsetlegumes') {
    return {
      ...values,
      data: {
        image: '/images/icn-understand.svg',
        title: 'understand',
        children: <FruitsEtLegumesData />,
      },
    }
  }
  if (category.slug === 'transport') {
    return {
      ...values,
      integrer: {
        title: 'integrate-new',
        children: <TransportIntegrate />,
      },
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
      comparison0: {
        title: 'comparison',
        hideTitle: true,
        children: <ComparisonOverscreen index={0} />,
        fullHeight: true,
      },
      comparison1: {
        title: 'comparison',
        hideTitle: true,
        children: <ComparisonOverscreen index={1} />,
        fullHeight: true,
      },
    }
  }
  if (category.slug === 'usagenumerique') {
    return {
      ...values,
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
    }
  }
  if (category.slug === 'livraison') {
    return {
      ...values,
      integrer: {
        title: 'integrate-new',
        children: <LivraisonIntegrate />,
      },
      partager: {
        title: 'share',
        children: (
          <Share
            path='outils/livraison?tab=simulateur'
            category={category}
            tracking={category.name}
            extraKit='livraison'
          />
        ),
      },
      data: {
        image: '/images/icn-understand.svg',
        title: 'understand',
        children: <LivraisonData />,
      },
    }
  }
  if (category.slug === 'alimentation') {
    return {
      ...values,
      partager: {
        title: 'share',
        children: <Share category={category} tracking={category.name} extraKit='alimentation' />,
      },
      integrer: {
        title: 'integrate',
        children: <AlimentationIntegrate />,
      },
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
    }
  }
  if (category.slug === 'repas') {
    return {
      ...values,
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
      actions: {
        image: '/images/icn-actions.svg',
        title: 'actions',
        children: <Actions overscreen tracking='Repas' category='Repas' />,
        fullHeight: true,
      },
    }
  }

  if (category.slug === 'numerique') {
    return {
      ...values,
      faq: {
        image: '/images/icn-understand.svg',
        title: 'faq',
        children: <FaqsOverscreen filter={category.name} page={category.name} />,
        fullHeight: true,
        noHeaderSeparator: true,
        bottomButtonLabel: 'backToResults',
      },
    }
  }
  return values
}
