import React from 'react';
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

const PHASES = [
  {
    name: '1. Enquiry',
    nodes: [
      {who: 'ed', text: 'Enquiry received and handed over'},
      {who: 'pl', text: 'Joining pack sent, logged in tracker'},
    ],
  },
  {
    name: '2. Application',
    nodes: [
      {who: 'org', text: 'Applicant completes the online application (AutoJoin)'},
      {who: 'auto', text: 'Automatic notification to the Project Team'},
      {who: 'pl', text: 'Submission reviewed and validated'},
    ],
  },
  {
    name: '3. Agreement',
    nodes: [
      {who: 'mo', text: 'Membership operations sends the agreement by DocuSign'},
      {who: 'org', text: 'Organisation reviews and signs', note: 'May involve their legal team and take weeks. Check in periodically. Some never complete.'},
      {who: 'chair', text: 'Appia Chair countersigns', note: 'Automated reminder.'},
      {who: 'done', text: 'Agreement fully executed'},
    ],
  },
  {
    name: '4. Onboarding',
    nodes: [
      {who: 'pl', text: "Onboarding email to the organisation's project point of contact"},
      {who: 'pl', text: 'Steering Committee and marketing notified'},
      {who: 'org', text: 'Individuals complete the registration form'},
      {who: 'pl', text: 'Access to GitHub, Google Drive, Slack and mailing lists'},
      {who: 'pl', text: '30-day check-in'},
    ],
  },
];

export default function WireDiagram() {
  let n = 0;
  return (
    <figure className={styles.wire} aria-label="End-to-end joining flow">
      <ul className={styles.legend}>
        {Object.entries(WHO).map(([k, label]) => (
          <li key={k} data-who={k}><span className={styles.swatch} />{label}</li>
        ))}
      </ul>
      {PHASES.map((p, pi) => (
        <div key={p.name} className={styles.phase}>
          <div className={styles.phaseName}>{p.name}</div>
          {p.nodes.map((node, i) => {
            n += 1;
            const last = pi === PHASES.length - 1 && i === p.nodes.length - 1;
            return (
              <React.Fragment key={node.text}>
                <div className={styles.row}>
                  <div data-who={node.who} className={clsx(styles.box, node.who === 'auto' && styles.auto, node.who === 'done' && styles.done)}>
                    <span className={styles.num}>{n}</span>
                    <span className={styles.text}>{node.text}</span>
                    <span className={styles.who}>{WHO[node.who]}</span>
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
