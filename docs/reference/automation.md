---
sidebar_position: 4.5
title: Automation
---

What is automatic today, and what could be. Step numbers match the [process overview](../process/overview.md).

Everything under "Could be automated" is a proposal. None of it is built, and the HubSpot and DocuSign items need PMO or Linux Foundation IT to confirm they are possible in the current configuration. **[TO CONFIRM]**

## Automatic today

| Step | What happens |
| --- | --- |
| 3. Organisation applies | The AutoJoin submission is recorded in HubSpot |
| 4. Notification | An email goes to the Project Team mailbox |
| 8. Chair countersigns | DocuSign sends the Chair a reminder |
| 12. Individuals register | The registration submission is captured |

## Could be automated

| Step | Today | Proposal | Built by | Type |
| --- | --- | --- | --- | --- |
| 1. Enquiry handed over | Manual | Create the tracker row when the [introduction](../emails/prospect-emails.md#p0-introduction-to-the-pm) is sent | Scheduled mailbox check | Logging |
| 2. Joining pack | Manual | Draft the [joining pack](../emails/prospect-emails.md#p2-joining-pack) on a new enquiry. Draft follow-ups at 2 and 4 weeks if no application appears. | Scheduled mailbox check, or a HubSpot sequence | Draft |
| 4. Notification | One email to a shared mailbox | Add a second alert to the three people | PMO | Alert |
| 5. Validation | Manual | Daily list of new or unclaimed submissions, with the [validation checklist](../process/application.md) pre-filled | Scheduled mailbox check | Assist |
| 6. Agreement sent | Emailed request | A HubSpot stage change triggers the DocuSign envelope from a template | PMO | Full |
| 7. Organisation signs | Manual check-ins | DocuSign reminders to the signatory. Check-in emails drafted at 1 and 3 weeks. | PMO, scheduled mailbox check | Reminder, draft |
| 8. Chair countersigns | DocuSign reminder | Alert the PM if unsigned after 3 working days | PMO | Alert |
| 9. Fully executed | Manual confirmation | DocuSign completion updates the HubSpot stage and notifies the three people | PMO | Full |
| 10. Onboarding email | Manual | Draft or send the [welcome email](../emails/onboarding-emails.md#o1-welcome-and-onboarding-request) on step 9 | PMO, or as a draft | Draft or full |
| 11. Notifications | Manual | Draft the [Steering Committee](../emails/onboarding-emails.md#o4-steering-committee-notification) and [marketing](../emails/onboarding-emails.md#o5-marketing-notification) notifications on step 9 | Scheduled mailbox check | Draft |
| 12. Registrations | Captured, not pushed | Notify the PM of each new registration ([T6](open-questions.md#t6)) | PMO | Alert |
| 13. Access | Manual | A GitHub workflow that invites the registered username. Drive and Slack invitations from the same trigger. | PM, Linux Foundation IT | Full |
| 14. Check-ins | Manual | Calendar reminders at 30 and 90 days, with the [check-in email](../emails/onboarding-emails.md#o7-30-day-check-in) drafted | Scheduled task | Reminder, draft |

"Draft" means the email is prepared for a person to review and send. Nothing is sent automatically to a prospect or member without that review.

## What HubSpot can do

The notifications, status report and HubSpot access for the Executive Director were requested from the PMO on 21 December 2026 ([T11](open-questions.md#t11)). Access is pending confirmation of who administers HubSpot, and a data processing agreement.

These use standard HubSpot features. Whether they are available depends on the Linux Foundation's HubSpot subscription and permissions, so each is a request to PMO. **[TO CONFIRM]**

| Request | HubSpot feature | Covers step |
| --- | --- | --- |
| Notify the three people when a new Appia application is created | Pipeline stage automation: "Send internal email notification" when a record enters a stage | 3, 4 |
| Notify the three people when an application is closed, as won or as lost | The same automation on the closed won and closed lost stages | 9 |
| Notify the PM when a record has sat in one stage too long | Workflow with a delay, then an internal notification or task | 7, 8 |
| Create a follow-up task when the agreement is sent | Pipeline stage automation: "Create task" | 7 |
| Status report of every Appia record by stage, to the Executive Director with the PM copied | A saved report or dashboard, shared by recurring email. HubSpot offers daily, weekly or monthly, so a fortnightly report would need a workaround. | All |
| Give the Executive Director HubSpot access and the [Appia board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia) link | A user account, view-only if available. Preferred: it also makes the notifications and report possible. | All |
| Notify the PM of each new individual registration | Internal notification on form submission ([T6](open-questions.md#t6)) | 12 |

HubSpot sends internal notifications and recurring report emails only to users of the HubSpot account. See [HubSpot: automate pipelines](https://knowledge.hubspot.com/object-settings/automate-deal-pipelines) and [HubSpot: share reports and dashboards](https://knowledge.hubspot.com/dashboard/email-or-export-reports-and-dashboards).

## Keeping the Executive Director informed

The aim is that the Executive Director learns of every change without asking.

| The Executive Director is told... | How | Depends on |
| --- | --- | --- |
| An organisation has submitted its intent to join | HubSpot notification on the new record, or adding the Executive Director to the Project Team mailbox that already receives the AutoJoin notification | A HubSpot user account, or mailbox membership |
| An application has closed, won or lost | HubSpot notification on the closed won and closed lost stages | A HubSpot user account |
| Where every organisation stands | HubSpot status report by recurring email, weekly, with the PM copied. Or the Executive Director checks the Appia board directly. | A HubSpot user account |
| An agreement has gone out, or has been signed by the organisation | HubSpot notification on those stages, if the stages exist | The same, and a stage for each event |
| The Chair has not countersigned after 5 working days | Stalled-record notification | The same |
| A 30 or 90 day check-in is due | Calendar reminder with the email drafted | Scheduled task |

<details>
<summary>

### If the Executive Director cannot have a HubSpot account

</summary>

| Fallback | How it works | Limit |
| --- | --- | --- |
| Share the report to a Slack channel | HubSpot can share reports to Slack on a schedule | Needs the HubSpot Slack integration |
| Forward the recurring email | The PM receives the report and a mail rule forwards it | Depends on one person's mailbox |
| Weekly summary from the tracker | Prepared from the tracker and the notification emails as a draft for the PM to send | Not read from HubSpot directly |
| Check the [HubSpot board](https://app.hubspot.com/contacts/8112310/objects/0-3/views/all/board?query=appia) on demand | No automation | Still needs a login |

</details>

## Keep manual

| Step | Why |
| --- | --- |
| The first conversation with a prospect | Relationship, owned by the Executive Director |
| Validating an application | Judgement on entity, level and signatory |
| Requests for changes or another signing route | Escalation to the governance and legal contact. See [Agreement](../process/agreement.md). |
| The countersignature | The Chairperson signs for the Project ([Membership Agreement §2](../membership-agreement.md#ma-2)) |
| Anything needing a Steering Committee decision | See [Open questions](open-questions.md) |
| Publishing an announcement | Only after publicity permission is recorded |

## Suggested order

| Order | Item | Why first |
| --- | --- | --- |
| 1 | Daily pipeline check (steps 1, 2, 5, 7, 11) | Needs nobody else. Works from the notification emails and existing threads. Drafts only. |
| 2 | HubSpot notifications and weekly status report to the three people, including the Executive Director | Uses standard HubSpot features and keeps the Executive Director informed without anyone compiling an update |
| 3 | DocuSign completion to HubSpot stage to notification (steps 8 to 10) | Closes the gap where an agreement is signed and nobody is told |
| 4 | GitHub access from the registration form (step 13) | Self-contained and the most repetitive manual task |

<details>
<summary>

### Dependencies

</summary>

| Dependency | Affects |
| --- | --- |
| HubSpot as the single record ([T2](open-questions.md#t2)) | Steps 6, 9 and 10, which are driven by HubSpot stages |
| One working registration form ([T5](open-questions.md#t5)) | Steps 12 and 13 |
| A standard request to send the agreement ([T3](open-questions.md#t3)) | Step 6 |
| Agreed service levels ([T9](open-questions.md#t9)) | All reminder timings |

</details>
