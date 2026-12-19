import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoiningFlow from '@site/src/components/JoiningFlow';

import styles from './index.module.css';

const SITUATIONS = [
  { icon: '👋', accent: 'navy', title: 'A new organisation has shown interest', cta: 'Introduce, hand off, send the joining pack', to: '/docs/process/enquiry' },
  { icon: '📥', accent: 'blue', title: 'An application has come in', cta: 'Review it and trigger DocuSign', to: '/docs/process/application' },
  { icon: '✍️', accent: 'amber', title: 'An agreement is out for signature', cta: 'Check in, handle requests for changes', to: '/docs/process/agreement' },
  { icon: '🖋️', accent: 'teal', title: 'Signed: the Chair needs to countersign', cta: 'Countersign and confirm', to: '/docs/process/countersignature' },
  { icon: '🎉', accent: 'navy', title: 'Onboard a new member', cta: 'Welcome, notify, give access', to: '/docs/process/onboarding' },
  { icon: '✉️', accent: 'blue', title: 'I need an email template', cta: 'Copy and send, with To/Cc', to: '/docs/emails' },
];

const SECTIONS = [
  { title: 'Start here', description: 'What this guide is, the six stages and the ground rules.', to: '/docs/getting-started' },
  { title: 'Executive Director', description: 'Your tasks, a tick list for each organisation, and what to say.', to: '/docs/executive-director' },
  { title: 'Process overview', description: 'The whole journey on one page. Click a step to see what to do.', to: '/docs/process/overview' },
  { title: 'Email templates', description: 'Ready-to-copy emails with To and Cc for every step.', to: '/docs/emails' },
  { title: 'Levels and fees', description: 'Steering, General and Contributor, and the payment terms.', to: '/docs/reference/membership-levels' },
  { title: 'The agreement at a glance', description: 'A plain summary of the Membership Agreement Package, with the full text and PDF.', to: '/docs/reference/agreement-package' },
  { title: 'FAQ', description: 'Standard answers to the questions applicants ask.', to: '/docs/reference/faq' },
  { title: 'Open questions', description: 'Everything not yet agreed, with a proposed owner.', to: '/docs/reference/open-questions' },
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
          How an organisation joins the Appia Foundation, from first conversation to active member:
          the steps, who owns each one and the emails to send.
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

const ABOUT = [
  { label: 'What it is', text: 'One agreed way to bring in a new member, so every organisation gets the same answers and nothing is left without an owner.' },
  { label: 'Who it is for', text: 'The Executive Director, the Linux Foundation project lead and Linux Foundation membership operations.' },
  { label: 'How to use it', text: 'Find the stage, follow the numbered steps, copy the email. Detail, clause references and open questions are one click away.' },
  { label: 'Status', text: 'Draft for review in January 2027. Points marked TO CONFIRM are not yet agreed.' },
];

function About() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={styles.aboutGrid}>
          {ABOUT.map((item) => (
            <div key={item.label} className={styles.aboutItem}>
              <span className={styles.aboutLabel}>{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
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
        <About />
        <Cards title="Guide sections" items={SECTIONS} />
        <Situations />
        <JoiningFlow />
        
      </main>
    </Layout>
  );
}
