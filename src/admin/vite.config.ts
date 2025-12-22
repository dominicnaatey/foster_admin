import { mergeConfig, type UserConfig } from 'vite';

export default (config: UserConfig) => {
  return mergeConfig(config, {
    plugins: [
      {
        name: 'pwa-injector',
        transformIndexHtml(html: string) {
          return {
            html,
            tags: [
              {
                tag: 'link',
                attrs: { rel: 'manifest', href: '/manifest.json' },
                injectTo: 'head',
              },
              {
                tag: 'meta',
                attrs: { name: 'theme-color', content: '#4945ff' },
                injectTo: 'head',
              },
              {
                tag: 'script',
                children: `
                  if ('serviceWorker' in navigator) {
                    window.addEventListener('load', () => {
                      navigator.serviceWorker.register('/sw.js').then(registration => {
                        console.log('SW registered: ', registration);
                      }).catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                      });
                    });
                  }
                `,
                injectTo: 'body',
              },
            ],
          };
        },
      },
    ],
  });
};
