// The nine steps of joining. Edit the text here; the page picks it up.
// "actor" must be one of the keys in ACTORS.

export const ACTORS = {
  ed: {label: 'Executive Director', person: 'Craig'},
  pl: {label: 'LF project lead', person: 'Sean'},
  mo: {label: 'LF membership ops', person: 'Erin'},
  chair: {label: 'Appia Chair', person: 'Olivier'},
  org: {label: 'Applicant organisation', person: ''},
};

const P = '/docs/emails/prospect-emails';
const A = '/docs/emails/agreement-emails';
const O = '/docs/emails/onboarding-emails';

export const STEPS = [
  {
    title: 'Initial contact',
    actor: 'ed',
    summary: 'An organisation shows interest in joining.',
    todo: [
      'Introduce the LF project lead to the organisation and copy LF membership ops.',
      'Give the four standard points. Do not make promises about the agreement or fees.',
      'The LF project lead logs it in the tracker.',
    ],
    links: [
      {label: 'Introduction (P0)', to: `${P}#p0-introduction-to-the-lf-project-lead`},
      {label: 'Executive Director tasks', to: '/docs/executive-director'},
      {label: 'Stage 1 in detail', to: '/docs/process/enquiry'},
    ],
  },
  {
    title: 'Follow-up: send the joining pack',
    actor: 'pl',
    summary: 'Within 2 working days, tell them how to join.',
    todo: [
      'Send the joining pack: where to read the agreement, how to apply, and that the agreement is signed as is.',
      'Check whether they need Linux Foundation membership (Steering and General do).',
      'No application after 2 weeks? Send a friendly follow-up.',
    ],
    links: [
      {label: 'Joining pack (P2)', to: `${P}#p2-joining-pack`},
      {label: 'Follow-up (P3)', to: `${P}#p3-follow-up-after-the-joining-pack`},
    ],
  },
  {
    title: 'Organisation submits intent to join',
    actor: 'org',
    summary: 'They apply online through the LF AutoJoin.',
    todo: [
      'They complete the online application with their details, the level, and three contacts: authorised signatory, primary and billing.',
      'The Project Team mailbox gets an automatic notification.',
    ],
    links: [{label: 'Stage 2 in detail', to: '/docs/process/application'}],
  },
  {
    title: 'Submission is reviewed',
    actor: 'pl',
    summary: 'Check it, then ask for the agreement to be sent.',
    todo: [
      'Reply on the notification: "I have this."',
      'Check the organisation, level, signatory and contacts, and Linux Foundation membership.',
      'Tell the applicant what happens next, and ask LF membership ops to send the agreement.',
    ],
    links: [
      {label: 'Application received (P4)', to: `${P}#p4-application-received`},
      {label: 'Ask ops to send (A1)', to: `${A}#a1-request-to-send-the-agreement`},
    ],
  },
  {
    title: 'DocuSign sent to the organisation',
    actor: 'mo',
    summary: 'The Membership Agreement goes to their authorised signatory.',
    todo: [
      'Send the Membership Agreement and Sponsorship Agreement by DocuSign.',
      'Send it to the authorised signatory and copy the person who applied.',
      'Tell them to expect it, and update the tracker.',
    ],
    links: [
      {label: 'Agreement sent (A2)', to: `${A}#a2-agreement-sent`},
      {label: 'Stage 3 in detail', to: '/docs/process/agreement'},
    ],
  },
  {
    title: 'Organisation reviews and signs',
    actor: 'org',
    summary: 'Their legal team reads it. This can take weeks.',
    todo: [
      'The agreement is the same for every member and is signed as is. No changes.',
      'Check in after 1 week, then every 2 weeks. Some organisations never complete it.',
      'If they ask for changes, give the standard answer and do not negotiate.',
    ],
    links: [
      {label: 'Check-in (A3)', to: `${A}#a3-agreement-check-in`},
      {label: 'Reply to changes (A4)', to: `${A}#a4-reply-to-a-request-for-changes`},
    ],
  },
  {
    title: 'Appia Chair countersigns',
    actor: 'chair',
    summary: 'Once the organisation has signed, the Chair signs for the Project.',
    todo: [
      'An automatic DocuSign reminder goes to the Chair. Aim for 3 working days.',
      'Not signed? The LF project lead sends a nudge.',
      'When it is signed, the agreement is in force. Tell the organisation.',
    ],
    links: [
      {label: 'Chair reminder (A6)', to: `${A}#a6-chair-reminder`},
      {label: 'Fully executed (A7)', to: `${A}#a7-agreement-fully-executed`},
    ],
  },
  {
    title: 'Onboarding: the organisation',
    actor: 'pl',
    summary: 'The same day the agreement is in force.',
    todo: [
      'Send the onboarding email to their project point of contact: confirm the project lead, contacts, logo and publicity permission.',
      'Executive Director tells the Steering Committee. LF project lead tells marketing.',
      'Nothing is announced until permission is confirmed.',
    ],
    links: [
      {label: 'Onboarding email (O1)', to: `${O}#o1-welcome-and-onboarding-request`},
      {label: 'Steering Committee (O4)', to: `${O}#o4-steering-committee-notification`},
      {label: 'Marketing (O5)', to: `${O}#o5-marketing-notification`},
    ],
  },
  {
    title: 'Onboarding: the members',
    actor: 'org',
    summary: 'Each person taking part registers and gets access.',
    todo: [
      'Each person completes the registration form.',
      'The LF project lead grants access to GitHub, Google Drive, Slack and the mailing lists, then confirms.',
      'Check in after 30 days.',
    ],
    links: [
      {label: 'Access confirmed (O6)', to: `${O}#o6-registration-received-and-access-confirmed`},
      {label: '30-day check-in (O7)', to: `${O}#o7-30-day-check-in`},
    ],
  },
];
