# fermat-academy — project agent instructions


---

# THE GOLDEN RULE — The Five Machines (supreme, universal)

Every coding task in this repository must respect the Five Machines. No exception, no convenience override — even if it means destroying everything and shipping nothing.

| # | Claim | Machine | Honest catch |
|---|---|---|---|
| 1 | "The UI never crashes" | **Elm** — the UI layer is being rewritten in Elm (TOM-34); its compiler mathematically guarantees no runtime exceptions in the UI layer | until a surface is ported, SOL gate + error boundaries hold the ceiling |
| 2 | "The logic is right" | **Bend 2** laws (consensus math) + **Dafny** invariants + property tests (`npm run test:props`) | proves pure logic only — CSS/DB/layout can't be law-bound |
| 3 | "The system holds under real traffic" | **TLA+** spec model-checking + load bots (TOM-30, 2000 concurrent) | proves the spec, not the code — code can drift |
| 4 | "It looks and behaves right" | **The SOL runtime gate**: real `next start` boot, every changed route status-checked, degraded path (no env/no DB) tested | the ceiling — design correctness is human judgment |
| 5 | "Right language, right agent, every time" | **The Polyglot Router**: TypeScript web tier, Rust→WASM consensus, Bend lab, Go muscle, Mojo parked | routes and probes — never proves |

## Enforcement checklist (every PR)

1. Name which machines this PR exercised and which it skipped (with why). A PR that cannot name its machines does not merge.
2. Typecheck and build clean.
3. Property tests green (`npm run test:props`).
4. Boot the real server and status-check every changed route; test the degraded path.
5. Claims must match observations — never report "ready" without runtime proof.
6. Honest catches are always stated. "It takes 20 years to build a reputation and five minutes to ruin it."
