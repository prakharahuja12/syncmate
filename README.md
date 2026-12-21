# Swiggy Campus — Prototype (Food for Thought 2.0)

A mobile-first (`390×844` inside a `1440×900` Demo Stage) React + TypeScript prototype built for the **Swiggy Food for Thought 2.0** competition. It demonstrates **three campus problems and their solutions** in one deterministic, offline-capable student journey (`S1 → S8`), routed through a Swiggy-shaped **MCP adapter** with a live **MCP Log** and **Problem Lens**.

---

## 1. Problems & Solutions

| ID | Campus Problem | Swiggy Campus Solution | Screens |
|---|---|---|---|
| **P1** | **Solo carts & low AOV** — students order individually, so last-mile delivery cost erodes unit economics | **Swiggy Hostel Drop** — scheduled hostel pools, tiered discounts (`10 / 15 / 20` orders = `15% / 20% / 25%` off + `₹0` delivery/platform fees), AI nudge, `<10` extend-once rule | `S2`, `S3`, `S4`, `S8` |
| **P2** | **Last-100m gate bottleneck** — riders barred from hostels, `10:30 PM` lockouts, `1–2 km` gate walks | **Heated Gate Lockers & Student Runners** — `<8 min` gate-to-hostel handoff, `4-digit OTP` pickup, curfew-aware notices | `S5`, `S6` |
| **P3** | **Fee sensitivity & mess fatigue** — surprise delivery/platform fees push students away | **Campus Pass & Skip-the-Mess Pack** — college-ID verified, all-in `₹99 / ₹149` meals, pre-paid meal credits | `S1`, `S4`, `S7` |

---

## 2. Screen Journey (`S1 → S8`)

- **S1 — Campus Pass:** Mock college ID verification (`23CS0418`), `10-Meal Skip-the-Mess Pack` or `Campus Pass Monthly`, meal credit balance.
- **S2 — Hostel Pools:** *"What's on your mind?"* category strip, **99 Store** preview, live pool cards (`8 PM Dinner Drop` at `9/10` joined, `11 PM Late-Night Drop`) with Drop Clock & countdown.
- **S3 — Pool Detail:** AI nudge banner, `10/15/20` tier progress bar, `VEG` filter, curated `₹99 / ₹149` dummy food items, join pool via `update_cart`.
- **S4 — Checkout:** Skip-the-Mess credit toggle, `₹0` delivery & platform fee receipt, Solo vs Pool savings comparison, mock UPI pay via `place_order`.
- **S5 — Handoff:** Choose **Heated Gate Locker** (`~4 min`) or **Student Runner** (`Aarav`, `~7 min`, earns `₹18`), with `10:30 PM` curfew notice when applicable.
- **S6 — Tracking & Pickup:** Batch status (`1 bag · N students · 1 rider`), seeded OTP (`4821`) entry to open `Locker B-12`.
- **S7 — Savings Summary:** Money saved, `1.4 km` walk avoided, `18 mins` saved, and `Skip-the-Mess Streak`.
- **S8 — Ops Dashboard:** `14 Orders · 1 Rider`, `Batch AOV`, solo vs batched cost & contribution margin per order (editable rider trip-cost slider), and **Campus Pilot Rollout Plan**.

---

## 3. Running & Testing Locally

```powershell
npm install
npm run dev      # Local dev server at http://localhost:5173/
npm run check    # Runs oxlint + tsc --noEmit + vitest run
npm run build    # Production build into dist/
npm run preview  # Serve production build locally
```

---

## 4. Architecture & Folder Map

```text
fixtures/
  seed.ts            # Seeded campus restaurants, 7 dummy food items, hostel pools
  mcp-tools.json     # Placeholder Swiggy MCP tool list (marked TODO(verify))
src/
  domain/            # Pure functions + unit tests (money, clock, tiers, pricing, pools, handoff)
  mcp/               # McpClient interface, MockMcpClient, LiveMcpClient stub, logStore
  state/             # appContext.ts & appStore.tsx (simulated clock, pool, cart, lens state)
  screens/           # S1CampusPass .. S8OpsDashboard
  components/        # DemoStage, ProblemLens, DemoControls, McpLogPanel
  styles/            # tokens.css (Swiggy Orange #fc8019, Bolt Plum, Swiggy Green, 99 Store)
```

---

## 5. Guide for AI Agents (Context & Invariants)

If you are an AI coding or browser agent picking up this repository:

1. **Read these files first:**
   - [STATE.md](./STATE.md) — current milestone, blockers, and last passing check
   - [PROJECT_MAP.md](./PROJECT_MAP.md) — module boundaries
   - [DECISIONS.md](./DECISIONS.md) & [LESSONS.md](./LESSONS.md) — architectural choices & past fixes
   - [skill.md](./skill.md) — `demo-recording-checklist` (exact verification steps before video recording)
2. **Non-negotiable invariants:**
   - **Money:** Always store and compute money as **integer paise**. Never use floats for currency. Format only with `formatRupees()` in `src/domain/money.ts`.
   - **Time:** All pool cutoffs and curfew logic use the simulated clock (`src/domain/clock.ts`, seeded at `7:48 PM` / `1188` mins). Do not use real wall-clock timers for business logic.
   - **MCP Adapter:** Screens must never fetch data directly; route all calls through `useMcp()`. Default is `MockMcpClient`. Never call `place_order` live or place API secrets in client code (`VITE_USE_LIVE_MCP=false` in `.env.example`).
   - **Deterministic Demo:** Pressing **Reset** must always restore `7:48 PM`, `9/10` joined on the 8 PM Dinner Drop, and seeded OTP `4821`.
   - **No Invented Survey Numbers:** Never fabricate primary campus survey percentages; use the editable **Primary Research Callout** in `ProblemLens.tsx` for the team's real data.
3. **Verification:** Always run `npm run check` (`oxlint` + `tsc --noEmit` + `vitest run`) and `npm run build` after edits.
4. **Competition Rules:** Keep the repository, video link, and any web preview private/protected (Vercel Authentication is enabled on the preview project) unless approved by Swiggy.
