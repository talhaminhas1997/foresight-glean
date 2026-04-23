import type { ForesightConversation } from "@/types/foresight";

export const PIER9_OPENING = `Good morning, Marcus. Contract Sentinel here.

Yesterday's field report from Josiah Reed, your general superintendent, flagged significant subsurface water infiltration at the Pier 9 excavation — deeper than the geotechnical report indicated. I cross-referenced this against Master Agreement §4.6 (Differing Site Conditions) and believe this event meets the clause's trigger conditions. Under §4.6, written notice must be filed within 7 days of discovery to preserve a differing-site-conditions claim. The event was discovered yesterday, which means **notice is due by April 24 — 4 days from now**.

The exposure is significant. Unforeseen subsurface conditions on excavation scope of this size typically carry a $3M–$8M claim value depending on the remediation required. If notice isn't filed in time, the contractor waives the right to seek adjustment.

Here's the relevant clause:

> **Master Agreement §4.6 — Differing Site Conditions.** If Contractor encounters subsurface or latent physical conditions materially differing from those indicated in the Contract Documents or from those ordinarily encountered and generally recognized as inhering in work of the character provided for in this Agreement, Contractor shall promptly, and before such conditions are disturbed, give written notice to Owner within seven (7) days of discovery. Failure to file timely notice shall constitute waiver of claim for adjustment.

I've drafted a formal notice based on Josiah's report. It's ready for your review:

---

> *Pursuant to Master Agreement §4.6, HRCP JV hereby provides formal notice of differing site conditions encountered at the Pier 9 excavation, discovered April 20, 2026. Specifically, subsurface water infiltration has been observed at a depth and volume materially exceeding the conditions described in the geotechnical report (GDR-2023-11) forming part of the Contract Documents. Contractor reserves all rights to seek a change-order adjustment for increased cost and schedule impact. A preliminary estimate will follow within ten (10) business days of this notice, per §14.3 procedures. Work has been halted at the affected pier pending further direction.*

---

What would you like to do? I can send this notice through the formal Aconex channel to Sarah Miller (VDOT) with Christian cc'd, or you can modify the draft first.`;

export const SECTIONC_OPENING = `Marcus, flagging something from Sarah Miller at VDOT.

At 2:14pm yesterday, Sarah sent you an email with the subject line "Section C — drainage approach." The relevant excerpt:

> *"Given the subsurface conditions we're seeing at Pier 7, we'd like you to adjust the drainage approach on Section C to route around the affected zone rather than through it. Please proceed with the alternative sequence we discussed on Monday's call. We'll formalize through a separate change order but we want to keep things moving — don't wait."*

Under Master Agreement §14.2.1, owner-directed scope changes communicated outside formal change-order procedures still require written notice within 14 days to preserve the contractor's right to seek a change-order adjustment. Sarah's email — particularly "we'd like you to adjust" combined with "please proceed" — meets the clause's trigger for owner direction.

**Notice is due by May 1 — 11 days from now.** Exposure on a drainage scope change of this size runs $2M–$5M depending on final quantities.

Here's the clause:

> **Master Agreement §14.2.1 — Owner-Directed Scope Changes.** Any communication from Owner or Owner's representative directing Contractor to proceed with work outside the scope defined in the Contract Documents, whether by formal change order or otherwise, shall be deemed an owner-directed change. Contractor shall provide written notice of such direction within fourteen (14) days of the communication, reserving rights to seek change-order adjustment per §14.3.

I've drafted the notice:

---

> *Pursuant to Master Agreement §14.2.1, HRCP JV hereby provides formal notice that the communication dated April 19, 2026, from Sarah Miller referencing proposed modifications to the Section C drainage approach constitutes an owner-directed change in scope. Contractor has proceeded with the alternative sequence as directed and reserves all rights to seek a change-order adjustment per the procedures set forth in §14.3. A preliminary estimate of cost and schedule impact will follow within ten (10) business days of this notice.*

---

Want me to send this, modify it first, or hold off? I can also pull up the Monday call transcript if you want to verify what Sarah referenced.`;

export const VDOT_ASPHALT_OPENING = `Marcus, I want to flag something where I'm genuinely uncertain and want your read.

In yesterday's VDOT coordination call (transcript attached via Zoom integration), at the 47-minute mark, Sarah Miller made a verbal comment: "We're going to need you to use the revised asphalt mix — the one we discussed last month — on the Section B overlay. Just apply the denser spec."

On one reading, this is an owner-directed scope change that should trigger Master §14.2.1, since the "revised asphalt mix" wasn't formalized in any written change order. On another reading, this could be interpreted as a clarification of existing requirements — the denser spec may already be referenced in the Technical Provisions, in which case it's not a change.

I don't have enough context to know which it is. The Technical Provisions are 400+ pages and I haven't finished cross-referencing the asphalt specification language. This is the kind of call that needs your judgment.

If it's a change, the 14-day clock started yesterday — notice would be due May 1.
If it's a clarification, no action is needed.

My confidence that this is a §14.2.1 trigger: 45%. Below my usual threshold for auto-drafting a notice.

How would you like to handle this? I can:
  1. Escalate to Christian for legal review before taking any action
  2. Pull the relevant Technical Provisions sections and walk through them with you
  3. Draft a protective notice you can send if you decide it's a change
  4. Hold off entirely if you already know this was a clarification`;

export const IRONWORKS_OPENING = `Marcus, routine notice from me.

HRCP JV received an invoice from Ironworks Steel Co. yesterday for $847,230 covering steel erection work through April 15. Under Subcontractor Agreement §3.2, HRCP's payment cycle begins upon receipt of a valid invoice and runs 30 days to payment, per the industry-standard terms negotiated into this sub's contract.

This is routine — no trigger event, no clause violation. I'm surfacing it because:
  1. The 30-day clock started yesterday. Payment is due by May 19.
  2. There's a retainage provision (§3.4) that allows HRCP to hold 10% until substantial completion of the steel scope. Based on Ironworks' reported progress (87% complete, per yesterday's field report), you're within the window where normal retainage applies.
  3. No action needed from you today. I'll check back in closer to the payment date and flag any issues (e.g., lien notices, invoice disputes, quality issues that would justify holdback).

Is there anything you want me to watch for on this payment specifically?`;

export const FORESIGHT_CONVERSATIONS: ForesightConversation[] = [
  {
    id: "pier9-water",
    priority: "urgent",
    railTitle: "Pier 9 — §4.6 notice due in 4 days",
    fullTitle: "Pier 9 subsurface water infiltration — Master §4.6",
    timestamp: "6:04 AM today",
    caption: "due in 4 days",
    captionTone: "urgent",
    openingMessage: PIER9_OPENING,
  },
  {
    id: "sectionC-drainage",
    priority: "high",
    railTitle: "Section C drainage — scope change notice",
    fullTitle: "Section C drainage scope change — Master §14.2.1",
    timestamp: "6:07 AM today",
    caption: "due in 11 days",
    captionTone: "high",
    openingMessage: SECTIONC_OPENING,
  },
  {
    id: "vdot-asphalt",
    priority: "high",
    railTitle: "VDOT asphalt spec — needs your judgment",
    fullTitle: "VDOT asphalt direction — potential Master §14.2.1",
    timestamp: "6:09 AM today",
    caption: "45% confidence — your call",
    captionTone: "muted",
    openingMessage: VDOT_ASPHALT_OPENING,
  },
  {
    id: "ironworks-payment",
    priority: "all",
    railTitle: "Steel erection invoice — 30-day cycle",
    fullTitle: "Ironworks Steel invoice — Sub §3.2 payment cycle",
    timestamp: "6:11 AM today",
    caption: "routine — no action needed",
    captionTone: "muted",
    openingMessage: IRONWORKS_OPENING,
  },
];

export function getConversation(id: string) {
  return FORESIGHT_CONVERSATIONS.find((c) => c.id === id);
}
