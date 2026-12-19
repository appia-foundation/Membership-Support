---
sidebar_position: 4
title: "Stage 2: Application and Validation"
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="LF project lead"
  when="Check the Project Team mailbox every working day"
  goal="Turn a submitted application into a validated request that membership ops can act on."
  steps={[{"text": "The AutoJoin submission triggers an automatic notification to the Project Team mailbox."}, {"text": "Claim it: reply \"I have this\" and copy the Executive Director and LF membership ops."}, {"text": "Validate: legal entity, level, authorised signatory, contacts, and LF membership where needed."}, {"text": "Tell the applicant what happens next.", "email": {"label": "Application received", "to": "/docs/emails/prospect-emails#p4-application-received"}}, {"text": "Ask membership ops to send the agreement by DocuSign.", "email": {"label": "Routing request", "to": "/docs/emails/agreement-emails#a1-request-to-send-the-agreement"}}, {"text": "Update the tracker to \"Applied and validated\"."}]}
  next={{"label": "Agreement for signature", "to": "/docs/process/agreement"}}
  trouble={["Applicant says they submitted but nothing arrived: check the mailbox and spam, then ask for the date and a screenshot.", "Never forward an incomplete application."]}
/>

<details>
<summary>Full detail and edge cases</summary>

## Goal

Turn a submitted online application into a validated, correctly recorded request that membership operations can act on.

## How applying works

The applicant starts from the Join page on the website and completes the online application (AutoJoin). It asks for:

- the organisation's details
- the membership level
- the authorised signatory, the primary (voting) contact and the billing contact

When it is submitted:

1. The system creates or updates an opportunity record for the organisation and level.
2. An **automatic notification** goes to the Project Team mailbox saying who has applied, at what level and fee, and who the named contacts are.
3. The notification asks that, if the application is valid, the agreement is routed for signature.

:::caution Watch the mailbox
The notification is easy to miss. Applicants have told us they submitted when the team had no record of it. The LF project lead checks the Project Team mailbox each working day and replies to the thread to claim each notification.
:::

## Steps

1. **Claim it.** The LF project lead replies on the thread: "I have this", and copies the Executive Director and LF membership operations.
2. **Validate the submission.** Check:
   - the organisation name and legal entity are right and it is not a duplicate
   - the level matches what was agreed with the applicant
   - the authorised signatory is a person who can bind the organisation
   - the primary and billing contacts are filled in
   - Linux Foundation membership is in place for Steering and General levels
3. **Resolve any gaps.** If something is missing, contact the applicant. Do not forward an incomplete application.
4. **Check whether further approval is needed.** The notification says that if project approval is required for membership, an approval ticket is raised once approved. Whether Appia requires Steering Committee approval of each new member is an open question. **[TO CONFIRM. See the [FAQ](../reference/faq.md).]**
5. **Update the tracker** to "Applied and validated".
6. **Tell the applicant** what happens next, using the [application received email](../emails/agreement-emails.md).
7. **Ask membership operations to send the agreement** using the [routing request email](../emails/agreement-emails.md). Name the organisation, the level, the signatory and any special points.

## If the applicant says they submitted but nothing arrived

1. Check the Project Team mailbox, the spam folder and the membership records.
2. If nothing is there, ask the applicant for the date, the level chosen and a screenshot of any error.
3. Ask them to try again, and raise any form fault with Linux Foundation IT.
4. Tell the applicant what you have found.

## Known issues

| Issue | Status |
| --- | --- |
| The Steering Committee level does not appear as an option in the online application. | **[TO CONFIRM]** how Steering members apply. |
| A Non-Profit tier at no cost has appeared on the Join page, but the form does not offer it and the Steering Committee has not approved a free tier. | Page to be corrected. See [FAQ](../reference/faq.md). |
| Two join links are in circulation. | Standardise on one. See [Links and tools](../reference/links.md). |

</details>
