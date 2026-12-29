import type { Metadata } from 'next'
import NotFoundPage from 'src/views/NotFoundPage'
import Suggestion from 'components/layout/Suggestion'

export const metadata: Metadata = {
  title: 'Page non trouvée | Impact CO₂',
}

const NotFound = () => {
  return (
    <>
      <NotFoundPage />
      <Suggestion fromLabel='Page non trouvée' simulatorName='du site' noRDV />
    </>
  )
}

export default NotFound
