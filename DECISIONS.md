# Decisions

- Mock-first MCP; live mode behind `VITE_USE_LIVE_MCP` (reason: auth is server-side, deadline)
- Pool below 10 at cutoff extends once by 10 min (assumption; confirm with team)
- Tiers 10/15/20 orders = 15/20/25% off (assumption within the business case's 15-25%)
