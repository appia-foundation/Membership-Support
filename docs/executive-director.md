---
sidebar_position: 2
title: ED, PM and PMO Roles and Responsibilities
sidebar_label: ED, PM and PMO Roles
description: "Who does what when an organisation joins the Appia Foundation, for the Executive Director, the PM and the PMO."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Who does what when an organisation joins. Pick a role to see what it owns.

## Roles by owner

<Tabs queryString="role" className="role-tabs">
<TabItem value="ed" label="ED roles and responsibilities" default>

**The Executive Director owns the relationship** with prospects and members, and takes policy questions to the Steering Committee. The PM and PMO run the process and keep the ED informed.

| When | The ED | Supported by | Email |
| --- | --- | --- | --- |
| An organisation shows interest | Has the first conversation and covers the four standard points | | |
| Straight after | Introduces the organisation to the PM | <span className="role role--pm">PM</span> | [P0](emails/prospect-emails.md#p0-introduction-to-the-pm) |
| Agreement unsigned after 5 weeks | Contacts the sponsor at the organisation | <span className="role role--pm">PM</span> | |
| Countersignature takes more than 5 working days | Tells the organisation it is in hand | <span className="role role--pm">PM</span> | |
| Agreement fully executed | Tells the Steering Committee | <span className="role role--pm">PM</span> | [O4](emails/onboarding-emails.md#o4-steering-committee-notification) |
| 30 days after joining | Checks in with the member | <span className="role role--pm">PM</span> | [O7](emails/onboarding-emails.md#o7-30-day-check-in) |
| 90 days after joining | Checks the member is active in a working group | <span className="role role--pm">PM</span> | |
| A policy question comes up | Takes it to the Steering Committee | <span className="role role--pm">PM</span> | [Open questions](reference/open-questions.md) |

**The four points for every prospect**

| # | Point |
| --- | --- |
| 1 | The PM is the contact for joining and will send the steps. |
| 2 | The organisation applies online. The agreement then goes to its signatory by DocuSign. |
| 3 | The [agreement](membership-agreement.md) is the same for every member and is signed as is. It cannot be changed and there are no side letters. |
| 4 | There are three levels: Steering ($50,000), General ($25,000) and Contributor ($1,000) a year. Steering and General also need Linux Foundation membership. See [Levels and fees](reference/membership-levels.md). |

**How the ED is kept informed**

| The ED wants to know | Where to look | Who to ask |
| --- | --- | --- |
| Whether an organisation has applied | Automated message on submission (requested) | <span className="role role--pm">PM</span> |
| Whether an agreement is fully executed | Automated message on closing (requested) | <span className="role role--pmo">PMO</span> |
| Where an application stands | The [HubSpot board for Appia](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia), or the weekly or fortnightly status report (both requested) | <span className="role role--pm">PM</span> |
| What the agreement or Charter means, or a request for an exception | The [Membership Agreement](membership-agreement.md) | The governance and legal contact, through the <span className="role role--pm">PM</span> |
| Membership policy | [Charter §6.7, Policies](membership-agreement.md#pc-6-7) and [Open questions](reference/open-questions.md) | Steering Committee |

**Working assumption.** If the ED has received no notification, nothing has been submitted. The one exception is an organisation that signs outside LFX AutoJoin, through its own process. In that case the PM or PMO tells the ED and passes on any later updates. Until the automated messages are in place, the PM confirms each submission and each closure to the ED by email.

</TabItem>
<TabItem value="pm" label="PM roles and responsibilities">

**The PM owns the joining process**: the single point of contact for the organisation, the tracker, validation, onboarding and access. The PM is the Linux Foundation programme manager for Appia.

| When | The PM | Supported by | Email |
| --- | --- | --- | --- |
| The ED introduces an organisation | Confirms ownership, sends the joining pack and records it in the [tracker](reference/tracker.md) | <span className="role role--pmo">PMO</span> | [P2](emails/prospect-emails.md#p2-joining-pack) |
| No application after 2 and 4 weeks | Follows up | | [P3](emails/prospect-emails.md#p3-follow-up-after-the-joining-pack) |
| An application arrives | Checks and [validates](process/application.md) it, then asks the PMO to send the agreement | <span className="role role--pmo">PMO</span> | [A1](emails/agreement-emails.md#a1-request-to-send-the-agreement) |
| The agreement is with the organisation | Checks in after 1 week, then every 2 weeks | <span className="role role--pmo">PMO</span> | [A3](emails/agreement-emails.md#a3-agreement-check-in) |
| The organisation asks for changes | Gives the standard answer: signed as is | Governance and legal contact | [A4](emails/agreement-emails.md#a4-reply-to-a-request-for-changes) |
| Countersignature is late by 3 working days | Reminds the Appia Chair | <span className="role role--pmo">PMO</span> | [A6](emails/agreement-emails.md#a6-chair-reminder) |
| Agreement fully executed | Sends the onboarding email the same day and notifies the marketing team | <span className="role role--pmo">PMO</span> | [O1](emails/onboarding-emails.md#o1-welcome-and-onboarding-request), [O5](emails/onboarding-emails.md#o5-marketing-notification) |
| Individuals register | Grants GitHub, Drive, Slack and mailing list access | | [O6](emails/onboarding-emails.md#o6-registration-received-and-access-confirmed) |
| Every week | Reviews the tracker against HubSpot with the PMO | <span className="role role--pmo">PMO</span> | |
| At every submission, closure or exception | Keeps the ED informed | <span className="role role--pmo">PMO</span> | |

</TabItem>
<TabItem value="pmo" label="PMO roles and responsibilities">

**The PMO owns the paperwork and the records**: agreements, DocuSign, HubSpot and invoicing. The PMO is Linux Foundation membership operations.

| When | The PMO | Supported by | Email |
| --- | --- | --- | --- |
| The PM asks for an agreement to be sent | Confirms Linux Foundation membership status and sends the agreement by DocuSign to the authorised signatory | <span className="role role--pm">PM</span> | [A2](emails/agreement-emails.md#a2-agreement-sent) |
| The organisation signs | Records the signature and routes the agreement to the Appia Chair | <span className="role role--chair">Appia Chair</span> | [A5](emails/agreement-emails.md#a5-request-to-countersign) |
| The organisation signs outside LFX AutoJoin | Obtains the signed document, records it and tells the ED and PM | <span className="role role--pm">PM</span> | |
| Agreement fully executed | Confirms to the ED and PM, and updates HubSpot | | [A7](emails/agreement-emails.md#a7-agreement-fully-executed) |
| After execution | Raises the invoice and tracks payment, purchase orders and supplier forms | Linux Foundation finance | [O9](emails/onboarding-emails.md#o9-payment-link-expired-or-invoice-query) |
| Ongoing | Maintains HubSpot records, notifications and the status report for the ED | <span className="role role--pm">PM</span> | |
| Every week | Reviews the tracker against HubSpot with the PM | <span className="role role--pm">PM</span> | |

</TabItem>
</Tabs>

## Steps for each organisation, start to finish

| # | Step | Owner | How the ED knows |
| --- | --- | --- | --- |
| 1 | First conversation and the four standard points | <span className="role role--ed">ED</span> | |
| 2 | Introduction to the PM | <span className="role role--ed">ED</span> | |
| 3 | PM confirms ownership and sends the joining pack | <span className="role role--pm">PM</span> | Copied on the email |
| 4 | Application submitted through LFX AutoJoin | <span className="role role--org">Organisation</span> | Automated message (requested) |
| 5 | Application validated | <span className="role role--pm">PM</span> | HubSpot board or status report |
| 6 | Agreement sent by DocuSign | <span className="role role--pmo">PMO</span> | HubSpot board or status report |
| 7 | Organisation signs | <span className="role role--org">Organisation</span> | HubSpot board or status report |
| 8 | Countersignature. Membership takes effect. | <span className="role role--chair">Appia Chair</span> | Automated message on closing (requested) |
| 9 | Steering Committee told | <span className="role role--ed">ED</span> | |
| 10 | Onboarding: contacts confirmed and access granted | <span className="role role--pm">PM</span> | Copied on the onboarding email |
| 11 | 30-day check-in | <span className="role role--ed">ED</span> | |
| 12 | 90-day participation check | <span className="role role--ed">ED</span> | |

The <span className="role role--chair">Appia Chair</span> is the Chairperson of the Steering Committee. The Vice Chair countersigns during the Chair's absence.

## Timing

:::note The organisation's legal review
The biggest factor in how long a member takes to join is its own legal review. Smaller organisations often sign within days. Larger ones take longer once their legal team is involved, and that time is outside our control. The service levels below are suggested targets for our side only.
:::

## More detail

<details>
<summary>

### What is automated

</summary>

| Event | What happens | Who is told | Status |
| --- | --- | --- | --- |
| An organisation submits its application through LFX AutoJoin | The submission is recorded in HubSpot | | In place |
| Application notification | An email goes to the Project Team mailbox | PM, PMO | In place |
| Application submitted: message to the ED | Automated HubSpot notification | ED | Requested from the PMO on 21 December 2026 |
| Chair countersignature | DocuSign sends an automatic reminder | Appia Chair | In place |
| Application closed, won or lost: message to the ED | Automated HubSpot notification. "Won" means the agreement is fully executed. | ED | Requested from the PMO on 21 December 2026 |
| Individual registration form | The submission is captured | PM | In place |
| Status of every application | HubSpot access for the ED, or a weekly or fortnightly HubSpot report with the PM copied | ED, PM | Requested from the PMO on 21 December 2026. Access depends on confirming who administers HubSpot and on a data processing agreement. |

Full list of proposals: [Automation](reference/automation.md).

</details>

<details>
<summary>

### Where it tends to stall

</summary>

| Where | Why | What happens |
| --- | --- | --- |
| Between enquiry and application | Interest was expressed but no application was submitted | The PM follows up at 2 and 4 weeks |
| The organisation's legal review | Their legal team reviews the agreement, and may ask for changes that cannot be made | The PM checks in after 1 week, then every 2 weeks. The ED contacts the sponsor at 5 weeks. |
| Signed outside LFX AutoJoin | The organisation used its own signing process, so nothing was recorded | The PMO obtains the signed document. The PM or PMO tells the ED. |
| Waiting for countersignature | The request is missed | DocuSign reminder, then a personal reminder from the PM |
| Signed but not onboarded | The onboarding request went to the wrong contact | The PM sends the onboarding email the same day and follows up at day 5 and day 10 |
| Joined but not taking part | Nobody followed up after access was granted | The ED checks in at 30 and 90 days |

</details>

<details>
<summary>

### Suggested service levels

</summary>

Suggested targets for our side, for agreement at the January 2027 process meeting. **[TO CONFIRM]** ([T9](reference/open-questions.md#t9)) They do not include the organisation's own legal review.

| Step | Target | Owner |
| --- | --- | --- |
| Acknowledge an enquiry and send the joining pack | 2 working days | PM |
| Validate an application | 2 working days from the notification | PM |
| Send the agreement | 2 working days from validation | PMO |
| Follow up an unsigned agreement | After 1 week, then every 2 weeks | PM |
| Countersignature | 3 working days from the member's signature | Appia Chair |
| Onboarding email | Same working day the agreement is fully executed | PM |
| Check-ins | 30 and 90 days after joining | ED |

</details>

<details>
<summary>

### Systems of record

</summary>

| System | What it holds | Used by |
| --- | --- | --- |
| **LFX Member Enrollment (AutoJoin)** | The online application. See [Stage 2](process/application.md). | Applicant |
| **HubSpot** | Every AutoJoin submission and its pipeline stage. [Appia board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia). | PM, PMO. ED access requested. |
| **DocuSign** | Routes the agreement to the authorised signatory, then to the Appia Chair, with automatic reminders. | PMO |
| **Tracker** | The shared pipeline record, with the [statuses](reference/tracker.md#statuses) used in this guide. | PM, PMO |
| **Registration form** | Individual requests for GitHub, Drive and Slack access. See [Onboarding](process/onboarding.md). | Individuals at a member |

</details>
