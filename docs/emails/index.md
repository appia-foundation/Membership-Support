---
sidebar_position: 1
title: Email Templates
---

import EmailDashboard from '@site/src/components/EmailDashboard';
import Prospect from './prospect-emails.md';
import Agreement from './agreement-emails.md';
import Onboarding from './onboarding-emails.md';

Choose a group, then an email. It opens here with **Copy email** and **Copy subject** buttons. Links inside an email go to the member guide, so the organisation reads the same material every time.

## Find an email

<EmailDashboard groups={[
  {id: 'prospect', stages: 'Stages 1 and 2', label: 'Prospects and applications', blurb: 'First contact, the joining pack, follow-up and application received.', Content: Prospect},
  {id: 'agreement', stages: 'Stages 3 and 4', label: 'Agreement', blurb: 'Sending the agreement, check-ins and requests for changes.', Content: Agreement},
  {id: 'onboarding', stages: 'Stages 5 and 6', label: 'Onboarding', blurb: 'Welcome, reminders, notifications and access.', Content: Onboarding},
]} />

## Before you send

<details>
<summary>

### Rules for every email

</summary>

The [six ground rules](../getting-started.md#six-ground-rules) apply, including copying the ED, PM and PMO and saying what happens next. These are the rules specific to email.

| Rule | Detail |
| --- | --- |
| **Reply, do not start new threads** | Keep the history together. |
| **Address the right person** | Agreements go to the authorised signatory, with the applicant copied. Take addresses from the application. |
| **Name the owner** | Say who the applicant should write to. |
| **Fill every [square bracket]** | Delete any guidance before sending. |
| **Link, do not attach** | Point to the [Membership Agreement Package](https://appia-foundation.github.io/membership_and_governance/docs/membership-agreement) so everyone has the same version. |
| **Never promise** | A change to the agreement, a fee waiver or a free tier. See [Open questions](../reference/open-questions.md). |
| **Offer a call and state your time zone** | Or link to a booking page. |

</details>

<details>
<summary>

### Short forms

</summary>

| Short form | Who |
| --- | --- |
| ED | Appia Foundation Executive Director |
| PM | Appia PM |
| PMO | Appia PMO |
| Chair | Appia Chair (Vice Chair during the Chair's absence) |

</details>

:::note Kept for exceptions
A5, A6, A7, O7 and O8 are not part of the standard steps. DocuSign routes the agreement to the Chair and the notification of full execution is automatic, so A5 to A7 are only for when that fails. O7 is there if the ED wants to check in with a new member.
:::

:::note Existing marketing templates
The marketing team already has onboarding emails, Q&A, social and press templates in the shared Drive. These pages are aligned with them. Where they overlap (O1 to O3, O6 to O8), use whichever is current and keep them in step.
:::
