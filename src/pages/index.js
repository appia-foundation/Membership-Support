import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const STAGES = [
  { step: 'Stage 1', title: 'Enquiry', description: 'Answer every enquiry quickly and consistently, and name an owner.', to: '/docs/process/enquiry' },
  { step: 'Stage 2', title: 'Application', description: 'Review and validate the online application.', to: '/docs/process/application' },
  { step: 'Stage 3', title: 'Agreement', description: 'Send the agreement for signature and follow up.', to: '/docs/process/agreement' },
  { step: 'Stage 4', title: 'Countersignature', description: 'The Steering Committee Chair countersigns for the Project.', to: '/docs/process/countersignature' },
  { step: 'Stage 5', title: 'Onboarding', description: 'Confirm contacts, announce, and give people access.', to: '/docs/process/onboarding' },
  { step: 'Stage 6', title: 'After joining', description: 'Check in and help new members take part.', to: '/docs/process/after-joining' },
];

const RESOURCES = [
  { step: 'Who does what', title: 'Roles and responsibilities', description: 'One owner at every step.', to: '/docs/process/roles' },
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
          <Link className="button button--secondary button--lg" to="/docs/getting-started">
            Get started
          </Link>
          <Link
            className="button button--outline button--lg"
            style={{color: '#ffffff', borderColor: '#ffffff'}}
            to="/docs/process/overview">
            See the process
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
        <Cards title="The joining process" items={STAGES} />
        <Cards title="Tools and reference" items={RESOURCES} />
      </main>
    </Layout>
  );
}
