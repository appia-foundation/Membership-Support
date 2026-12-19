import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoiningFlow from '@site/src/components/JoiningFlow';

import styles from './index.module.css';

const RESOURCES = [
  { step: 'Who does what', title: 'Roles and responsibilities', description: 'One owner at every step.', to: '/docs/process/roles' },
  { step: 'The detail', title: 'Process overview', description: 'Each stage in full, with service levels.', to: '/docs/process/overview' },
  { step: 'Copy and send', title: 'Email templates', description: 'Boilerplate emails and who to copy on each.', to: '/docs/emails' },
  { step: 'Reference', title: 'Levels and fees', description: 'Steering, General and Contributor membership.', to: '/docs/reference/membership-levels' },
  { step: 'Reference', title: 'FAQ', description: 'Standard answers to common questions.', to: '/docs/reference/faq' },
];

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation</p>
        <Heading as="h1" className="hero__title">
          Membership Support
        </Heading>
        <p className="hero__subtitle">
          How an organisation joins the Appia Foundation, from first enquiry to
          onboarded member: the steps, who owns each one, and the emails to use.
        </p>
        <div className={styles.buttons}>
          <a className="button button--secondary button--lg" href="#how-joining-works">
            See the steps
          </a>
          <Link
            className="button button--outline button--lg"
            style={{color: '#ffffff', borderColor: '#ffffff'}}
            to="/docs/emails">
            Email templates
          </Link>
        </div>
      </div>
    </header>
  );
}

function Cards({title, items}) {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2">{title}</Heading>
        <div className={styles.sectionGrid}>
          {items.map((item) => (
            <Link key={item.to} className={styles.sectionCard} to={item.to}>
              <span className={styles.step}>{item.step}</span>
              <Heading as="h3">{item.title}</Heading>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Membership Support"
      description="How an organisation joins the Appia Foundation: process, roles, email templates and reference.">
      <HomepageHeader />
      <main>
        <JoiningFlow />
        <Cards title="Tools and reference" items={RESOURCES} />
      </main>
    </Layout>
  );
}
