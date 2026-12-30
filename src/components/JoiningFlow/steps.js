// The nine steps of joining. Edit the text here; the page picks it up.
// "actor" must be one of the keys in ACTORS.

export const ACTORS = {
  ed: {label: 'ED', short: 'ED', person: ''},
  pl: {label: 'PM', short: 'PM', person: ''},
  mo: {label: 'PMO', short: 'PMO', person: ''},
  chair: {label: "Appia Chair (Vice Chair during the Chair's absence)", short: 'Appia Chair', person: ''},
  org: {label: 'Applicant organisation', short: 'Organisation', person: ''},
};

const P = '/docs/emails/prospect-emails';
const A = '/docs/emails/agreement-emails';
const O = '/docs/emails/onboarding-emails';

// The nine steps shown on the home page map. Detail lives on the process overview and stage pages.
export const STEPS = [
  {title: "Initial contact", actor: 'ed'},
  {title: "Follow-up: send the joining pack", actor: 'pl'},
  {title: "Organisation submits intent to join", actor: 'org'},
  {title: "Submission is reviewed", actor: 'pl'},
  {title: "DocuSign sent to the organisation", actor: 'mo'},
  {title: "Organisation reviews and signs", actor: 'org'},
  {title: "Appia Chair countersigns", actor: 'chair'},
  {title: "Onboarding: the organisation", actor: 'pl'},
  {title: "Onboarding: the members", actor: 'org'},
];
