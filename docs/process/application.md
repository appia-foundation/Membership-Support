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
<summary>What the online application asks for</summary>

| Item | Notes |
| --- | --- |
| Organisation details | Legal entity name |
| Membership level | Steering, General or Contributor |
| Authorised signatory | The person who can bind the organisation. The agreement is sent to them. |
| Primary contact | Holds the vote |
| Billing contact | Receives the invoice |

On submission, the record is created automatically, HubSpot holds the submission, and a notification goes to the Project Team mailbox.

</details>

<details>
<summary>Validation checklist</summary>

| Check | Why |
| --- | --- |
| Legal entity is right and not a duplicate | The agreement is made out to it |
| Level matches what was discussed | The fee follows the level |
| Signatory can bind the organisation | Avoids the agreement going to the wrong person |
| Primary and billing contacts are filled in | Needed for voting and invoicing |
| Linux Foundation membership is in place (Steering and General) | Charter section 4 requires it |
| Whether Steering Committee approval is needed | **[TO CONFIRM]** See [Open questions](../reference/open-questions.md) |

If anything is missing, ask the applicant. Never forward an incomplete application.

</details>

<details>
<summary>The applicant says they applied but nothing arrived</summary>

| Step | Action |
| --- | --- |
| 1 | Check the Project Team mailbox, its spam folder and HubSpot. |
| 2 | Ask the applicant for the date, the level chosen and a screenshot of any error. |
| 3 | Ask whether they signed through their own process instead of the online application. If so, see [Agreement](agreement.md). |
| 4 | Raise any form fault with Linux Foundation IT and send the [holding reply](../emails/prospect-emails.md#p7-holding-reply-fault-with-the-online-application). |
| 5 | Tell the applicant and the Executive Director what you found. |

</details>

<details>
<summary>Known issues</summary>

| Issue | Status |
| --- | --- |
| The Join page shows a Non-Profit and University tier at $0. The agreement has three levels and the online application offers no free option. | Still on the website when checked on 18 December 2026. Page to be corrected. |
| The Join page carries a drafting note about whether Contributor members need Linux Foundation membership. | Still on the website when checked on 18 December 2026. |
| The Steering level does not appear in the online application. | **[TO CONFIRM]** how Steering members apply. |
| Two application links are in circulation. | Standardise on one. See [Links](../reference/links.md). |

</details>
