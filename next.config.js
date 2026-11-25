/* eslint-disable @typescript-eslint/no-var-requires */
const helmet = require('helmet')
const { withSentryConfig } = require('@sentry/nextjs/config')
/*const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
/*const withStatoscope = require('next-statoscope')({
  enabled: process.env.ANALYZE === 'true',
})*/

const csp = {
  ...helmet.contentSecurityPolicy.getDefaultDirectives(),
  'img-src': ["'self'", 'https:', 'data:'],
  'frame-ancestors': ["'self'", 'https:', 'file:'],
  'connect-src': [
    "'self'",
    process.env.NEXT_PUBLIC_MATOMO_SITE_URL,
    'https://photon.komoot.io',
    'https://sentry.incubateur.net',
    'https://cdn.jsdelivr.net',
  ],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    `${process.env.NEXT_PUBLIC_MATOMO_SITE_URL}/matomo.js`,
    `${process.env.NEXT_PUBLIC_MATOMO_SITE_URL}/plugins/HeatmaSessionRecording/configs.php`,
    'https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js',
    'https://preimpactco2.osc-fr1.scalingo.io',
  ],
  'frame-src': ["'self'", process.env.CONNECT_IFRAME, 'https://preimpactco2.osc-fr1.scalingo.io'],
}

if (process.env.UNSAFE_EVAL === 'true') {
  csp['script-src'].push("'unsafe-eval'")
}

const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'Content-Security-Policy',
    value: Object.keys(csp)
      .map((key) => `${key} ${csp[key].join(' ')}`)
      .join(';'),
  },
]

const securityHeadersIFramable = [
  {
    key: 'Content-Security-Policy',
    value: Object.keys(csp)
      .filter((key) => key !== 'frame-ancestors')
      .map((key) => `${key} ${csp[key].join(' ')}`)
      .join(';'),
  },
]

const images = process.env.NEXT_PUBLIC_IMAGE_URL?.startsWith('https')
  ? {
      protocol: 'https',
      hostname: process.env.NEXT_PUBLIC_IMAGE_URL.split('https://')[1],
      port: '',
      pathname: '/api/dynamics/**',
    }
  : {
      protocol: 'http',
      hostname: 'localhost',
      port: '3000',
      pathname: '/api/dynamics/**',
    }

// Derrière le WAF de l'incubateur (waf-base, host_header: upstream), Next.js reçoit le Host de
// Scalingo et non le domaine public : sans cette liste, il refuse toute Server Action dont
// l'Origin est le domaine public. NEXT_PUBLIC_URL porte ce domaine (www.impactco2.fr redirige
// vers impactco2.fr). Un autre domaine public servi par le WAF s'ajoute ici.
const serverActionsAllowedOrigins = (() => {
  try {
    return process.env.NEXT_PUBLIC_URL ? [new URL(process.env.NEXT_PUBLIC_URL).host] : []
  } catch {
    return []
  }
})()

const nextConfig = {
  agentRules: false,
  transpilePackages: ['@tanstack/react-query', '@tanstack/query-core'],
  reactStrictMode: true,
  images: {
    remotePatterns: [images, new URL(`https://${process.env.NEXT_PUBLIC_S3_BUCKET_NAME}.s3.fr-par.scw.cloud/**`)],
  },
  experimental: {
    agentUpgrade: false,
    cpus: process.env.CPUS ? parseInt(process.env.CPUS, 10) : undefined,
    serverActions: {
      allowedOrigins: serverActionsAllowedOrigins,
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: '/iframes/:path*',
        headers: securityHeadersIFramable,
      },
      {
        source: '/api/v1/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/etude-figaro',
        destination: '/etude-figaro/index.html',
        permanent: true,
      },
      {
        source: '/etude-laredoute',
        destination: '/etude-laredoute/index.html',
        permanent: true,
      },
      {
        source: '/detecteur-co2',
        destination: '/outils/detecteur',
        permanent: true,
      },
      {
        source: '/contenu/detecteur-co2',
        destination: '/outils/detecteur',
        permanent: true,
      },
      {
        source: '/guide-utilisation',
        destination: '/doc/guide-utilisation',
        permanent: true,
      },
      {
        source: '/api-doc',
        destination: '/doc/api',
        permanent: true,
      },
      {
        source: '/categories',
        destination: '/thematiques',
        permanent: true,
      },
      {
        source: '/convertisseur',
        destination: '/outils/comparateur',
        permanent: true,
      },
      {
        source: '/outils/repas/:slug*',
        destination: '/outils/alimentation/:slug*',
        permanent: true,
      },
      {
        source: '/categories/:slug*',
        destination: '/:slug*',
        permanent: true,
      },
      {
        source: '/iframes/categories/:slug*',
        destination: '/iframes/:slug*',
        permanent: true,
      },
      {
        source: '/iframes/transport/teletravail',
        destination: '/iframes/teletravail',
        permanent: true,
      },
      {
        source: '/iframes/convertisseur',
        destination: '/iframes/comparateur',
        permanent: true,
      },
      {
        source: '/iframelivraison.js',
        destination: '/iframe.js',
        permanent: true,
      },
      { source: '/comparateur', destination: '/outils/comparateur', permanent: true },
      { source: '/caspratiques/:slug*', destination: '/outils/caspratiques/:slug*', permanent: true },
      { source: '/usagenumerique/:slug*', destination: '/outils/usagenumerique/:slug*', permanent: true },
      { source: '/livraison/:slug*', destination: '/outils/livraison/:slug*', permanent: true },
      { source: '/chauffage/:slug*', destination: '/outils/chauffage/:slug*', permanent: true },
      { source: '/transport/teletravail', destination: '/outils/teletravail', permanent: true },
      { source: '/transport/:slug*', destination: '/outils/transport/:slug*', permanent: true },
      { source: '/fruitsetlegumes/:slug*', destination: '/outils/fruitsetlegumes/:slug*', permanent: true },
      { source: '/numerique/:slug*', destination: '/outils/numerique/:slug*', permanent: true },
      { source: '/repas/:slug*', destination: '/outils/alimentation/:slug*', permanent: true },
      { source: '/habillement/:slug*', destination: '/outils/habillement/:slug*', permanent: true },
      { source: '/mobilier/:slug*', destination: '/outils/mobilier/:slug*', permanent: true },
      { source: '/electromenager/:slug*', destination: '/outils/electromenager/:slug*', permanent: true },
      { source: '/boisson/:slug*', destination: '/outils/boisson/:slug*', permanent: true },
    ]
  },
}

// For all available options, see:
// https://github.com/getsentry/sentry-webpack-plugin#options.
const sentryWebpackPluginOptions = {
  // For all available options, see:
  // https://github.com/getsentry/sentry-webpack-plugin#options

  // Suppresses source map uploading logs during build
  silent: true,
  org: process.env.SENTRY_ORG,
  project: 'impact-co2',
  url: process.env.SENTRY_URL,
}

module.exports = () =>
  //withStatoscope(
  //withBundleAnalyzer(
  withSentryConfig(nextConfig, sentryWebpackPluginOptions)
//)
//)
