export default ({ env }) => [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': [
            "'self'",
            'data:',
            'blob:',
            'market-assets.strapi.io',
            env('CF_PUBLIC_ACCESS_URL') ? env('CF_PUBLIC_ACCESS_URL').replace(/^https?:\/\//, '') : '',
          ],
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            'market-assets.strapi.io',
            env('CF_PUBLIC_ACCESS_URL') ? env('CF_PUBLIC_ACCESS_URL').replace(/^https?:\/\//, '') : '',
          ],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  {
    name: 'strapi::compression',
    config: {
      gzip: true,
      br: false, // Brotli is often slower to compress on the fly, Gzip is safer for CPU
    },
  },
];
