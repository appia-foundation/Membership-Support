import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

// Edit the flow here. "who" must be one of the keys in WHO.
const WHO = {
  ed: 'Executive Director',
  pl: 'LF project lead',
  mo: 'LF membership ops',
  chair: 'Appia Chair',
  org: 'Organisation',
  auto: 'Automatic',
  done: 'Milestone',
};

const P = '/docs/emails/prospect-emails';
const A = '/docs/emails/agreement-emails';
const O = '/docs/emails/onboarding-emails';

// "auto" marks a step the systems do for you. "details" is what shows when the box is opened.
const PHASES = [
  {
    name: '1. Enquiry',
    nodes: [
      {who: 'ed', text: 'Enquiry received and handed over',
       details: ['Introduce the LF project lead to the organisation and copy LF membership ops.', 'Make no promises about the agreement or fees.'],
       links: [{label: 'Introduction', to: `${P}#p0-introduction-to-the-lf-project-lead`}, {label: 'Internal handoff', to: `${P}#p1-handoff-to-the-lf-team`}]},
      {who: 'pl', text: 'Joining pack sent, logged in tracker',
       details: ['Reply within 2 working days with the joining pack. It says the agreement is non-negotiable, signed as is by every member, and is on the website.', 'Ask which level they want and who will sign. Check LF membership for Steering and General.', 'Log it in the tracker the same day.'],
       links: [{label: 'Joining pack', to: `${P}#p2-joining-pack`}, {label: 'Offer a call', to: `${P}#p5-offer-a-short-call`}]},
    ],
  },
  {
    name: '2. Application',
    nodes: [
      {who: 'org', text: 'Applicant completes the online application (AutoJoin)', auto: 'Submission is recorded automatically. HubSpot holds all registration submissions.',
       details: ['The applicant gives the organisation details, the level, the authorised signatory, the primary (voting) contact and the billing contact.', 'The submission is recorded automatically and HubSpot holds all registration submissions.']},
      {who: 'auto', text: 'Automatic notification to the Project Team', auto: 'Sent automatically on submission.',
       details: ['An email goes to the Project Team mailbox saying who applied, at what level and fee, and who the contacts are.', 'It is easy to miss. The LF project lead checks the mailbox every working day.']},
      {who: 'pl', text: 'Submission reviewed and validated',
       details: ['Claim it: reply "I have this" and copy the Executive Director and LF membership ops.', 'Check the legal entity, level, authorised signatory, contacts and LF membership where needed.', 'Tell the applicant what happens next, then ask membership ops to send the agreement.', 'Update the tracker to "Applied and validated".'],
       links: [{label: 'Application received', to: `${P}#p4-application-received`}, {label: 'Routing request', to: `${A}#a1-request-to-send-the-agreement`}]},
    ],
  },
  {
    name: '3. Agreement',
    nodes: [
      {who: 'mo', text: 'Membership operations sends the agreement by DocuSign',
       details: ['Sent to the authorised signatory, copying the applicant, the Executive Director and the LF project lead.', 'Tell the applicant it is coming and update the tracker to "Agreement sent".'],
       links: [{label: 'Agreement sent', to: `${A}#a2-agreement-sent`}]},
      {who: 'org', text: 'Organisation reviews and signs', note: 'May involve their legal team and take weeks. Some never complete.',
       details: ['Check in after 1 week, then every 2 weeks, while their legal team reviews.', 'If they ask for changes, give the standard answer: the agreement is signed as is.', 'On signature, update the tracker to "Member signed".'],
       links: [{label: 'Check-in', to: `${A}#a3-agreement-check-in`}, {label: 'Request for changes', to: `${A}#a4-reply-to-a-request-for-changes`}]},
      {who: 'chair', text: 'Appia Chair countersigns', auto: 'DocuSign sends the Chair an automatic reminder.',
       details: ['DocuSign routes the agreement to the Chair, with an automatic reminder.', 'If it is not signed after 3 working days, the LF project lead sends a personal nudge.', 'A Linux Foundation signatory countersigns the Sponsorship Agreement.'],
       links: [{label: 'Request to countersign', to: `${A}#a5-request-to-countersign`}, {label: 'Chair reminder', to: `${A}#a6-chair-reminder`}]},
      {who: 'done', text: 'Agreement fully executed',
       details: ['Membership ops confirms to the Executive Director and LF project lead.', 'Update the tracker to "Fully executed". Onboarding starts the same day.'],
       links: [{label: 'Fully executed', to: `${A}#a7-agreement-fully-executed`}]},
    ],
  },
  {
    name: '4. Onboarding',
    nodes: [
      {who: 'pl', text: "Onboarding email to the organisation's project point of contact",
       details: ['Sent the same working day.', 'Asks them to confirm the project lead, the primary, alternate and PR contacts, send the logo and give publicity permission.'],
       links: [{label: 'Onboarding email', to: `${O}#o1-welcome-and-onboarding-request`}]},
      {who: 'pl', text: 'Steering Committee and marketing notified',
       details: ['The Executive Director tells the Steering Committee.', 'The LF project lead notifies marketing. Nothing is published until permission is confirmed.'],
       links: [{label: 'Steering notification', to: `${O}#o4-steering-committee-notification`}, {label: 'Marketing notification', to: `${O}#o5-marketing-notification`}]},
      {who: 'org', text: 'Individuals complete the registration form', auto: 'HubSpot holds all registration submissions.',
       details: ['Each person gives a work email, GitHub username and LFID, and chooses Slack and working groups.', 'HubSpot holds all registration submissions, so check there for new registrations.']},
      {who: 'pl', text: 'Access to GitHub, Google Drive, Slack and mailing lists',
       details: ['Add the person to the GitHub organisation and repositories, the shared Drive folders, Slack and the chosen meeting series and mailing lists.', 'Confirm by email.'],
       links: [{label: 'Access confirmed', to: `${O}#o6-registration-received-and-access-confirmed`}]},
      {who: 'pl', text: '30-day check-in',
       details: ['The Executive Director, with the LF project lead, checks access, working groups and how to get help.'],
       links: [{label: '30-day check-in', to: `${O}#o7-30-day-check-in`}]},
    ],
  },
];

export default function WireDiagram() {
  const total = PHASES.reduce((t, p) => t + p.nodes.length, 0);
  const [open, setOpen] = useState(new Set());
  const toggle = (k) => {
    const next = new Set(open);
    next.has(k) ? next.delete(k) : next.add(k);
    setOpen(next);
  };
  const allKeys = PHASES.flatMap((p, pi) => p.nodes.map((_, i) => `${pi}-${i}`));
  let n = 0;
  return (
    <figure className={styles.wire} aria-label="End-to-end joining flow">
      <div className={styles.top}>
        <ul className={styles.legend}>
          {Object.entries(WHO).map(([k, label]) => (
            <li key={k} data-who={k}><span className={styles.swatch} />{label}</li>
          ))}
          <li><span className={styles.gear}>⚙</span>Automated</li>
        </ul>
        <button type="button" className={styles.expandAll} onClick={() => setOpen(open.size === total ? new Set() : new Set(allKeys))}>
          {open.size === total ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      {PHASES.map((p, pi) => (
        <div key={p.name} className={styles.phase}>
          <div className={styles.phaseName}>{p.name}</div>
          {p.nodes.map((node, i) => {
            n += 1;
            const key = `${pi}-${i}`;
            const isOpen = open.has(key);
            const last = pi === PHASES.length - 1 && i === p.nodes.length - 1;
            return (
              <React.Fragment key={node.text}>
                <div className={styles.row}>
                  <div data-who={node.who} className={clsx(styles.box, node.who === 'auto' && styles.auto, node.who === 'done' && styles.done, isOpen && styles.boxOpen)}>
                    <button type="button" className={styles.head} aria-expanded={isOpen} onClick={() => toggle(key)}>
                      <span className={styles.num}>{n}</span>
                      <span className={styles.titleBlock}>
                        <span className={styles.text}>{node.text}</span>
                        <span className={styles.who}>
                          {WHO[node.who]}
                          {node.auto && <span className={styles.autoTag} title={node.auto}>⚙ Automated</span>}
                        </span>
                      </span>
                      <span className={clsx(styles.chev, isOpen && styles.chevOpen)} aria-hidden="true">▾</span>
                    </button>
                    {isOpen && (
                      <div className={styles.body}>
                        {node.auto && <p className={styles.autoNote}>⚙ {node.auto}</p>}
                        <ul>{node.details.map((d) => <li key={d}>{d}</li>)}</ul>
                        {node.links && (
                          <div className={styles.links}>
                            {node.links.map((l) => <Link key={l.to} className={styles.linkBtn} to={l.to} target="_blank" rel="noopener noreferrer">✉ {l.label}</Link>)}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {node.note && <div className={styles.note}>{node.note}</div>}
                </div>
                {!last && <div className={styles.arrow} aria-hidden="true">↓</div>}
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </figure>
  );
}
