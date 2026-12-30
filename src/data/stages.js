// The joining process, in one place. The home page explorer, the process
// overview board, the panel at the top of each stage page and the role tables
// are all drawn from this file. Edit a step here and every view updates.

const P = '/docs/emails/prospect-emails';
const A = '/docs/emails/agreement-emails';
const O = '/docs/emails/onboarding-emails';

export const ROLES = {
  ed: {label: 'ED', long: 'Executive Director'},
  pm: {label: 'PM', long: 'Linux Foundation programme manager for Appia'},
  pmo: {label: 'PMO', long: 'Linux Foundation membership operations'},
  chair: {label: 'Appia Chair', long: "Appia Chair (Vice Chair during the Chair's absence)"},
  org: {label: 'Organisation', long: 'Applicant organisation'},
};

// owner: who does the step. auto: 'yes' = happens automatically today,
// 'requested' = automation requested from the PMO, not yet in place.
export const STAGES = [
  {
    id: 'enquiry',
    title: 'Enquiry',
    lead: 'pm',
    when: 'Reply within 2 working days',
    goal: 'Give every interested organisation a fast, consistent answer and a named owner.',
    doneWhen: 'The joining pack is sent and the enquiry is in the tracker.',
    steps: [
      {owner: 'ed', text: 'Has the first conversation and covers the four standard points.'},
      {owner: 'ed', text: 'Introduces the organisation to the PM, copying the PMO.', email: {label: 'P0 Introduction', to: `${P}#p0-introduction-to-the-pm`}},
      {owner: 'pm', text: 'Replies with the joining pack: how to apply, and that the agreement is signed as is.', email: {label: 'P2 Joining pack', to: `${P}#p2-joining-pack`}},
      {owner: 'pm', text: 'Asks which level they want and who will sign. Checks Linux Foundation membership for Steering and General.'},
      {owner: 'pm', text: 'Records the enquiry in the tracker the same day.'},
      {owner: 'pm', text: 'Follows up after 2 weeks, and again after 4, if no application arrives.', email: {label: 'P3 Follow-up', to: `${P}#p3-follow-up-after-the-joining-pack`}},
    ],
    trouble: [
      'Never promise changes to the agreement, a different fee or a free tier.',
      'Do not say an organisation is "in" before the agreement is fully executed.',
    ],
  },
  {
    id: 'application',
    title: 'Application',
    lead: 'pm',
    when: 'Check the Project Team mailbox every working day',
    goal: 'Turn a submitted application into a validated request the PMO can act on.',
    doneWhen: 'The application is validated and passed to the PMO.',
    steps: [
      {owner: 'org', text: 'Applies online through LFX AutoJoin.'},
      {owner: 'pm', auto: 'yes', text: 'HubSpot records the submission and an email goes to the Project Team mailbox.'},
      {owner: 'ed', auto: 'requested', text: 'Receives an automated message that an application has been submitted.'},
      {owner: 'pm', text: 'Claims it: replies "I have this", copying the ED and PMO.'},
      {owner: 'pm', text: 'Validates the legal entity, level, authorised signatory, contacts and Linux Foundation membership.'},
      {owner: 'pm', text: 'Tells the applicant what happens next.', email: {label: 'P4 Application received', to: `${P}#p4-application-received`}},
      {owner: 'pm', text: 'Asks the PMO to send the agreement and sets the tracker to "Validated".', email: {label: 'A1 Request to send', to: `${A}#a1-request-to-send-the-agreement`}},
    ],
    trouble: [
      'An applicant says it applied but nothing arrived: check HubSpot and the mailbox, then ask for the date and a screenshot.',
      'Never forward an incomplete application.',
    ],
  },
  {
    id: 'agreement',
    title: 'Agreement',
    lead: 'pmo',
    when: 'Check in after 1 week, then every 2 weeks',
    goal: 'Get the right agreement to the right person and keep it moving without pressure.',
    doneWhen: 'The PMO holds the document signed by the organisation.',
    steps: [
      {owner: 'pmo', text: 'Sends the agreement by DocuSign to the authorised signatory, copying the applicant, ED and PM.'},
      {owner: 'pm', text: 'Tells the applicant it is coming and sets the tracker to "Agreement sent".', email: {label: 'A2 Agreement sent', to: `${A}#a2-agreement-sent`}},
      {owner: 'pm', text: "Checks in on schedule while the organisation's legal team reviews.", email: {label: 'A3 Check-in', to: `${A}#a3-agreement-check-in`}},
      {owner: 'pm', text: 'If asked for changes, gives the standard answer: the agreement is signed as is.', email: {label: 'A4 Request for changes', to: `${A}#a4-reply-to-a-request-for-changes`}},
      {owner: 'pm', text: 'If asked who owns contributions: the member keeps its copyright and grants the Project a licence.'},
      {owner: 'ed', text: "Contacts the organisation's sponsor if the agreement is unsigned after 5 weeks."},
      {owner: 'org', text: 'Signs the agreement.'},
      {owner: 'pmo', text: 'Records the signature and sets the tracker to "Member signed".'},
    ],
    trouble: [
      "The organisation's legal review is the biggest factor in timing. Smaller organisations often sign within days. Larger ones take weeks, and some never sign.",
      'A request to sign another way, or on their own paper: refer it to the governance and legal contact. Do not agree it yourself.',
      "Do not say the Project owns a member's contribution, and do not offer a deed, side letter or assignment.",
    ],
  },
  {
    id: 'countersignature',
    title: 'Countersignature',
    lead: 'chair',
    when: "Within 3 working days of the organisation's signature",
    goal: 'Countersign promptly so the membership takes effect.',
    doneWhen: 'The agreement is fully executed. The organisation is now a member.',
    steps: [
      {owner: 'pmo', text: 'Routes the signed agreement to the Appia Chair.', email: {label: 'A5 Request to countersign', to: `${A}#a5-request-to-countersign`}},
      {owner: 'chair', auto: 'yes', text: 'Receives an automatic DocuSign reminder.'},
      {owner: 'chair', text: "Countersigns. The Vice Chair countersigns during the Chair's absence."},
      {owner: 'pm', text: 'Sends a personal reminder if it is not signed after 3 working days.', email: {label: 'A6 Chair reminder', to: `${A}#a6-chair-reminder`}},
      {owner: 'ed', text: 'Tells the organisation it is in hand if it takes more than 5 working days.'},
      {owner: 'pmo', text: 'Confirms full execution to the ED and PM, and updates the tracker and HubSpot.', email: {label: 'A7 Fully executed', to: `${A}#a7-agreement-fully-executed`}},
      {owner: 'ed', auto: 'requested', text: 'Receives an automated message that the application is closed, won or lost.'},
    ],
    trouble: [
      'Until the Chair has countersigned, the organisation is not a member and cannot be given access.',
    ],
  },
  {
    id: 'onboarding',
    title: 'Onboarding',
    lead: 'pm',
    when: 'Start the same day the agreement is fully executed',
    goal: 'The member has named contacts, is announced as agreed, and its people have access.',
    doneWhen: 'Contacts are recorded and access is granted.',
    steps: [
      {owner: 'pm', text: 'Sends the onboarding email: member project lead, contacts, logo and publicity permission.', email: {label: 'O1 Onboarding email', to: `${O}#o1-welcome-and-onboarding-request`}},
      {owner: 'ed', text: 'Tells the Steering Committee.', email: {label: 'O4 Steering notification', to: `${O}#o4-steering-committee-notification`}},
      {owner: 'pm', text: 'Notifies the marketing team. Nothing is published until permission is recorded.', email: {label: 'O5 Marketing notification', to: `${O}#o5-marketing-notification`}},
      {owner: 'pmo', text: 'Raises the invoice and tracks payment, purchase orders and supplier forms.'},
      {owner: 'org', text: 'Each person completes the registration form (work email, GitHub username, LFID).'},
      {owner: 'pm', auto: 'yes', text: 'Each registration is captured automatically.'},
      {owner: 'pm', text: 'Grants GitHub, Drive, Slack and mailing list access, confirms, and sets the tracker to "Active".', email: {label: 'O6 Access confirmed', to: `${O}#o6-registration-received-and-access-confirmed`}},
    ],
    trouble: [
      'The member goes quiet: reminders at day 5 and day 10, then a personal contact from the ED.',
      'Do not say whether access depends on payment. That is an open question.',
    ],
  },
  {
    id: 'after-joining',
    title: 'After joining',
    lead: 'ed',
    when: '30 and 90 days after joining',
    goal: 'Make sure new members take part, not just sign.',
    doneWhen: 'Someone from the member is active in a working group.',
    steps: [
      {owner: 'ed', text: 'Checks in at 30 days: access, working groups, how to get help.', email: {label: 'O7 30-day check-in', to: `${O}#o7-30-day-check-in`}},
      {owner: 'ed', text: 'At 90 days, checks someone from the member is in a working group. If not, finds out why.'},
      {owner: 'pm', text: 'Keeps contacts current and confirms changes in writing.', email: {label: 'O8 Contact change', to: `${O}#o8-contact-change-confirmation`}},
      {owner: 'pm', text: 'Asks how joining went and feeds it back into this guide.'},
    ],
    trouble: [],
  },
];

export const stageById = (id) => STAGES.find((s) => s.id === id);
export const stageIndex = (id) => STAGES.findIndex((s) => s.id === id);
export const stagePath = (id) => `/docs/process/${id}`;
