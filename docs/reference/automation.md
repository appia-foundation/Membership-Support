---
sidebar_position: 6
title: Automation for Review
sidebar_label: Automation for Review
---

For review: what is automatic today, what has been requested from the PMO, and what the PM is looking into next. This is the only page that holds this list.

## Status today

| Event | What happens | Who is informed | Status |
| --- | --- | --- | --- |
| An organisation applies through LFX AutoJoin | The submission is recorded in HubSpot. See the [Appia board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia). | ED, PM | In place |
| Application notification | An email goes to the Project Team mailbox | ED, PM, PMO | In place |
| Application submitted: message to the PM and ED | HubSpot notification on the new record | ED, PM | Requested |
| Appia Chair countersignature | DocuSign sends an automatic reminder | Appia Chair | In place |
| Application closed, won or lost: message to the ED and PM | HubSpot notification on the closed stages. "Won" means the agreement is fully executed. | ED, PM | Requested |
| Status of every application | HubSpot access for the ED, or a recurring status report with the PM copied | ED, PM | Requested |
| A person at a member organisation completes the registration form | The submission is captured. Only organisations join: an individual cannot register in their own right. How the submission reaches the PM is **[TO CONFIRM]** ([T6](open-questions.md#t6)). | PM | For review |

:::note Requested from the PMO
A request has been submitted to the PMO to update HubSpot so the ED has access and receives these messages ([T11](open-questions.md#t11)). It was made on 21 December 2026 and is ongoing: it depends on who administers HubSpot, and on a data processing agreement. Until the messages are in place, the PM confirms each submission and closure to the ED by email.
:::

Everything else is done by a person.

## Requests to the PMO in HubSpot

Ongoing. These use standard HubSpot features. Whether they are available depends on the Linux Foundation's subscription and permissions. **[TO CONFIRM]**

| Request | HubSpot feature | Who is informed |
| --- | --- | --- |
| HubSpot access for the ED, with the Appia board link | A user account, view-only if available. Preferred: the notifications and report depend on it. | ED |
| Notify the ED, PM and PMO when an application is submitted | Pipeline stage automation: "Send internal email notification" when a record enters a stage | ED, PM, PMO |
| Notify them when an application is closed, won or lost | The same automation on the closed stages | ED, PM, PMO |
| Status report: a round-up of membership activity, sent automatically to the ED with the PM copied, every two weeks or monthly | A saved report or dashboard of every Appia record by stage, shared by recurring email. HubSpot offers daily, weekly or monthly, so fortnightly would need a workaround. | ED, PM |
| Notify the PM when a record has sat in one stage too long | Workflow with a delay, then a notification or task | PM |
| Create a follow-up task when the agreement is sent | Pipeline stage automation: "Create task" | PM |
| Notify the PM each time a person at a member organisation registers | Notification on form submission | PM |

HubSpot sends internal notifications and recurring report emails only to users of the HubSpot account. See [HubSpot: automate pipelines](https://knowledge.hubspot.com/object-settings/automate-deal-pipelines) and [HubSpot: share reports and dashboards](https://knowledge.hubspot.com/dashboard/email-or-export-reports-and-dashboards).

<details>
<summary>

### If the ED cannot have a HubSpot account

</summary>

| Fallback | How it works | Limit |
| --- | --- | --- |
| Add the ED to the Project Team mailbox | The ED receives the AutoJoin notification directly | Covers submissions only, not closures |
| Share the report to a Slack channel | HubSpot can share reports to Slack on a schedule | Needs the HubSpot Slack integration |
| Forward the recurring email | The PM receives the report and a mail rule forwards it | Depends on one person's mailbox |
| Weekly summary | Prepared from the notification emails as a draft for the PM to send | Not read from HubSpot directly |

</details>

## What could be automated

For the <span className="role role--pm">PM</span> to investigate. Proposals only: none is built. "Draft" means an email prepared for a person to review and send. Nothing is sent to a prospect or member without that review.

| Stage | Today | Proposal | Owner |
| --- | --- | --- | --- |
| [1. Enquiry](../process/enquiry.md) | The [tracker](tracker.md) is updated by hand | A short Google Form the ED fills in when an enquiry arrives, which adds the row to the tracker. Draft the [joining pack](../emails/index.md#p2-joining-pack), and follow-ups at 2 and 4 weeks. | PM |
| [2. Application](../process/application.md) | Manual validation | A daily list of new or unclaimed submissions, with the validation checklist pre-filled | PM |
| [3. Agreement](../process/agreement.md) | Emailed request, manual check-ins | A HubSpot stage change triggers the DocuSign envelope. DocuSign reminders to the signatory. Check-in emails drafted at 1 and 3 weeks. | PM, with the PMO |
| [4. Countersignature](../process/countersignature.md) | DocuSign routing and reminder | Alert the PM if not fully executed after 2 weeks. DocuSign completion updates the HubSpot stage. | PM, with the PMO |
| [5. Onboarding](../process/onboarding.md) | Manual | Draft the [welcome email](../emails/index.md#o1-welcome-and-onboarding-request) and the Steering Committee and marketing notifications on full execution. A GitHub workflow invites each registered username. | PM |
| [6. After joining](../process/after-joining.md) | Manual | A prompt to the PM when a new person registers for a working group | PM |

## Keep manual

| Step | Why |
| --- | --- |
| The first conversation with a prospect | Relationship, owned by the ED |
| Validating an application | Judgement on entity, level and signatory |
| Requests for changes or another signing route | Escalation to the governance and legal contact. See [Agreement](../process/agreement.md). |
| The countersignature | The Chairperson signs for the Project ([Membership Agreement §2](https://appia-foundation.github.io/membership_and_governance/docs/membership-agreement/membership-agreement-form#ma-2)) |
| Anything needing a Steering Committee decision | See [Open questions](open-questions.md) |
| Publishing an announcement | Only after publicity permission is recorded |
