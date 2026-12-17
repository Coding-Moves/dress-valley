# Dress Valley

Dress Valley is a simple workshop manager for a tailoring business. It helps the owner and team keep customer measurements, suit orders, delivery dates, payments, and workshop progress in one place. The app should feel quick and comfortable on a phone, work in English and Urdu, and make it easy for students to see the work assigned to them.

## Where the project is today

The current app is a single-file browser prototype in `index.html`. It demonstrates the main screens and sample workflows:

- Owner dashboard, customer list, customer measurements and measurement history
- Orders, delivery dates, tailoring steps, assignments, and pending approvals
- Team and student work views, designs, payments, and reports
- English and Urdu text, with right-to-left Urdu layout
- Customer QR codes, WhatsApp links, and local backup/restore
- An owner-managed garment catalog with custom categories and measurement fields
- Category or product service prices, add-ons such as urgent work, and price-change confirmation
- Multi-item bookings with per-item measurements, notes, tailor, price, service, due date, and add-ons; booking-level pickup/delivery, discount, and advance
- Customer order history with measurement reuse in a new editable booking
- Individual tailor slips and a customer invoice preview with selectable fields and classic/compact layouts
- Monthly item reports filtered by tailor and status, plus an expense register with edit and void history
- A catalog CSV template and import preview, and printable QR item labels

These are clickable workflow examples, not a finished production system. The label preview uses QR codes; the reference video shows barcode printing, so the barcode format and scanner behavior still need an owner decision before production. Invoice preview currently supports field visibility and two layouts; a fully configurable drag-and-drop template remains a production requirement.

The prototype saves its sample data in the current browser with localStorage. Its role switch is only a demo control. There is no real sign-in, shared database, server-side authorization, invitation flow, staging site, or production release process yet. Please treat the current page as a product reference, not as a live system for customer or payment records.

## Brand assets

The supplied logo and icon set lives in the [Dress Valley brand kit](dress-valley-brand-kit/README.md). The header uses the supplied English or Urdu wordmark, switching to the compact favicon mark on very narrow screens. Print and shop views use the supplied mark, alongside the web manifest, social preview artwork, and animated loading screen. Keep the root index.html as the app entry point; the brand folder supplies assets and references.

## The launch version

The first production release should let the Dress Valley owners and invited workshop students use the same current data from their own devices. Owners can manage the workshop. Students can see and update the work they are allowed to handle. Customer measurements and financial records must stay private to the workshop. Owners should also be able to request suit sizes through a customer form and review the answers before saving them.

The planned stack is:

- **React and TypeScript** for the responsive app, using Next.js so the React screens and Node.js server routes can be deployed together on Vercel.
- **Node.js server routes** for privileged actions such as sending invitations and handling owner-only administration. They must verify the signed-in Supabase user and role on every request.
- **Supabase Auth and Postgres** for verified email sign-in, shared application data, and database-enforced access rules.
- **Vercel** for the app and its Node.js routes, with separate staging and production configuration.

Ordinary signed-in app requests should use the user's Supabase session and database policies. A privileged server route must never expose or send a Supabase service-role key to the browser.

## Sign-in and access

The intended sign-in flow is:

1. An invited person enters their email and follows a Supabase email link or one-time code to verify it.
2. On a trusted device, they can set a four-digit PIN for a quick return to the app while their verified session is still valid.
3. A new device, an expired or cleared session, or a forgotten PIN goes back through email verification and account recovery.
4. A PIN must never create a server session or grant database access by itself. It is a convenience lock for a signed-in device, not a replacement for Supabase authentication. The app must limit PIN attempts and provide a clear recovery path.

The first setup will provision three named email accounts as owners: the developer, a team account, and the business owner. Their actual email addresses still need to be supplied. Keep this allowlist out of source control and out of browser-visible settings. Make the setup repeatable and safe to run only for those three initial owners.

After initial setup, only an owner can invite or revoke a student's access. Invitations go to a specific email, expire, and are accepted only after that person verifies the same email. The owner can see who has access and remove access when a student leaves. A student should see only their permitted workshop information and assigned work.

## Data and privacy

Move the prototype's browser-only records into a migration-managed Supabase database. Keep the first release scoped to the Dress Valley workshop, while attaching each record to a workshop identifier so access rules are explicit and future growth does not depend on sharing one global dataset.

The database plan should cover:

- Workshop members and roles, invitations, and access status
- Customers and contact details
- Measurements and dated measurement history
- Designs, orders, order steps, assignments, and delivery dates
- Payments, balances, approval status, and an activity trail
- Workshop settings and any customer-facing QR links

Every exposed table needs Row Level Security policies and tests for both allowed and denied access. Demo fixtures must stay separate from real customer data. Backups, restore, and how a customer can request data correction or removal should be understood before launch.

## Customer measurement forms

Owners should have ready-to-use templates for new suit measurements and measurement updates. The owner must select one or more existing customer profiles by customer ID before sharing; this flow does not send an unassigned public form. For each selected customer, Dress Valley creates a separate private request link tied to that profile and optional order. The owner can prepare a personalized WhatsApp message for each selected customer, then confirm and send each one in WhatsApp.

The customer opens a Dress Valley page, enters the requested sizes in English or Urdu, and submits without making an account. The response appears in the owner's pending-review list. It becomes part of measurement history only after the owner checks and approves it. Expired or revoked links stop working. Each link can submit only to its selected customer and cannot reveal or switch to another customer's record. Selecting multiple customers creates multiple separate links, so each reply stays with the right profile.

A basic Google Form can be made with a personal Google account, but its responses do not automatically attach to Dress Valley customers. A built-in form is a better first version for matching measurements to the right person. The app can still offer Copy link as a fallback.

### What can be free

- Manually sharing a prefilled WhatsApp link does not require the paid WhatsApp Business API; mobile data or internet access still applies. Automated business messaging is a separate integration and may be charged by Meta.
- Google Forms has a personal free option. Sending email from a custom Dress Valley address generally needs a business mailbox or email service; Google Workspace lists custom business email on its paid plans.
- Free hosting is useful for a prototype, but it is not a safe promise for a live commercial app. Vercel restricts Hobby to personal, non-commercial use, and Supabase may pause free projects after a week of low activity. Check the plans again before launch.

## Environments and domains

Use one organization-controlled Vercel team, owned through a dedicated work email rather than a personal mailbox. Give each teammate their own Vercel login and the smallest role they need; do not share one mailbox password. Confirm the Vercel account, billing owner, and who controls DNS before production setup.

Recommended addresses, assuming Coding-Moves controls the DNS for codingmoves.com and the names are available:

- **Production:** manage.dress-valley.codingmoves.com
- **Staging:** staging.manage.dress-valley.codingmoves.com

Keep staging and production isolated: separate Supabase projects, separate Vercel environment variables, separate email redirect allowlists, and no production customer records in staging. Staging email should go only to test accounts. A staging release should pass the acceptance checks before it is copied to production.

## Build and release plan

The work should move through these steps:

1. Confirm the initial owners, invitation rules, PIN behavior, email sender, domain/DNS access, and what data will be used for testing.
2. Create the React/Node.js app structure and agree on the workshop data model.
3. Add Supabase email sign-in, the three initial owner accounts, owner-managed invitations, and the trusted-device PIN flow.
4. Add database migrations and Row Level Security before connecting real app screens to shared data.
5. Move the customer, measurement, order, student-work, payment, design, and reporting workflows into the React app, including owner-managed measurement request forms.
6. Deploy to isolated staging and production environments on Vercel, with the staging URL available for owner and team review.
7. Run automated checks and hands-on quality assurance on staging. Fix launch-blocking problems before production release.
8. Launch with verified backups, an owner/admin guide, a rollback plan, and a way to report problems.

The detailed work is tracked in six phase issues, with actionable tasks linked underneath each one:

1. [React and Node.js foundation (#2)](https://github.com/Coding-Moves/dress-valley/issues/2)
2. [Email sign-in, owners, invitations, and PIN unlock (#3)](https://github.com/Coding-Moves/dress-valley/issues/3)
3. [Supabase data and access rules (#4)](https://github.com/Coding-Moves/dress-valley/issues/4)
4. [Customer, order, and workshop workflows (#5)](https://github.com/Coding-Moves/dress-valley/issues/5), including [customer size forms and WhatsApp sharing (#30)](https://github.com/Coding-Moves/dress-valley/issues/30)
5. [Staging and production deployment (#6)](https://github.com/Coding-Moves/dress-valley/issues/6)
6. [End-to-end QA and launch readiness (#7)](https://github.com/Coding-Moves/dress-valley/issues/7)

Each phase issue has linked sub-issues with acceptance criteria and the testing work needed to finish that phase.

The workflow issues covering the additional video modules are [catalog and measurement templates (#33)](https://github.com/Coding-Moves/dress-valley/issues/33), [service prices and add-ons (#34)](https://github.com/Coding-Moves/dress-valley/issues/34), [customer history and measurement reuse (#35)](https://github.com/Coding-Moves/dress-valley/issues/35), [tailor slips and invoices (#36)](https://github.com/Coding-Moves/dress-valley/issues/36), [reports and expenses (#37)](https://github.com/Coding-Moves/dress-valley/issues/37), and [barcode labels and catalog import (#38)](https://github.com/Coding-Moves/dress-valley/issues/38). The current HTML reference is being expanded in [PR #42](https://github.com/Coding-Moves/dress-valley/pull/42); production behavior and release QA remain governed by the issue acceptance criteria.

## Testing and launch checks

The release is ready only after the team can demonstrate the full flow from invitation to daily work:

- An owner verifies email, returns with the device PIN, invites a student, and can revoke that access.
- A student verifies the invited email, sees only assigned work, and cannot open owner-only screens or another student's records.
- Customer details, Urdu and English measurements, measurement request submissions, measurement history, order updates, payment balances, and approvals persist after sign-out and on another device.
- Direct database/API requests are denied when the user lacks access, even if the UI hides the relevant screen.
- Email links work only for the approved staging or production URLs, and staging cannot read or write production data.
- Phone layouts, Urdu right-to-left screens, major desktop browsers, keyboard use, and accessible labels are checked on staging.
- A backup can be restored, a failed deployment can be rolled back, and owners know whom to contact.

Automated unit, integration, and browser end-to-end tests should cover core calculations and the owner/student permission boundaries. The final staging pass should include a written checklist and sign-off from the owner before production is switched on.

## Decisions to confirm before deployment

- The three initial owner email addresses and the organization-managed email used to own the Vercel team
- Who controls DNS for codingmoves.com and who can configure the email sender
- Whether the four-digit PIN is acceptable only as a trusted-device quick unlock, with email required on a new device or after session expiry
- Whether the prototype's sample data should remain demo-only or be replaced by real records entered after launch
- The team's budget and who will own ongoing Vercel and Supabase administration

## Useful implementation references

- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase email templates](https://supabase.com/docs/guides/auth/auth-email-templates)
- [Supabase Auth redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Vercel deployment environments](https://vercel.com/docs/deployments/environments)
- [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Google Forms](https://www.about.google/forms/about/)
- [WhatsApp click to chat](https://faq.whatsapp.com/5913398998672934/)
- [WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview)
- [Google Workspace pricing](https://workspace.google.com/pricing/)
- [Vercel plan pricing and commercial-use limits](https://vercel.com/pricing)
- [Supabase plans and quotas](https://supabase.com/pricing)
- [GitHub sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues)
