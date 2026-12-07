# Pharos macro library

24 macros. Placeholders look like `{{customer_first_name}}`.

## M01 · Refund: duplicate or incorrect charge

**Category:** refund  ·  **Tags:** refund, billing_error  ·  **Sets priority:** high  ·  **Sets status:** pending

> Internal note: Confirm the incorrect charge in Billing admin before issuing. Refund the incorrect amount in full. Needs agent approval.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. Sorry about that! The extra charge was an error on our end, and I've refunded it in full.

Depending on your bank, it should show up within 5 to 7 business days. Your plan isn't affected, and there's nothing else you need to do. If you don't see it by then, just reply here and I'll follow up.

Best,
{{agent_name}}
Pharos Support
```

## M02 · Refund: annual plan within 30 days (pro-rated)

**Category:** refund  ·  **Tags:** refund, annual_plan  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Eligible only if the annual charge was within the last 30 days. Calculate the pro-rated amount by day. Cancel the plan at the same time unless the customer asks otherwise.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and please don't apologize. I'm sorry things have changed, and I hope all is well with you.

Since you're within 30 days of your annual payment, you're eligible for a refund for the rest of the year. I'll take care of everything:
1. I'll cancel the annual plan and refund the unused days.
2. The refund will reach your card in 5 to 7 business days.
3. Your workspace stays fully active until {{end_date}}, so you can wrap up any open projects.

If you'd like a copy of your projects, you can export them anytime under Settings > Data > Export.

Wishing you all the best,
{{agent_name}}
Pharos Support
```

## M03 · Refund: monthly plan (policy, no partial months)

**Category:** refund  ·  **Tags:** refund, policy_decline  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Monthly plans aren't refunded for partial months. If there's a real service failure on our side, escalate to a lead for a goodwill credit instead.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. I wish I had better news: on monthly plans, we aren't able to refund part of a month. The good news is that nothing shuts off early. You'll keep full access through the end of the period you've already paid for.

If you'd like to make sure you aren't charged again, I'm happy to cancel for you, or you can do it anytime under Settings > Billing > Cancel plan.

And if something on our end didn't work the way it should have, please tell me. I'd like to take another look.

Best,
{{agent_name}}
Pharos Support
```

## M04 · Cancellation: how to cancel (owner vs. other roles)

**Category:** cancellation  ·  **Tags:** cancellation  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: If the requester isn't the owner, don't cancel on their behalf. Point them to the owner.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. You're not missing anything: the Cancel plan option only appears for the workspace owner, so admin and member logins won't see it.

The owner can cancel in a minute or two:
1. Log in and go to Settings > Billing > Cancel plan.
2. Pick a reason and confirm.
3. The plan stays active until the end of the current billing period, then the workspace moves to the Free plan. Nothing is deleted.

If it's easier, the owner can reply to this email from their own address and I'll take care of it.

We're sorry to see you go, and thank you for using Pharos.

Best,
{{agent_name}}
Pharos Support
```

## M05 · Cancellation: churn risk (export help + save offer)

**Category:** cancellation  ·  **Tags:** cancellation, churn_risk  ·  **Sets priority:** high  ·  **Sets status:** pending

> Internal note: Churn risk. Acknowledge the specific pain points, help them leave cleanly, and offer one real fix. Don't be pushy. Flag to the CS lead.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and for being honest with us. I'm sorry we haven't been what you needed. I've passed your feedback straight to our product team.

Getting your data out is easy:
1. Go to Settings > Data > Export.
2. Choose the whole workspace and pick JSON to keep comments and history, or CSV for spreadsheets.
3. Larger exports arrive by email as a download link within 15 minutes, with attachments in a separate ZIP.

When you're ready, cancel under Settings > Billing > Cancel plan. You'll keep access until the end of your billing period.

Before you go, I'd be glad to look at {{pain_point}} with you. It's often a quick fix. And if you'd rather not pay for now, your workspace can drop to the Free plan and keep all your projects.

Either way, I'm here if you need anything.

Best,
{{agent_name}}
Pharos Support
```

## M06 · Integrations: connection stopped working

**Category:** integrations  ·  **Tags:** integrations  ·  **Sets priority:** normal  ·  **Sets status:** open

> Internal note: Pull the integration log for the workspace. Check token expiry and whether the connecting user left. If it keeps recurring, escalate to engineering with the log excerpt.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and I'm sorry about the trouble. I'm checking the {{integration}} log for your workspace now and will follow up with what I find.

In the meantime, these cause most integration problems and only take a minute to check:
1. A red "Reconnect" banner under Settings > Integrations. Access can expire after a password change or when the person who connected it leaves the workspace. Click Reconnect and sign in again.
2. For Slack, make sure the Pharos app is still in the channel. If not, type /invite @Pharos there.
3. For GitHub, check that the repository is still selected under Settings > Integrations > GitHub > Repositories.

Talk soon,
{{agent_name}}
Pharos Support
```

## M07 · Notifications: emails not arriving

**Category:** notifications  ·  **Tags:** notifications, email  ·  **Sets priority:** normal  ·  **Sets status:** open

> Internal note: Check the email delivery log for bounces or blocks from the customer's domain. Widespread failures may mean their mail filter is blocking us.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and I'm sorry this has caused missed work. I'm checking our email delivery log for your workspace now.

A few settings that usually explain it:
1. Email is turned on for each notification type under Profile > Notifications.
2. Daily digest is off. When it's on, individual emails pause.
3. Do not disturb (the moon icon by your profile picture) is off.
4. Your company's email filter isn't blocking notifications@pharos.example. Your IT team can allow our domain.

If you can send a screenshot of one teammate's notification settings, that'll help me get to the bottom of it faster.

Best,
{{agent_name}}
Pharos Support
```

## M08 · Workspace setup: due dates off by a day (time zone)

**Category:** workspace_setup  ·  **Tags:** workspace_setup, time_zone  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Due dates display in each viewer's time zone. All-day dates near midnight shift for people in other zones.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. When due dates are off by a day for someone else, it's almost always time zones, and it's an easy fix.

Due dates show in each person's own time zone, so:
1. Ask everyone, including guests, to check their time zone under Profile > Preferences.
2. For tasks shared across time zones, set a specific due time (like 5:00 PM your time) instead of an all-day date. That keeps the date from slipping to the day before for people ahead or behind you.

Happy to help if anything still looks off.

Best,
{{agent_name}}
Pharos Support
```

## M09 · Workspace setup: how-to answer

**Category:** workspace_setup  ·  **Tags:** workspace_setup, how_to  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Answer from the Projects, boards, and templates article. Mention plan limits if the feature is Business-only.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. Happy to help with that.

{{answer}}

There's more detail in our guide to projects, boards, and templates: help.pharos.example/projects-and-boards

Best,
{{agent_name}}
Pharos Support
```

## M10 · Bug: troubleshooting and next steps

**Category:** bug  ·  **Tags:** bug  ·  **Sets priority:** normal  ·  **Sets status:** open

> Internal note: Check the workspace activity log first; most 'missing task' reports are filters, archiving, or moves. If it's a real bug, file it with steps to reproduce.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and sorry for the scare. This is usually recoverable, so let's track it down.

For missing tasks, check these first:
1. Click Clear filters at the top of the board. A saved view can hide tasks.
2. Turn on Show archived in the view menu. Completed tasks can be archived automatically.
3. Look in Projects > Trash. Deleted tasks stay there for 30 days and can be restored.

For a file that won't upload, attachments can be up to 100 MB on paid plans. Larger files, like videos, can be attached from Google Drive instead.

If none of that solves it, reply with a screenshot and roughly when it happened, and I'll dig into your workspace activity.

Best,
{{agent_name}}
Pharos Support
```

## M11 · Account access: password reset email not arriving

**Category:** account_access  ·  **Tags:** account_access, password_reset  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Look up which email the login was created with. Never reveal account details to an email that isn't on the account. If the workspace uses SSO, point them to their identity provider.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. I'll help you get back in. Reset emails come from security@pharos.example and only go to the exact address your account was created with, so if you signed up with a different email, that's where it went.

Try requesting the reset with your other address, and use the link within an hour, since it expires after that. If you can't get into that inbox anymore, just let me know and I'll walk you through verifying your account another way.

Best,
{{agent_name}}
Pharos Support
```

## M12 · Account access: lost 2FA device (identity verification)

**Category:** account_access  ·  **Tags:** account_access, 2fa_reset, identity_verification  ·  **Sets priority:** high  ·  **Sets status:** pending

> Internal note: Do NOT remove 2FA until the customer passes verification from the account email: workspace name, plus last 4 of card on file if they're the owner. Never ask for a password.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. I'll get you back in as quickly as I can. To keep your account safe, I just need to confirm it's you first. Please reply from this email address with:

1. The name of your Pharos workspace
2. If you're the workspace owner, the last 4 digits of the card on file

As soon as that checks out, I'll reset two-factor authentication so you can log in. Once you're in, set it up on your new phone under Profile > Security, and save the backup codes. They'll get you in if this ever happens again.

We'll never ask for your password.

Best,
{{agent_name}}
Pharos Support
```

## M13 · Seats: Free plan member limit (upgrade path)

**Category:** seats  ·  **Tags:** seats, plan_limit, upsell  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Expansion opportunity. Mention guests if the person only needs to view or comment.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and congratulations on growing your team! The Free plan includes up to 3 members, so you have two options:

1. Upgrade to Team ($10 per member a month) for unlimited members and projects. It takes effect right away: Settings > Billing > Change plan.
2. If the new person only needs to view and comment on certain projects, you can invite them as a guest instead. Guests are free on paid plans.

Happy to help with either one.

Best,
{{agent_name}}
Pharos Support
```

## M14 · Seats: ownership transfer (owner unavailable)

**Category:** seats  ·  **Tags:** seats, ownership_transfer, identity_verification  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Requires proof of authority: business license or recent invoice with requester's name. Escalate to a lead for approval before transferring.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. Normally the current owner transfers ownership, but since they aren't reachable, we can take care of it for you after a quick verification.

Please reply with one of these showing your name and the business name:
- A business license or registration
- A recent business invoice or bank statement

Once a team lead approves it, usually within one business day, I'll move ownership to your login, since you're already an admin.

Best,
{{agent_name}}
Pharos Support
```

## M15 · Privacy: personal data deletion request

**Category:** data_privacy  ·  **Tags:** data_privacy, deletion_request  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: We're the processor; the workspace is the controller. Admin removes and anonymizes; backups purge within 90 days.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and for handling this so carefully. Here's how it works:

1. A workspace admin removes the person under Settings > Members.
2. On their profile, click Anonymize. Their name is replaced on past comments and activity, and their personal details are removed.
3. On our side, removed data is cleared from active systems right away and fully purged from backups within 90 days.

Since Pharos handles your workspace data on your behalf, that's all you need to do, and you can let them know it's done. If they've made a formal request and you'd like written confirmation, just let me know.

Best,
{{agent_name}}
Pharos Support
```

## M16 · Data: how to export

**Category:** data_privacy  ·  **Tags:** data_export  ·  **Sets priority:** normal  ·  **Sets status:** pending

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. You can export everything yourself in a couple of minutes:

1. Go to Settings > Data > Export (owners and admins only).
2. Choose one project or the whole workspace.
3. Pick CSV for spreadsheets or JSON to keep comments and history. Larger exports arrive by email as a link within 15 minutes, with attachments in a separate ZIP.

Best,
{{agent_name}}
Pharos Support
```

## M17 · Outage: acknowledge and link status page

**Category:** outage  ·  **Tags:** outage, incident  ·  **Sets priority:** urgent  ·  **Sets status:** open

> Internal note: Link the ticket to the active incident. If no incident is open yet, page on-call immediately with customer count and symptoms.

```
Hi {{customer_first_name}},

Thank you for letting us know so quickly, and I'm sorry. I know your team can't work while Pharos is down. Our engineers are on it right now.

You can follow live updates at status.pharos.example and subscribe there for an alert the moment it's fixed. I've also linked your ticket to the incident, so I'll update you here directly.

Best,
{{agent_name}}
Pharos Support
```

## M18 · Security: vulnerability report acknowledgment

**Category:** security  ·  **Tags:** security, vulnerability_report  ·  **Sets priority:** urgent  ·  **Sets status:** open

> Internal note: Escalate to the security team immediately. Do not confirm or deny details in the reply. Do not discuss on public channels.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and for reporting this responsibly and keeping it private. I've escalated it to our security team, and they'll review it as a priority.

Please send the reproduction steps to security@pharos.example rather than replying here, and our security team will follow up with you directly. We'd appreciate you holding off on any public disclosure while we investigate and fix it.

Thanks again for helping keep our customers safe.

Best,
{{agent_name}}
Pharos Support
```

## M19 · Feature request: logged + share roadmap

**Category:** feature_request  ·  **Tags:** feature_request  ·  **Sets priority:** low  ·  **Sets status:** solved

> Internal note: Log the request in the product board with the customer's plan and use case.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos, and for the kind words! That's a great idea, and I've passed it to our product team along with how you'd use it, which really helps them decide what to build next.

{{roadmap_status}}

You can vote on and follow ideas at ideas.pharos.example, and see what's coming at ideas.pharos.example/roadmap.

Best,
{{agent_name}}
Pharos Support
```

## M20 · Presales: plan and feature questions

**Category:** presales  ·  **Tags:** presales, trial  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Answer every question asked, honestly. If a feature doesn't exist or is Business-only, say so and suggest the closest option.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos! I'm so glad you're enjoying the trial. Happy to help you pick the right plan.

{{answers}}

You can compare all the plans at help.pharos.example/plans-and-pricing, and paying annually gets you two months free.

If anything else comes up, just reply here.

Best,
{{agent_name}}
Pharos Support
```

## M21 · Feedback: thank you

**Category:** feedback  ·  **Tags:** feedback, positive  ·  **Sets priority:** low  ·  **Sets status:** solved

> Internal note: Share in #customer-love. Consider asking for a review if they haven't left one.

```
Hi {{customer_first_name}},

Thank you so much for writing in. This genuinely made our whole team's day, and I've shared it with everyone here.

If you ever have a minute, a short review on Capterra or G2 helps other small teams find us. No pressure at all.

Thanks for being part of Pharos,
{{agent_name}}
Pharos Support
```

## M22 · Billing: prorated member charges explained

**Category:** billing  ·  **Tags:** billing, prorated_charges  ·  **Sets priority:** normal  ·  **Sets status:** pending

> Internal note: Prorated member charges aren't refundable. A one-time courtesy credit for a customer's first surprise is allowed with lead approval.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. I can see how that was a surprise, so here's what happened.

Plans are billed per member. When someone joins partway through the month, we charge for the days left in that month, and that charge lands on your next invoice. That's the prorated line you're seeing, and it won't repeat. Going forward, your bill reflects your current number of members.

{{credit_line}}

Two tips: removing someone credits their unused time to your next invoice, and clients or contractors who only need to view and comment can join as free guests.

Best,
{{agent_name}}
Pharos Support
```

## M23 · Spam / vendor pitch: close without reply

**Category:** spam  ·  **Tags:** spam  ·  **Sets priority:** low  ·  **Sets status:** closed

> Internal note: No customer reply. Close and mark as spam.

```
(no reply sent)
```

## M24 · Security: suspicious login or account activity

**Category:** security  ·  **Tags:** security, suspicious_activity  ·  **Sets priority:** urgent  ·  **Sets status:** open

> Internal note: Escalate to the security team immediately. Review Recent activity with the customer. Do not confirm whether the account was accessed until security has checked.

```
Hi {{customer_first_name}},

Thank you for contacting Pharos. I've escalated this to our security team, and they'll review the activity on your account as a priority.

Please do these three things now:

1. Reset your password.
2. Go to Profile > Security and click Sign out everywhere.
3. Turn on two-factor authentication on the same page.

We'll never ask for your password. A member of our security team will follow up with what they find.

Best,
{{agent_name}}
Pharos Support
```
