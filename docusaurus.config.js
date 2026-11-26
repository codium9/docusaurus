// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'GitBook',
  tagline: 'wiki',
  url: 'https://wiki.xscale.fr',
  baseUrl: '/',
  organizationName: 'codium9',
  projectName: 'docusaurus',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Applique le thème mémorisé avant le rendu (évite le flash)
  scripts: [{ src: '/js/site-theme.js', async: false }],

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['fr'],
        docsRouteBasePath: '/docs',
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: [require.resolve('./src/css/custom.css'), require.resolve('./src/css/themes.css')],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Le sélecteur de thème remplace le bouton clair/sombre
      colorMode: { disableSwitch: true, respectPrefersColorScheme: false },
      navbar: {
        title: '',
        logo: {
          alt: 'Logo',
          src: 'travaux-routiers.png',
        },
        items: [
          { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: '🎯Wiki' },
          { to: '/blog', label: '📝Blog', position: 'left' },
          { type: 'custom-themeSelect', position: 'right' },
          { href: 'https://github.com/codium9/docusaurus', position: 'right', className: 'header-github-link', 'aria-label': 'GitHub' },
        ],
      },
      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,
      },
    }),
};

module.exports = config;
