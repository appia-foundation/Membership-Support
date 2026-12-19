---
sidebar_position: 7
title: "Stage 5: Onboarding"
---

import QuickGuide from '@site/src/components/QuickGuide';
import Checklist from '@site/src/components/Checklist';

<QuickGuide
  who="LF project lead, with the Executive Director"
  when="Start the same day the agreement is fully executed"
  goal="The member has named contacts, is announced as agreed, and has access to everything."
  steps={[{"text": "Send the onboarding email to the project point of contact: confirm the project lead, contacts, logo and publicity permission.", "email": {"label": "Onboarding email", "to": "/docs/emails/onboarding-emails#o1-welcome-and-onboarding-request"}}, {"text": "Executive Director notifies the Steering Committee.", "email": {"label": "Steering notification", "to": "/docs/emails/onboarding-emails#o4-steering-committee-notification"}}, {"text": "Notify marketing. Nothing is published until permission is confirmed.", "email": {"label": "Marketing notification", "to": "/docs/emails/onboarding-emails#o5-marketing-notification"}}, {"text": "Each person completes the registration form (work email, GitHub username, LFID)."}, {"text": "Grant GitHub, Google Drive, Slack and mailing list access, then confirm.", "email": {"label": "Access confirmed", "to": "/docs/emails/onboarding-emails#o6-registration-received-and-access-confirmed"}}, {"text": "Update the tracker to \"Onboarded\"."}]}
  next={{"label": "After joining", "to": "/docs/process/after-joining"}}
  trouble={["Member goes quiet: reminders at day 5 and day 10, then a personal contact from the Executive Director.", "Do not say access depends on, or is independent of, payment. That is still an open question."]}
/>

<details>
<summary>Before you start</summary>

| Rule | Status |
| --- | --- |
| No access until the agreement is fully executed. | Standing practice. The onboarding emails have said this since May 2026. |
| Whether a member can take part before its fee is paid. | **[TO CONFIRM]** ([G1](../reference/open-questions.md#g1)) Open question. Do not tell a member either way. |
| The Project may use a member's name and logo to identify it as a member, subject to the member's branding guidelines ([Charter §13.1](../membership-agreement.md#pc-13-1)). | We still ask for permission before any announcement. |

</details>

<details>
<summary>What we ask the organisation for</summary>

| Item | Used for |
| --- | --- |
| Project lead | Day-to-day contact |
| Primary contact | Holds the vote |
| Alternate contact | Stands in for the primary contact |
| PR or marketing contact | Announcements |
| Logo (SVG preferred) and link | Website member listing. Check the [application](application.md) first: the applicant may already have uploaded one and opted in. |
| Publicity permission | Nothing is published without it |

</details>

<details>
<summary>What each person provides, and what they get</summary>

| The person gives | They get |
| --- | --- |
| Work email address (not personal) | Mailing lists and meeting invitations |
| GitHub username | The GitHub organisation and private repositories |
| Linux Foundation ID (LFID) | Linux Foundation meeting tools |
| Slack choice | The Appia Slack workspace |
| Working groups or meeting series | Those meeting series |
| Whether they want an orientation call | A call with the LF project lead |

HubSpot holds the registration submissions. The registration form has failed for some people. If it does, see [Links](../reference/links.md).

</details>

<details>
<summary>Onboarding checklist</summary>

<Checklist
  id="onboarding"
  title="Onboarding one member"
  items={[
    {text: 'Agreement fully executed'},
    {text: 'Onboarding email sent', email: {label: 'O1', to: '/docs/emails/onboarding-emails#o1-welcome-and-onboarding-request'}},
    {text: 'Project lead confirmed'},
    {text: 'Primary, alternate and PR contacts recorded'},
    {text: 'Logo received'},
    {text: 'Publicity permission recorded'},
    {text: 'Steering Committee notified', email: {label: 'O4', to: '/docs/emails/onboarding-emails#o4-steering-committee-notification'}},
    {text: 'Marketing notified', email: {label: 'O5', to: '/docs/emails/onboarding-emails#o5-marketing-notification'}},
    {text: 'Registration received for each person'},
    {text: 'GitHub, Drive, Slack and mailing list access granted', email: {label: 'O6', to: '/docs/emails/onboarding-emails#o6-registration-received-and-access-confirmed'}},
    {text: 'Invoice raised and payment tracked by LF membership ops'},
    {text: '30-day check-in scheduled'},
  ]}
/>

</details>

<details>
<summary>If the member goes quiet</summary>

| Day | Action | Who |
| --- | --- | --- |
| 5 | [Reminder 1](../emails/onboarding-emails.md#o2-reminder-1-day-5) | LF project lead |
| 10 | [Reminder 2](../emails/onboarding-emails.md#o3-reminder-2-day-10) | LF project lead |
| After that | Personal contact. Check the emails are going to the right person. | Executive Director |

</details>

**References:** [Charter §13.1, Participant Name or Marks](../membership-agreement.md#pc-13-1) · [Charter §22.10, Member](../membership-agreement.md#pc-22-10) · [Registration form faults](../reference/links.md) · [Onboarding emails](../emails/onboarding-emails.md)
