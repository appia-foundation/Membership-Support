import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoiningFlow from '@site/src/components/JoiningFlow';

import styles from './index.module.css';

const SITUATIONS = [
  { stage: 'Stage 1', accent: 's1', title: 'A new organisation has shown interest', cta: 'Introduce and send the joining pack', to: '/docs/process/enquiry' },
  { stage: 'Stage 2', accent: 's2', title: 'An application has come in', cta: 'Validate it', to: '/docs/process/application' },
  { stage: 'Stage 3', accent: 's3', title: 'An agreement is out for signature', cta: 'Check in', to: '/docs/process/agreement' },
  { stage: 'Stage 4', accent: 's4', title: 'Signed: the Chair countersigns', cta: 'Countersign and confirm', to: '/docs/process/countersignature' },
  { stage: 'Stage 5', accent: 's5', title: 'Onboard a new member', cta: 'Welcome and give access', to: '/docs/process/onboarding' },
  { stage: 'Any stage', accent: 's0', title: 'I need an email template', cta: 'Copy and send', to: '/docs/emails' },
];

const SECTIONS = [
  { title: 'Start here', description: 'What this guide is, the six stages and the ground rules.', to: '/docs/getting-started' },
  { title: 'ED, PM and PMO roles', description: 'What each role owns, step by step, and how the ED is kept informed.', to: '/docs/executive-director' },
  { title: 'Process overview', description: 'The whole journey on one page. Click a step to see what to do.', to: '/docs/process/overview' },
  { title: 'Email templates', description: 'Ready-to-copy emails with To and Cc for every step.', to: '/docs/emails' },
  { title: 'Levels and fees', description: 'Steering, General and Contributor, and the payment terms.', to: '/docs/reference/membership-levels' },
  { title: 'Membership Agreement', description: 'The full Membership Agreement Package, clause by clause, with the PDF.', to: '/docs/membership-agreement' },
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
  { label: 'Who it is for', text: 'The Executive Director, the PM and PMO.' },
  { label: 'How to use it', text: 'Find the stage, follow the numbered steps, copy the email. Detail, clause references and open questions are one click away.' },
  { label: 'Status', text: 'Draft for review in January 2027. Points marked TO CONFIRM are not yet agreed.' },
];

function About() {
  return (
    <section id="about" className={styles.about}>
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
    <section id="what-to-do" className={styles.situations}>
      <div className="container">
        <Heading as="h2">What do you need to do?</Heading>
        <p className={styles.lede}>Pick the stage you are at. Colours run from the first stage (lightest) to the last (darkest).</p>
        <div className={styles.situationGrid}>
          {SITUATIONS.map((item) => (
            <Link key={item.to} className={clsx(styles.situationCard, styles[item.accent])} to={item.to}>
              <span className={styles.stageChip}>{item.stage}</span>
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
    <section id="guide-sections" className={styles.sections}>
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

// "On this page" menu: on the left, floating, numbered, and it highlights the
// section being read. Same pattern as the other Appia guidance sites.
const TOC = [
  {id: 'about', label: 'About this guide'},
  {id: 'guide-sections', label: 'Guide sections'},
  {id: 'what-to-do', label: 'What do you need to do?'},
  {id: 'how-joining-works', label: 'How joining works'},
  {id: 'step-1', label: 'Step by step'},
];

function OnThisPage() {
  const [active, setActive] = useState(TOC[0].id);
  const navRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      let current = TOC[0].id;
      TOC.forEach(({id}) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - 140 <= 0) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = TOC[TOC.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  // On small screens the menu scrolls sideways: keep the current item in view.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav && nav.querySelector('[aria-current="location"]');
    if (nav && link && nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: link.offsetLeft - 16, behavior: 'smooth'});
  }, [active]);
  const activeIndex = TOC.findIndex((t) => t.id === active);
  return (
    <nav className={styles.toc} aria-label="On this page" ref={navRef}>
      <p className={styles.tocTitle}>On this page</p>
      <ol className={styles.tocList}>
        {TOC.map((t, i) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className={clsx(styles.tocLink, i === activeIndex && styles.tocActive, i < activeIndex && styles.tocDone)}
              aria-current={i === activeIndex ? 'location' : undefined}
              style={{'--c': `var(--stage-${i + 1})`}}>
              <span className={styles.tocNum}>{i + 1}</span>
              <span>{t.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Home() {
  return (
    <Layout
      title="Membership Support"
      description="How an organisation joins the Appia Foundation: process, roles, email templates and reference.">
      <HomepageHeader />
      <main className={styles.layout}>
        <OnThisPage />
        <div className={styles.layoutMain}>
          <About />
          <Cards title="Guide sections" items={SECTIONS} />
          <Situations />
          <JoiningFlow />
        </div>
      </main>
    </Layout>
  );
}
