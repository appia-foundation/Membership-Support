import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import StageExplorer from '@site/src/components/StageExplorer';

import styles from './index.module.css';

// The floating menu on the left: one link to each part of the guide.
const GO_TO = [
  {label: 'ED, PM and PMO roles', to: '/docs/executive-director'},
  {label: 'Process overview', to: '/docs/process/overview'},
  {label: 'Email templates', to: '/docs/emails'},
  {label: 'Membership Agreement ↗', to: 'https://appia-foundation.github.io/membership_and_governance/docs/membership-agreement', external: true},
  {label: 'Levels and fees', to: '/docs/reference/membership-levels'},
  {label: 'FAQ', to: '/docs/reference/faq'},
  {label: 'Open questions', to: '/docs/reference/open-questions'},
  {label: 'About this guide', to: '/docs/getting-started'},
];

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation</p>
        <Heading as="h1" className="hero__title">
          How an organisation joins
        </Heading>
        <p className="hero__subtitle">
          The six stages of joining the Appia Foundation, and who does what at each one.
          Draft for review in January 2027.
        </p>
      </div>
    </header>
  );
}

function GoTo() {
  return (
    <nav className={styles.toc} aria-label="Go to">
      <p className={styles.tocTitle}>Go to</p>
      <ol className={styles.tocList}>
        {GO_TO.map((t, i) => (
          <li key={t.to}>
            <Link to={t.to} className={styles.tocLink} style={{'--c': 'var(--stage-3)'}} {...(t.external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
              <span className={styles.tocNum}>{i + 1}</span>
              <span>{t.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Home() {
  return (
    <Layout
      title="How an organisation joins"
      description="How an organisation joins the Appia Foundation: the stages, who owns each step and the emails to send.">
      <HomepageHeader />
      <main className={styles.layout}>
        <GoTo />
        <div className={styles.layoutMain}>
          <StageExplorer />
        </div>
      </main>
    </Layout>
  );
}
