# AXIQOR brand and claims rules

These rules are enforced by `npm run check` (runs before every build).

## Voice
Short sentences. High density. No adjective stacking. Every headline must survive a boardroom.
Use: verifiable, reconciled, governed, evidence, integrity, accountable, controlled.
Avoid: bank-grade, military-grade, disruptive, all-in-one, magical, revolutionary, game-changing, cutting-edge, seamless, unlock, leverage, synergy, best-in-class, world-class.

## Vocabulary
| Instead of | Say |
|---|---|
| Asset tracking | Enterprise Asset Visibility |
| Asset record | Digital Asset Passport |
| Physical counting | Physical Asset Assurance |
| Image recognition | Visual Asset Intelligence |
| Comparing asset lists | Intelligent Asset Reconciliation |
| Audit trail | Cryptographically Verifiable Evidence Chain |
| Depreciation software | Financial Asset Intelligence |
| Asset location | Spatial Asset Intelligence |
| User permissions | Enterprise Identity Governance |
| Data security | Cryptographic Trust Architecture |
| ERP connection | Enterprise Interoperability |
| Asset discrepancies | Asset Integrity Exceptions |

## Claims
- Never call the hash chain a blockchain.
- Never say quantum-safe, quantum-proof or quantum-resistant. Say "post-quantum security architecture, subject to validation."
- Brand line: "Asset Intelligence & Assurance for the Post-Quantum Era". The unqualified form "Post-Quantum Ready" is reserved until validation evidence is published; the build rejects it unless the line also says "subject to validation".
- Avoid: bank-grade, military-grade, unhackable, unbreakable, disruptive, all-in-one, magical.
- Every AI, spatial, ERP and post-quantum capability carries a status: RELEASED, VALIDATED, FORTHCOMING or TBD.
- No invented benchmarks, certifications, customers, logos or integrations. Use `[EVIDENCE: TBD]` / `[STATUS: TBD]`.
- Never disparage competitors. AXIQOR complements SAP, Oracle and IFS.
- No consumer pricing.

## Changing a status
Change `status` in `src/data/*.ts` only when evidence exists that can be shown to a customer's security or finance team. Record the evidence reference in your commit message.
