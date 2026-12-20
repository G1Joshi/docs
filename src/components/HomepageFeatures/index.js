import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link'
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Analysis Options',
    Svg: require('@site/static/img/analysis_options.svg').default,
    description: (
      <>
        Strict, modern, conflict-free analyzer and lint rules for Dart and
        Flutter applications, packages, and plugins.
      </>
    ),
    link: 'analysis_options/about',
  },
  {
    title: 'Logster',
    Svg: require('@site/static/img/logster.svg').default,
    description: (
      <>Lightweight, zero-dependency structured logger for Dart and Flutter.</>
    ),
    link: 'logster/about',
  },
  {
    title: 'Stylish',
    Svg: require('@site/static/img/stylish.svg').default,
    description: (
      <>
        Design tokens, tonal palettes, semantic ThemeExtensions, motion, and
        typography helpers for Flutter.
      </>
    ),
    link: 'stylish/about',
  },
  {
    title: 'SwiftPlus',
    Svg: require('@site/static/img/swiftplus.svg').default,
    description: (
      <>Lightweight Swift (SwiftPlus) and SwiftUI (SwiftUIPlus) extensions.</>
    ),
    link: 'swiftplus/about',
  },
];

function Feature({Svg, title, description, link}) {
  return (
    <div className={clsx('col col--3 margin-bottom--lg', styles.featureCard)}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
      <div className={clsx('text--center', styles.featureCta)}>
        <Link className="button button--primary button--lg" to={link}>
          Read More
        </Link>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={clsx('row', styles.featuresRow)}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
