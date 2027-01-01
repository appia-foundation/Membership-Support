// The joining process, in one place. The home page explorer, the process
// overview board, the panel at the top of each stage page and the role tables
// are all drawn from this file. Edit a step here and every view updates.

// The ED and PM's working list of potential members, up to the LFX AutoJoin submission. Access required.
const TRACKER = 'https://docs.google.com/spreadsheets/d/1su4_gZujJtQwuBy0TptwwWxnwgUQaKKuAweau1p1H84/edit?gid=0#gid=0';
const P = '/docs/emails';
const A = '/docs/emails';
const O = '/docs/emails';

// The member-facing guide. Stages link to it instead of repeating it.
export const GOV = 'https://appia-foundation.github.io/membership_and_governance/docs';

export const ROLES = {
  ed: {label: 'ED', long: 'Executive Director'},
  pm: {label: 'PM', long: 'Appia PM'},
  pmo: {label: 'PMO', long: 'Appia PMO'},
  chair: {label: 'Appia Chair', long: "Appia Chair (Vice Chair during the Chair's absence)"},
  org: {label: 'Organisation', long: 'Applicant organisation'},
  marketing: {label: 'Marketing', long: 'Marketing team'},
};

// Stage field `share`: pages on the membership and governance site to send the organisation at this stage.
// Stage field `summary`: one line per role on what it does in the stage (process overview).
// Stage field `memberGuide`: the matching steps in the member guide.
// Stage field `lead`: the roles that own the stage, main owner first.
// Step fields:
//   owner  who does the step (a key of ROLES)
//   also   other roles that share it, e.g. ['pmo']
//   cc     a role copied for awareness, e.g. 'ed', or several: ['ed', 'marketing']
//   auto   'yes' = happens automatically today, 'requested' = automation requested, not yet confirmed in place
//   email  {label, to} an email template     link  {label, to} another page
export const STAGES = [
  {
    id: 'enquiry',
    summary: {ed: 'Has the first conversation, introduces the PM and adds the organisation to the tracker.', pm: 'Sends the joining pack and follows up at 2 and 4 weeks.', pmo: 'Checks the level and who will sign.'},
    memberGuide: {label: 'Step 1', to: `${GOV}/onboarding/membership-levels`},
    share: [{label: 'What is Appia?', to: `${GOV}/discover/what-is-appia`}, {label: 'Why join?', to: `${GOV}/discover/why-join`}, {label: 'Membership levels and fees', to: `${GOV}/onboarding/membership-levels`}, {label: 'Start here: the member journey', to: `${GOV}/getting-started`}],
    title: 'Enquiry',
    lead: ['ed', 'pm', 'pmo'],
    when: 'Reply within 2 working days',
    goal: 'Give every interested organisation a fast, consistent answer and a named owner.',
    doneWhen: 'The joining pack is sent and the organisation is in the Org enquiries tracker.',
    steps: [
      {owner: 'ed', text: 'Has the first conversation and covers the four standard points.'},
      {owner: 'ed', text: 'Introduces the organisation to the PM, copying the PMO.', email: {label: 'P0 Introduction', to: `${P}#p0-introduction-to-the-pm`}},
      {owner: 'pm', also: ['pmo'], cc: 'ed', text: 'Replies with the joining pack: how to apply, and that the agreement is signed as is.', email: {label: 'P2 Joining pack', to: `${P}#p2-joining-pack`}},
      {owner: 'pmo', text: 'Asks which level the organisation wants and who will sign. Checks the Appia membership level: Steering or General.'},
      {owner: 'ed', also: ['pm'], text: 'Adds the organisation to the Org enquiries tracker after first contact. Once the PM is involved, whoever receives an email updates it.', link: {label: 'Org enquiries tracker', to: TRACKER}},
      {owner: 'pm', cc: 'ed', text: 'Follows up after 2 weeks, and again after 4 weeks, if no application arrives through the LFX tool.', email: {label: 'P3 Follow-up', to: `${P}#p3-follow-up-after-the-joining-pack`}},
    ],
    trouble: [
      'Never promise changes to the agreement, a different fee or a free tier.',
      'Do not say an organisation is "in" before the agreement is fully executed.',
    ],
  },
  {
    id: 'application',
    summary: {ed: 'Is informed. Marks the tracker completed, with the PM.', pm: 'Claims and validates the application, tells the applicant what is next, asks the PMO for the agreement.', pmo: 'Receives the request to issue the agreement.', org: 'Applies through LFX AutoJoin.'},
    memberGuide: {label: 'Steps 2 and 3', to: `${GOV}/onboarding/joining`},
    share: [{label: 'How joining and signing work', to: `${GOV}/onboarding/joining`}, {label: 'What to have ready', to: `${GOV}/onboarding/joining#have-ready`}, {label: 'Understanding the agreement', to: `${GOV}/membership-agreement`}],
    title: 'Application',
    lead: ['pm', 'pmo'],
    when: 'Check the Project Team mailbox every working day',
    goal: 'Turn a submitted application into a validated request the PMO can act on.',
    doneWhen: 'The application is validated and the PMO has been asked to issue the agreement.',
    steps: [
      {owner: 'org', text: 'Applies online through LFX AutoJoin.'},
      {owner: 'pm', auto: 'yes', text: 'HubSpot records the submission and an email goes to the Project Team mailbox.'},
      {owner: 'ed', also: ['pm'], auto: 'requested', text: 'Receive an automated message that the application has been submitted.'},
      {owner: 'pm', cc: 'ed', text: 'Claims it and reviews the submission.'},
      {owner: 'ed', also: ['pm'], text: 'Marks the organisation as completed in the Org enquiries tracker. From here, progress is in HubSpot.', link: {label: 'Org enquiries tracker', to: TRACKER}},
      {owner: 'pm', text: 'Validates the legal entity, the authorised contacts and Linux Foundation membership.'},
      {owner: 'pm', cc: 'ed', text: 'Informs the applicant what happens next.', email: {label: 'P4 Application received', to: `${P}#p4-application-received`}},
      {owner: 'pm', cc: 'ed', text: 'Asks the PMO to issue the agreement by DocuSign.', email: {label: 'A1 Request to send', to: `${A}#a1-request-to-send-the-agreement`}},
    ],
    trouble: [
      'If the organisation decides not to join, mark it expired in the Org enquiries tracker.',
      'An applicant says it applied but nothing arrived: check HubSpot and the mailbox, then ask for the date and a screenshot.',
      'Never forward an incomplete application.',
    ],
  },
  {
    id: 'agreement',
    summary: {ed: 'Is copied.', pm: 'Checks in, answers requests for changes, contacts the sponsor at 3 weeks.', pmo: 'Sends the agreement by DocuSign and tells the applicant.', org: 'Reviews and signs.'},
    memberGuide: {label: 'Steps 4 and 5', to: `${GOV}/membership-agreement/what-you-sign`},
    share: [{label: 'Walk through the agreement', to: `${GOV}/membership-agreement/what-you-sign`}, {label: 'Signed as is', to: `${GOV}/membership-agreement#signed-as-is`}, {label: 'Intellectual property', to: `${GOV}/membership-agreement/intellectual-property`}, {label: 'FAQ', to: `${GOV}/reference/faq`}],
    title: 'Agreement',
    lead: ['pmo'],
    when: 'Check in after 1 week, then every 2 weeks',
    goal: 'Get the right agreement to the right person and keep it moving without pressure.',
    doneWhen: 'The organisation has signed.',
    steps: [
      {owner: 'pmo', cc: 'ed', text: "Sends the agreement by DocuSign to the organisation's authorised signatory."},
      {owner: 'pmo', cc: 'ed', text: 'Tells the applicant the agreement has been sent.', email: {label: 'A2 Agreement sent', to: `${A}#a2-agreement-sent`}},
      {owner: 'pm', cc: 'ed', text: "Checks in on schedule while the organisation's legal team reviews.", email: {label: 'A3 Check-in', to: `${A}#a3-agreement-check-in`}},
      {owner: 'pm', cc: 'ed', text: 'If asked for changes, gives the standard answer: the agreement is signed as is.', email: {label: 'A4 Request for changes', to: `${A}#a4-reply-to-a-request-for-changes`}},
      {owner: 'pm', cc: 'ed', text: "Contacts the organisation's sponsor if the agreement is unsigned after 3 weeks."},
      {owner: 'org', text: 'Signs the agreement.'},
      {owner: 'pm', text: 'Records that the organisation has signed.'},
    ],
    trouble: [
      "The organisation's legal review is the biggest factor in timing. Smaller organisations often sign within days. Larger ones take weeks, and some never sign.",
      'A request to sign another way, or on their own paper: refer it to the governance and legal contact. Do not agree it yourself.',
      "Do not say the Project owns a member's contribution, and do not offer a deed, side letter or assignment. See Copyright: who owns what.",
    ],
  },
  {
    id: 'countersignature',
    summary: {ed: 'Is informed when the agreement is fully executed.', pm: 'Sends a reminder if it is not fully executed after 2 weeks.', chair: 'Countersigns in DocuSign.'},
    memberGuide: {label: 'Steps 6 and 7', to: `${GOV}/membership-agreement#how-signing-works`},
    share: [{label: 'How signing works', to: `${GOV}/membership-agreement#how-signing-works`}],
    title: 'Countersignature',
    lead: ['chair'],
    when: 'Handled by DocuSign as soon as the organisation signs',
    goal: 'The agreement is countersigned and the membership takes effect.',
    doneWhen: 'The agreement is fully executed. The organisation is now a member.',
    steps: [
      {owner: 'chair', auto: 'yes', text: 'Once the organisation has signed, DocuSign forwards the agreement to the Appia Chair for signature.'},
      {owner: 'chair', text: "Countersigns. The Vice Chair countersigns during the Chair's absence. Any Linux Foundation membership agreement that is needed is signed in the same DocuSign process."},
      {owner: 'pm', cc: 'ed', text: 'If no notification of full execution arrives within 2 weeks, sends a gentle reminder asking whether there are questions or what is holding it up.', email: {label: 'A3 Check-in', to: `${A}#a3-agreement-check-in`}},
      {owner: 'ed', also: ['pm'], auto: 'requested', text: 'Receive an automatic notification that the Appia membership agreement is fully executed.'},
    ],
    trouble: [
      'Until the agreement is fully executed, the organisation is not a member and cannot be given access.',
    ],
  },
  {
    id: 'onboarding',
    summary: {ed: 'Is copied, including on all marketing activity for the new member.', pm: 'Sends the onboarding email, informs the Steering Committee and marketing, grants access.', org: 'Confirms contacts. Each person registers.', marketing: 'Comes in here. Takes over once the marketing lead is named.'},
    memberGuide: {label: 'Steps 8 and 9', to: `${GOV}/onboarding/after-joining`},
    share: [{label: 'After you join', to: `${GOV}/onboarding/after-joining`}, {label: 'Technical orientation', to: `${GOV}/onboarding/technical-orientation`}, {label: 'Working Groups and committees', to: `${GOV}/governance/working-groups`}],
    title: 'Onboarding',
    lead: ['ed', 'pm', 'marketing'],
    when: 'Start when the fully executed notification arrives',
    goal: "The member has named contacts, is announced as agreed, and its people have access.",
    doneWhen: 'Contacts are confirmed and access is granted.',
    steps: [
      {owner: 'pm', cc: ['ed', 'marketing'], text: "Sends the onboarding email to the signatory. It asks them to confirm the representative and the marketing lead, and sets out how the organisation's team registers.", email: {label: 'O1 Onboarding email', to: `${O}#o1-welcome-and-onboarding-request`}},
      {owner: 'pm', cc: 'ed', text: 'Informs the Steering Committee of the new member.', email: {label: 'O4 Steering notification', to: `${O}#o4-steering-committee-notification`}},
      {owner: 'pm', also: ['marketing'], cc: 'ed', text: "Notifies the marketing team. This is where marketing comes in: once the member names its marketing lead, the marketing team takes ownership and copies the ED on all marketing activity for the new member.", email: {label: 'O5 Marketing notification', to: `${O}#o5-marketing-notification`}},
      {owner: 'org', text: 'Each person completes the onboarding registration form, as set out in the onboarding email.'},
      {owner: 'pm', auto: 'yes', text: 'Each completed registration automatically informs the PM to start onboarding that person.'},
      {owner: 'pm', text: 'Grants access to the GitHub repositories, Google Drive, Slack, the email distribution lists and the meeting schedules.', email: {label: 'O6 Access confirmed', to: `${O}#o6-registration-received-and-access-confirmed`}},
    ],
    trouble: [
      'The marketing team joins the process at this stage, and copies the ED on everything it does for the new member.',
      'The member goes quiet: the PM sends reminders at day 5 and day 10.',
      'Invoicing runs automatically behind the scenes. Do not tell a member whether access depends on payment: that is an open question.',
    ],
  },
  {
    id: 'after-joining',
    summary: {ed: 'Owns marketing engagement, with the marketing team.', pm: 'Owns working group participation and points people to the governance guide.', marketing: 'Owns marketing engagement, with the ED.'},
    memberGuide: {label: 'After you join', to: `${GOV}/onboarding/after-joining`},
    share: [{label: 'Governance overview', to: `${GOV}/governance/overview`}, {label: 'Decision making', to: `${GOV}/governance/decision-making`}, {label: 'Technical orientation', to: `${GOV}/onboarding/technical-orientation`}],
    title: 'After joining',
    lead: ['ed', 'pm', 'marketing'],
    when: 'Once the member has access',
    goal: 'The member takes part, and knows what is expected of it.',
    doneWhen: 'Someone from the member is active in a working group.',
    steps: [
      {owner: 'pm', text: "Owns the member's people joining the technical working groups, and points them to the governance guide on what to do after joining.", link: {label: 'After you join', to: `${GOV}/onboarding/after-joining`}},
      {owner: 'ed', also: ['marketing'], text: "Own the member's marketing engagement."},
    ],
    trouble: [],
  },
];

export const stageById = (id) => STAGES.find((s) => s.id === id);
export const stageIndex = (id) => STAGES.findIndex((s) => s.id === id);
export const stagePath = (id) => `/docs/process/${id}`;
