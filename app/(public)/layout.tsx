import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ParamProvider } from 'src/providers/ParamProvider'
import ScrollProvider from 'src/providers/ScrollProvider'
import Footer from 'components/layout/Footer'
import Header from 'components/layout/Header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  alternates: {
    canonical: './',
  },
}

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      <Suspense fallback={<div className='blank' />}>
        <ScrollProvider />
        <ParamProvider onWebsite>
          <main id='contenu' role='main' tabIndex={-1}>
            {children}
          </main>
        </ParamProvider>
      </Suspense>
      <Footer />
    </>
  )
}

export default Layout
