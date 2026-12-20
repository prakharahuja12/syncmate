---
name: demo-recording-checklist
description: Pre-recording checklist and narration guide for the Swiggy Campus prototype video. Use this skill whenever a milestone is finished, when the user says "demo", "record", "video", "walkthrough", "submission" or "ready to show", or when checking that the prototype shows all three problems (P1 solo carts and low AOV, P2 gate bottleneck, P3 fees and mess fatigue) and the MCP log. Use it even if the user only asks "is it done?" because the video is the graded deliverable.
---

# demo-recording-checklist

The video is the graded deliverable (problem-solution fit, core user journey, Swiggy MCP usage, feasibility). Run this checklist before every recording.

## 1. Reset and seed
- Press **Reset**. Clock returns to the seed time (7:48 PM). Pool shows 9 of 10 joined for the 8 PM Dinner Drop.
- Confirm the OTP is the fixed seed value and names are fake (runner "Aarav").
- No network needed: disable Wi-Fi and reload once to prove it.

## 2. Journey order and what must be visible
| Step | Screen | Problem lens | Must be visible on screen |
|---|---|---|---|
| 1 | S1 Campus Pass | P3 Fees and mess fatigue | Verified badge, pass card, credits |
| 2 | S2 Hostel Pools | P1 Solo carts and low AOV | Pool cards with Drop Clock, countdown |
| 3 | S3 Pool Detail | P1 | Tier meter reaches 10 orders (15% off), AI nudge |
| 4 | S4 Checkout | P3 and P1 | Receipt with ₹0 delivery and platform lines, solo vs pool compare |
| 5 | Jump to cutoff | P1 | Dots fly into one bag: "1 bag, N students, 1 rider" |
| 6 | S5 Handoff | P2 Gate bottleneck | Gate Locker vs Student Runner, under 8 min estimate |
| 7 | S6 Tracking and Pickup | P2 | OTP entry, locker door opens or runner chip |
| 8 | S7 Savings Summary | P1, P2, P3 | Total saved, walk avoided, minutes saved |
| 9 | S8 Ops Dashboard | P1 | 14 orders, 1 rider, cost per order solo vs batched |

## 3. Quality checks
- MCP Log shows at least five rows with MOCK (or LIVE) badges and sensible latencies.
- Problem Lens highlights each problem when its solution appears.
- No console errors; no layout shift; works at 1440×900 (stage) and 390×844 (phone).
- Reduced-motion mode still completes the journey.
- Text is readable at video resolution (body 16 px or larger on screen).

## 4. Narration guide (about 2.5 minutes)
- 0:00–0:20 Problem: one line plus the student's own survey number (use the real result from the team's campus validation; never invent one).
- 0:20–2:00 Walk S1 to S7, one sentence per screen, naming the problem each time.
- 2:00–2:30 S8 and the MCP Log: "one batch, one rider, cost per order falls", then what a real pilot needs (campus MoU, locker partner, verification).

## 5. Rules for sharing
- Keep the video link unlisted or restricted. The competition forbids public posting or showcasing without Swiggy's approval.
- Do not deploy the app to a public URL.

## Report format
List each checklist item as pass or fail, attach screenshots or the recording, and list anything that differs from the Figma design.
