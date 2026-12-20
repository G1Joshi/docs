// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Jeevan Joshi',
  tagline: 'Good Code Documents Itself...!!!',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://g1joshi.dev',
  baseUrl: '/docs/',

  organizationName: 'G1Joshi',
  projectName: 'docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'analysis_options',
        path: 'analysis_options',
        routeBasePath: 'analysis_options',
        sidebarPath: './sidebars.js',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'logster',
        path: 'logster',
        routeBasePath: 'logster',
        sidebarPath: './sidebars.js',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'stylish',
        path: 'stylish',
        routeBasePath: 'stylish',
        sidebarPath: './sidebars.js',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'swiftplus',
        path: 'swiftplus',
        routeBasePath: 'swiftplus',
        sidebarPath: './sidebars.js',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Docs',
        logo: {
          alt: 'Docs',
          src: 'img/logo.png',
        },
        items: [
          {
            href: 'https://g1joshi.dev',
            label: 'Portfolio',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Analysis Options',
                to: 'analysis_options/about',
              },
              {
                label: 'Logster',
                to: 'logster/about',
              },
              {
                label: 'Stylish',
                to: 'stylish/about',
              },
              {
                label: 'SwiftPlus',
                to: 'swiftplus/about',
              },
            ],
          },
          {
            title: 'Social',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/G1Joshi',
              },
              {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/G1Joshi',
              },
              {
                label: 'X',
                href: 'https://x.com/G1Joshii',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blogs',
                href: 'https://g1joshi.dev/blogs',
              },
            ],
          },
        ],
        copyright: 'Code with 💙 by G1',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['dart', 'bash', 'swift', 'ruby'],
      },
    }),
};

export default config;
