# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: static HTML, CSS and vanilla JS, with no build step. The site is one marketing page, so a framework would add tooling and buy nothing. The user wants a modern site with animations; these are CSS transitions, scroll-driven reveals and a little JS, and they respect `prefers-reduced-motion`. It deploys to any static host.

## Users

The site is for prospective customers: ad-ops teams, ad networks and digital publishers who sell campaigns through Google Ad Manager. Today they prove delivery to advertisers by hand, capturing screenshots of live ads one by one. They arrive to judge whether GoGrabbit can take that chore away, and they should leave having requested a demo.

GoGrabbit itself (not this site) has two roles:
- **Ad-ops team.** Uses the Dashboard every day to see what was captured and what is missing, then fixes gaps with a retake or a manual upload.
- **Publishers.** Find a campaign's screenshots and send them to the advertiser as PDF, PowerPoint or ZIP, or as a share link that opens without a login.

## Product Purpose

GoGrabbit automatically produces proof that ads actually ran on publishers' sites. It pulls the live campaigns and creatives from Google Ad Manager, opens the real publisher pages, finds the ad and takes a screenshot. Every screenshot is filed in the Screenshot Vault, organized by advertiser, order and creative.

Success: nobody has to make ad screenshots by hand. Proof is produced every day and kept in one place.

## Positioning

The proof is real: screenshots come from the actual publisher pages where the ad served, they are driven straight from the live Google Ad Manager line items, and they arrive every day without anyone asking. The loop also closes. Gaps show up on the Dashboard, are fixed with a retake or a manual upload, and the result goes to the advertiser in the format they want.

## Operating Context

- Source of truth: Google Ad Manager (advertisers, orders, line items, creatives).
- Daily ritual: ad-ops reviews the Dashboard and resolves what is missing.
- Deliverables to advertisers: PDF, PowerPoint, ZIP, and a public share link that needs no login.

## Capabilities and Constraints

Terms to use consistently: Screenshot Vault, Dashboard, retake, manual upload, share link, advertiser, order, creative.

Capabilities:
- Google Ad Manager sync of active campaigns and creatives
- Automated page visits, ad detection and screenshot capture
- Vault hierarchy: advertiser, then order, then creative
- Coverage view: captured vs. missing
- Retake and manual upload
- Export to PDF, PPTX and ZIP, plus a no-login share link

The demo CTA submits a form on the site. The form backend (Formspree or similar) is not chosen yet, so the form ships with a placeholder endpoint.

## Brand Commitments

- Name: GoGrabbit.
- Logo: `logo.png`, an outlined line-drawn rabbit in a rounded white tile next to the bold black wordmark "GoGrabbit".
- Site language: English.

## Evidence on Hand

- `logo.png` only.
- No customer names may be used. YourBow must not be named on the site.
- There are no testimonials, metrics, pricing, customer logos or certifications. Never invent any of them.
- There are no real product screenshots yet. Product UI shown on the site is an illustrative rendering of the real features, not fake data presented as a customer's.

## Product Principles

1. **Proof, not promises.** Everything is about verifiable evidence that an ad ran.
2. **Zero manual chores.** The default state is "it already happened this morning".
3. **Gaps are visible and fixable.** Missing proof is surfaced, never hidden.
4. **Ready for the advertiser.** Output goes to the client's inbox in the format they want, with no login wall.

## Accessibility & Inclusion

WCAG 2.2 AA. All motion honors `prefers-reduced-motion`.
