import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoiningFlow from '@site/src/components/JoiningFlow';

import styles from './index.module.css';

const SITUATIONS = [
  { icon: '👋', accent: 'navy', title: 'A new organisation has shown interest', cta: 'Hand off and send the joining pack', to: '/docs/process/enquiry' },
  { icon: '📥', accent: 'blue', title: 'An application has come in', cta: 'Review it and trigger DocuSign', to: '/docs/process/application' },
  { icon: '✍️', accent: 'amber', title: 'An agreement is out for signature', cta: 'Check in, handle requests for changes', to: '/docs/process/agreement' },
  { icon: '🖋️', accent: 'teal', title: 'Signed: the Chair needs to countersign', cta: 'Countersign and confirm', to: '/docs/process/countersignature' },
  { icon: '🎉', accent: 'navy', title: 'Onboard a new member', cta: 'Welcome, notify, give access', to: '/docs/process/onboarding' },
  { icon: '✉️', accent: 'blue', title: 'I need an email template', cta: 'Copy and send, with To/Cc', to: '/docs/emails' },
];

const SECTIONS = [
  { title: 'Getting started', description: 'Who is involved, how the guide works and where to begin.', to: '/docs/getting-started' },
  { title: 'Process overview', description: 'The whole journey from first enquiry to onboarded member, with service levels.', to: '/docs/process/overview' },
  { title: 'Roles and responsibilities', description: 'Who owns each step: Executive Director, LF project lead, membership ops, Chair.', to: '/docs/process/roles' },
  { title: 'Email templates', description: 'Boilerplate emails for prospects, agreements and onboarding, with To/Cc rules.', to: '/docs/emails' },
  { title: 'Levels and fees', description: 'Steering, General and Contributor membership, and the non-negotiable agreement.', to: '/docs/reference/membership-levels' },
  { title: 'FAQ', description: 'Standard answers to the questions applicants ask most.', to: '/docs/reference/faq' },
  { title: 'Tracker', description: 'What to record for every prospect and application.', to: '/docs/reference/tracker' },
  { title: 'Links', description: 'AutoJoin, DocuSign, registration form, GitHub and Drive in one place.', to: '/docs/reference/links' },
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
          Everything needed to bring a new organisation into the Appia Foundation:
          the steps, who owns each one, the emails to send and the answers to common questions.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started">
            Start here
          </Link>
          <a className={styles.textButton} href="#how-joining-works">
            See the steps
          </a>
        </div>
      </div>
    </header>
  );
}

function Situations() {
  return (
    <section className={styles.situations}>
      <div className="container">
        <Heading as="h2">What do you need to do?</Heading>
        <p className={styles.lede}>Pick the situation you are in. Each page tells you who does what, what to send, and what happens next.</p>
        <div className={styles.situationGrid}>
          {SITUATIONS.map((item) => (
            <Link key={item.to} className={clsx(styles.situationCard, styles[item.accent])} to={item.to}>
              <span className={styles.icon} aria-hidden="true">{item.icon}</span>
              <Heading as="h3">{item.title}</Heading>
              <span className={styles.cta}>{item.cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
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
        <Cards title="Guide sections" items={SECTIONS} />
        <Situations />
        <JoiningFlow />
        
      </main>
    </Layout>
  );
}
