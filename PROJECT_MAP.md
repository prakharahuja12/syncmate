# Project Map

- `src/mcp/` — `McpClient` interface, `MockMcpClient`, `LiveMcpClient` (stub), MCP log store
- `src/domain/` — `money`, `clock`, `tiers`, `pricing`, `pools`, `handoff` (pure functions, tested)
- `src/state/` — app store (pool, cart, clock, lens)
- `src/screens/` — `S1`..`S8`
- `src/components/` — shared UI built from Figma components
- `src/styles/` — `tokens.css` (from `02-frontend-design-brief.md`)
- `fixtures/` — seed data, `mcp-tools.json` (verified tool list)
