// @ts-check

const SITE = 'https://appiafoundation.org';
// Brand assets are loaded from the Appia Foundation website so they stay in step with it.
// To self-host instead, save the files to static/img/ and change these to 'img/<file>'.
const LOGO_WHITE = `${SITE}/wp-content/uploads/sites/6/2026/06/Appia-logo_horizontal-white.svg`;
const ICON_COLOUR = `${SITE}/wp-content/uploads/sites/6/2026/06/cropped-Appia-logo_icon-color-270x270.png`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia Foundation: Membership Support',
  tagline: 'How an organisation joins the Appia Foundation, from first enquiry to onboarded member',
  favicon: ICON_COLOUR,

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
          routeBasePath: 'docs',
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
      image: ICON_COLOUR,
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
      navbar: {
        title: 'Membership Support',
        logo: { alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, target: '_self' },
        items: [
          { type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide' },
          { to: '/docs/emails', label: 'Email templates', position: 'left' },
          { to: '/docs/reference/faq', label: 'FAQ', position: 'left' },
          { href: SITE, label: 'Appia Foundation', position: 'right' },
          { href: 'https://github.com/appia-foundation/Membership-Support', position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
          { href: 'https://join.appiafoundation.org', label: 'Become a Member', position: 'right', className: 'navbar-cta' },
        ],
      },
      footer: {
        style: 'dark',
        logo: { alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, width: 180 },
        links: [
          {
            title: 'Guide',
            items: [
              { label: 'Getting started', to: '/docs/getting-started' },
              { label: 'The joining process', to: '/docs/process/overview' },
              { label: 'Email templates', to: '/docs/emails' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Membership levels and fees', to: '/docs/reference/membership-levels' },
              { label: 'FAQ', to: '/docs/reference/faq' },
              { label: 'Tracker and statuses', to: '/docs/reference/tracker' },
            ],
          },
          {
            title: 'Appia Foundation',
            items: [
              { label: 'appiafoundation.org', href: SITE },
              { label: 'Join', href: `${SITE}/join/` },
              { label: 'GitHub', href: 'https://github.com/appia-foundation' },
              { label: 'Trademark guidelines', href: 'https://jointdevelopment.org/policies/trademark-policy/' },
            ],
          },
        ],
        copyright: `Joint Development Foundation Projects, LLC, APPIA Series. This is draft guidance and is subject to change.`,
      },
      prism: {},
    }),
};

module.exports = config;
