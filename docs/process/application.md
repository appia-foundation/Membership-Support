---
sidebar_position: 4
title: "Stage 2: Application and Validation"
---

import QuickGuide from '@site/src/components/QuickGuide';

## At a glance

<QuickGuide
  who="PM"
  when="Check the Project Team mailbox every working day"
  goal="Turn a submitted application into a validated request that the PMO can act on."
  steps={[{"text": "The AutoJoin submission triggers an automatic notification to the Project Team mailbox."}, {"text": "Claim it: reply \"I have this\" and copy the Executive Director and PMO."}, {"text": "Validate: legal entity, level, authorised signatory, contacts, and LF membership where needed."}, {"text": "Tell the applicant what happens next.", "email": {"label": "Application received", "to": "/docs/emails/prospect-emails#p4-application-received"}}, {"text": "Ask membership ops to send the agreement by DocuSign.", "email": {"label": "Routing request", "to": "/docs/emails/agreement-emails#a1-request-to-send-the-agreement"}}, {"text": "Update the tracker to \"Applied and validated\"."}]}
  next={{"label": "Agreement for signature", "to": "/docs/process/agreement"}}
  trouble={["Applicant says they submitted but nothing arrived: check the mailbox and spam, then ask for the date and a screenshot.", "Never forward an incomplete application."]}
/>

## In detail

<details>
<summary>

### What the applicant does in LFX Member Enrollment

</summary>

From the Linux Foundation's [Member Enrollment documentation](https://docs.linuxfoundation.org/lfx/member-enrollment). It describes the tool in general. **[TO CONFIRM against the Appia configuration.]**

| Step | The applicant | Worth knowing |
| --- | --- | --- |
| Before starting | Signs in with a Linux Foundation account (LFID) | The form takes 10 to 15 minutes and does not save progress |
| 1. Organisation | Confirms the organisation name, website, employee count and type. Can upload an SVG logo and opt in to the member page and announcement. | Check the submission before asking again for a logo in onboarding |
| 2. Membership tier | Chooses a level. Tiers and pricing are calculated from employee count and existing Linux Foundation membership. Each tier has a "Preview Agreement" PDF. | The level offered depends on what was entered in step 1 |
| 3. Billing | Chooses invoice delivery, says whether a purchase order is required, gives a billing address | A purchase order requirement is flagged here |
| 4. Contacts | Names an Authorized Signatory, a Primary Contact and a Billing Contact, each with a corporate email address | Where Linux Foundation membership is also required, a separate set of the three contacts is needed for it |
| 5. Review and submit | Submits for Linux Foundation review and approval | The applicant gets a confirmation email |

After submission: on approval the Authorized Signatory receives the agreement by DocuSign. Once both parties have signed, the membership record is created and the Billing Contact is invoiced. If a purchase order is required, the Linux Foundation coordinates it before invoicing. A change of signatory must be requested before countersignature. Every submission is recorded in HubSpot ([Appia board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia), login required), and a notification goes to the Project Team mailbox.

</details>

<details>
<summary>

### Validation checklist

</summary>

| Check | Why |
| --- | --- |
| Legal entity is right and not a duplicate | The agreement is made out to it |
| Level matches what was discussed | The fee follows the level |
| Authorized Signatory can bind the organisation | The agreement is routed to this person by DocuSign |
| Primary Contact and Billing Contact are filled in | The Primary Contact receives official notices and votes. The Billing Contact receives the invoice. |
| Linux Foundation membership is in place (Steering and General) | [Charter §4](../membership-agreement.md#pc-4) requires it |
| Whether Steering Committee approval is needed | **[TO CONFIRM]** ([G2](../reference/open-questions.md#g2)) See [Open questions](../reference/open-questions.md) |

If anything is missing, ask the applicant. Never forward an incomplete application.

</details>

<details>
<summary>

### The applicant says they applied but nothing arrived

</summary>

| Step | Action |
| --- | --- |
| 1 | Check the [HubSpot board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia), then the Project Team mailbox and its spam folder. |
| 2 | Ask the applicant for the date, the level chosen and a screenshot of any error. |
| 3 | Ask whether they signed through their own process instead of the online application. If so, see [Agreement](agreement.md). |
| 4 | Raise any form fault with Linux Foundation IT and send the [holding reply](../emails/prospect-emails.md#p7-holding-reply-fault-with-the-online-application). |
| 5 | Tell the applicant and the Executive Director what you found. |

</details>

<details>
<summary>

### Known issues

</summary>

| Issue | Status |
| --- | --- |
| The Join page shows a Non-Profit and University tier at $0. The agreement has three levels and the online application offers no free option. | Still on the website when checked on 18 December 2026. Page to be corrected. |
| The Join page carries a drafting note about whether Contributor members need Linux Foundation membership. | Still on the website when checked on 18 December 2026. |
| The Steering level does not appear in the online application. | **[TO CONFIRM]** ([T10](../reference/open-questions.md#t10)) how Steering members apply. |
| Two application links have been sent to applicants. | They are the same application: the AutoJoin link redirects to the LFX enrolment address. Use the AutoJoin link. See [Links](../reference/links.md). |

</details>

## References

[LFX Member Enrollment documentation](https://docs.linuxfoundation.org/lfx/member-enrollment) · [Charter §3, Project Initiation](../membership-agreement.md#pc-3) · [Charter §4, Project Sponsorship](../membership-agreement.md#pc-4) · [Tracker statuses](../reference/tracker.md#statuses) · [Links and tools](../reference/links.md)
