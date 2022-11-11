import Link from '@docusaurus/Link'
import clsx from 'clsx'
import React from 'react'
import styles from './styles.module.css'

const FeatureList = [
  {
    title: 'Analysis Options',
    Svg: require('@site/static/img/analysis_options.svg').default,
    description: (
      <>
        The set of rules that encourage good coding practices for applications,
        packages, and plugins.
      </>
    ),
    link: 'analysis_options/about',
  },
  {
    title: 'Logster',
    Svg: require('@site/static/img/logster.svg').default,
    description: (
      <>An extensible logger for applications, packages and plugins.</>
    ),
    link: 'logster/about',
  },
  {
    title: 'Stylish',
    Svg: require('@site/static/img/stylish.svg').default,
    description: (
      <>A set of UI elements and patterns with rules and guidelines.</>
    ),
    link: 'stylish/about',
  },
]

function Feature({ Svg, title, description, link }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className={(styles.buttons, 'text--center')}>
        <Link className="button button--primary button--lg" to={link}>
          Read More
        </Link>
      </div>
    </div>
  )
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  )
}
