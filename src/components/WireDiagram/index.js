import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

// Edit the flow here. "who" must be one of the keys in WHO.
const WHO = {
  ed: 'ED',
  pl: 'PM',
  mo: 'PMO',
  chair: 'Appia Chair',
  org: 'Organisation',
  auto: 'Automated',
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
       details: ['Introduce the PM to the organisation and copy PMO.', 'Make no promises about the agreement or fees.'],
       links: [{label: 'Introduction', to: `${P}#p0-introduction-to-the-pm`}, {label: 'Internal handoff', to: `${P}#p1-handoff-to-the-lf-team`}]},
      {who: 'pl', text: 'Joining pack sent, logged in tracker',
       details: ['Reply within 2 working days with the joining pack. It says the agreement is non-negotiable, signed as is by every member, and is on the website.', 'Ask which level they want and who will sign. Check LF membership for Steering and General.', 'Log it in the tracker the same day.'],
       links: [{label: 'Joining pack', to: `${P}#p2-joining-pack`}, {label: 'Offer a call', to: `${P}#p5-offer-a-short-call`}]},
    ],
  },
  {
    name: '2. Application',
    nodes: [
      {who: 'org', text: 'Applicant completes the online application (AutoJoin)', auto: 'Every submission is recorded automatically in HubSpot.',
       details: ['The applicant gives the organisation details, the level, the authorised signatory, the primary (voting) contact and the billing contact.', 'The submission is recorded automatically and HubSpot holds all registration submissions.']},
      {who: 'auto', text: 'Automatic notification to the Project Team', auto: 'Sent automatically on submission.',
       details: ['An email goes to the Project Team mailbox saying who applied, at what level and fee, and who the contacts are.', 'It is easy to miss. The PM checks the mailbox every working day.']},
      {who: 'auto', text: 'Automated message to the ED: application submitted', auto: 'HubSpot notification. Requested from the PMO on 21 December 2026.',
       details: ['The ED is told automatically when an organisation submits its application.', 'Requested from the PMO. Until it is in place, the PM confirms each submission to the ED.']},
      {who: 'pl', text: 'Submission reviewed and validated',
       details: ['Claim it: reply "I have this" and copy the Executive Director and PMO.', 'Check the legal entity, level, authorised signatory, contacts and LF membership where needed.', 'Tell the applicant what happens next, then ask membership ops to send the agreement.', 'Update the tracker to "Applied and validated".'],
       links: [{label: 'Application received', to: `${P}#p4-application-received`}, {label: 'Routing request', to: `${A}#a1-request-to-send-the-agreement`}]},
    ],
  },
  {
    name: '3. Agreement',
    nodes: [
      {who: 'mo', text: 'PMO sends the agreement by DocuSign',
       details: ['Sent to the authorised signatory, copying the applicant, the Executive Director and the PM.', 'Tell the applicant it is coming and update the tracker to "Agreement sent".'],
       links: [{label: 'Agreement sent', to: `${A}#a2-agreement-sent`}]},
      {who: 'org', text: 'Organisation reviews and signs', note: 'May involve their legal team and take weeks. Some never complete.',
       details: ['Check in after 1 week, then every 2 weeks, while their legal team reviews.', 'If they ask for changes, give the standard answer: the agreement is signed as is.', 'On signature, update the tracker to "Member signed".'],
       links: [{label: 'Check-in', to: `${A}#a3-agreement-check-in`}, {label: 'Request for changes', to: `${A}#a4-reply-to-a-request-for-changes`}]},
      {who: 'chair', text: 'Appia Chair countersigns', auto: 'DocuSign sends the Chair an automatic reminder.', note2: 'Vice Chair during the Chair\'s absence',
       details: ['DocuSign routes the agreement to the Chair, with an automatic reminder.', 'If it is not signed after 3 working days, the PM sends a personal nudge.', 'A Linux Foundation signatory countersigns the Sponsorship Agreement.'],
       links: [{label: 'Request to countersign', to: `${A}#a5-request-to-countersign`}, {label: 'Chair reminder', to: `${A}#a6-chair-reminder`}]},
      {who: 'done', text: 'Agreement fully executed',
       details: ['The PMO confirms to the Executive Director and PM.', 'Update the tracker to "Fully executed". Onboarding starts the same day.'],
       links: [{label: 'Fully executed', to: `${A}#a7-agreement-fully-executed`}]},
      {who: 'auto', text: 'Automated message to the ED: application closed', auto: 'HubSpot notification on closed won or lost. Requested from the PMO on 21 December 2026.',
       details: ['The ED is told automatically when an application is closed, whether won (fully executed) or lost.', 'Requested from the PMO. Until it is in place, the PM confirms each closure to the ED.']},
    ],
  },
  {
    name: '4. Onboarding',
    nodes: [
      {who: 'pl', text: "Onboarding email to the organisation's project point of contact",
       details: ['Sent the same working day.', 'Asks them to confirm the project lead, the primary, alternate and PR contacts, send the logo and give publicity permission.'],
       links: [{label: 'Onboarding email', to: `${O}#o1-welcome-and-onboarding-request`}]},
      {who: 'pl', text: 'Steering Committee and marketing notified',
       details: ['The Executive Director tells the Steering Committee.', 'The PM notifies marketing. Nothing is published until permission is confirmed.'],
       links: [{label: 'Steering notification', to: `${O}#o4-steering-committee-notification`}, {label: 'Marketing notification', to: `${O}#o5-marketing-notification`}]},
      {who: 'org', text: 'Individuals complete the registration form', auto: 'HubSpot holds all registration submissions.',
       details: ['Each person gives a work email, GitHub username and LFID, and chooses Slack and working groups.', 'HubSpot holds all registration submissions, so check there for new registrations.']},
      {who: 'pl', text: 'Access to GitHub, Google Drive, Slack and mailing lists',
       details: ['Add the person to the GitHub organisation and repositories, the shared Drive folders, Slack and the chosen meeting series and mailing lists.', 'Confirm by email.'],
       links: [{label: 'Access confirmed', to: `${O}#o6-registration-received-and-access-confirmed`}]},
      {who: 'pl', text: '30-day check-in',
       details: ['The Executive Director, with the PM, checks access, working groups and how to get help.'],
       links: [{label: '30-day check-in', to: `${O}#o7-30-day-check-in`}]},
    ],
  },
];

// The stage page that holds the full steps for a node. Detail is kept there, not here.
function stagePage(node) {
  if (/countersign|fully executed|application closed/i.test(node.text)) return 'countersignature';
  if (/30-day/i.test(node.text)) return 'after-joining';
  return {'1. Enquiry': 'enquiry', '2. Application': 'application', '3. Agreement': 'agreement', '4. Onboarding': 'onboarding'}[node.phase];
}

export default function WireDiagram() {
  const [sel, setSel] = useState(null);
  let n = 0;
  const numbered = PHASES.map((p) => ({...p, nodes: p.nodes.map((node) => ({...node, n: (n += 1)}))}));
  const flat = numbered.flatMap((p) => p.nodes.map((node) => ({...node, phase: p.name})));
  const current = sel ? flat.find((x) => x.n === sel) : null;
  return (
    <figure className={styles.wire} aria-label="End-to-end joining flow">
      <ul className={styles.legend}>
        {Object.entries(WHO).filter(([k]) => k !== 'done').map(([k, label]) => (
          <li key={k} data-who={k}><span className={styles.swatch} />{label}</li>
        ))}
      </ul>
      <div className={styles.cols}>
        {numbered.map((p, pi) => (
          <div key={p.name} className={styles.phase} data-phase={pi + 1}>
            <div className={styles.phaseName}>{p.name}</div>
            {p.nodes.map((node) => (
              <button
                key={node.text}
                type="button"
                data-who={node.who}
                aria-pressed={sel === node.n}
                className={clsx(styles.box, node.who === 'auto' && styles.auto, node.who === 'done' && styles.done, sel === node.n && styles.boxSel)}
                onClick={() => setSel(sel === node.n ? null : node.n)}>
                <span className={styles.num}>{node.n}</span>
                <span className={styles.text}>{node.text}</span>
                {node.auto && node.who !== 'auto' && <span className={styles.gear} title={node.auto}>⚙</span>}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.panel} aria-live="polite">
        {current ? (
          <div data-who={current.who}>
            <div className={styles.panelHead}>
              <span className={styles.num}>{current.n}</span>
              <strong>{current.text}</strong>
              <span className={styles.badge}>{WHO[current.who]}</span>
            </div>
            {current.note2 && <p className={styles.autoNote}>{current.note2}</p>}
            {current.auto && <p className={styles.autoNote}>⚙ {current.auto}</p>}
            {current.note && <p className={styles.autoNote}>{current.note}</p>}
            <p className={styles.summary}>{current.details[0]}</p>
            <div className={styles.links}>
              <Link className={styles.stageBtn} to={`/docs/process/${stagePage(current)}`}>Open the stage page →</Link>
            </div>
            {current.links && (
              <div className={styles.links}>
                {current.links.map((l) => <Link key={l.to} className={styles.linkBtn} to={l.to} target="_blank" rel="noopener noreferrer">✉ {l.label}</Link>)}
              </div>
            )}
          </div>
        ) : (
          <p className={styles.hint}>Select a step to see what to do and which email to send.</p>
        )}
      </div>
    </figure>
  );
}
