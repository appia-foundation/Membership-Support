// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia Foundation: Membership Support',
  tagline: 'How an organisation joins the Appia Foundation, step by step',
  favicon: 'img/favicon.svg',

  // GitHub Pages: https://appia-foundation.github.io/Membership-Support/
  url: 'https://appia-foundation.github.io',
  baseUrl: '/Membership-Support/',
  organizationName: 'appia-foundation',
  projectName: 'Membership-Support',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/appia-foundation/Membership-Support/edit/main/',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Membership Support',
        items: [
          { type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide' },
          { href: 'https://appiafoundation.org/', label: 'Appia Foundation', position: 'right' },
          { href: 'https://github.com/appia-foundation/Membership-Support', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Links',
            items: [
              { label: 'Appia Foundation', href: 'https://appiafoundation.org/' },
              { label: 'Join', href: 'https://appiafoundation.org/join/' },
              { label: 'GitHub', href: 'https://github.com/appia-foundation' },
            ],
          },
        ],
        copyright: `Appia Foundation. Draft guidance, last updated 19 December 2026.`,
      },
      prism: {},
    }),
};

module.exports = config;
