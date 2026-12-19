---
sidebar_position: 4.5
title: Automation
---

What is automatic today, and what could be. Step numbers match the [process overview](../process/overview.md).

Everything under "Could be automated" is a proposal. None of it is built, and the HubSpot and DocuSign items need LF membership ops or Linux Foundation IT to confirm they are possible in the current configuration. **[TO CONFIRM]**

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
| 1. Enquiry handed over | Manual | Create the tracker row when the [introduction](../emails/prospect-emails.md#p0-introduction-to-the-lf-project-lead) is sent | Scheduled mailbox check | Logging |
| 2. Joining pack | Manual | Draft the [joining pack](../emails/prospect-emails.md#p2-joining-pack) on a new enquiry. Draft follow-ups at 2 and 4 weeks if no application appears. | Scheduled mailbox check, or a HubSpot sequence | Draft |
| 4. Notification | One email to a shared mailbox | Add a second alert to the three people | LF membership ops | Alert |
| 5. Validation | Manual | Daily list of new or unclaimed submissions, with the [validation checklist](../process/application.md) pre-filled | Scheduled mailbox check | Assist |
| 6. Agreement sent | Emailed request | A HubSpot stage change triggers the DocuSign envelope from a template | LF membership ops | Full |
| 7. Organisation signs | Manual check-ins | DocuSign reminders to the signatory. Check-in emails drafted at 1 and 3 weeks. | LF membership ops, scheduled mailbox check | Reminder, draft |
| 8. Chair countersigns | DocuSign reminder | Alert the LF project lead if unsigned after 3 working days | LF membership ops | Alert |
| 9. Fully executed | Manual confirmation | DocuSign completion updates the HubSpot stage and notifies the three people | LF membership ops | Full |
| 10. Onboarding email | Manual | Draft or send the [welcome email](../emails/onboarding-emails.md#o1-welcome-and-onboarding-request) on step 9 | LF membership ops, or as a draft | Draft or full |
| 11. Notifications | Manual | Draft the [Steering Committee](../emails/onboarding-emails.md#o4-steering-committee-notification) and [marketing](../emails/onboarding-emails.md#o5-marketing-notification) notifications on step 9 | Scheduled mailbox check | Draft |
| 12. Registrations | Captured, not pushed | Notify the LF project lead of each new registration ([T6](open-questions.md#t6)) | LF membership ops | Alert |
| 13. Access | Manual | A GitHub workflow that invites the registered username. Drive and Slack invitations from the same trigger. | LF project lead, Linux Foundation IT | Full |
| 14. Check-ins | Manual | Calendar reminders at 30 and 90 days, with the [check-in email](../emails/onboarding-emails.md#o7-30-day-check-in) drafted | Scheduled task | Reminder, draft |

"Draft" means the email is prepared for a person to review and send. Nothing is sent automatically to a prospect or member without that review.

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
| 2 | DocuSign completion to HubSpot stage to notification (steps 8 to 10) | Closes the gap where an agreement is signed and nobody is told |
| 3 | GitHub access from the registration form (step 13) | Self-contained and the most repetitive manual task |

<details>
<summary>Dependencies</summary>

| Dependency | Affects |
| --- | --- |
| HubSpot as the single record ([T2](open-questions.md#t2)) | Steps 6, 9 and 10, which are driven by HubSpot stages |
| One working registration form ([T5](open-questions.md#t5)) | Steps 12 and 13 |
| A standard request to send the agreement ([T3](open-questions.md#t3)) | Step 6 |
| Agreed service levels ([T9](open-questions.md#t9)) | All reminder timings |

</details>
