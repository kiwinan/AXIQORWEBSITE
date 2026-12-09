## 11. Sales kit

### 11.1 Sixty-second pitch

> Every large organization carries assets it cannot fully account for. The register says one thing, the field says another, and the ledger says a third. When the auditor or the regulator asks for proof, teams rebuild it by hand.
>
> AXIQOR is the Enterprise Asset Intelligence & Assurance platform. We keep six dimensions of every asset consistent: does it exist, is its value right, who controls it, where is it, can we identify it visually, and can we prove its record has not been altered.
>
> We do not replace your ERP. We sit beside SAP, Oracle or IFS as the assurance layer. We verify in the field, reconcile to the books and write every event to a cryptographically verifiable evidence chain that your auditor can check independently.
>
> ERP vendors sell resource control. Maintenance platforms sell asset performance. AXIQOR sells enterprise asset trust. I would like to show you, on a sample of your own register, where your asset truth breaks down.

(~150 words, about 60 seconds spoken.)

### 11.2 Discovery questions by persona

**CFO**
1. If your auditor asked you to reproduce last year's depreciation charge exactly, how long would it take, and who would do it?
2. What share of your fixed-asset balance was physically verified in the last 12 months, and with what evidence?
3. When an asset cannot be found, how is the write-off decided, approved and evidenced?

**CIO**
1. Which system is the system of record for asset identity, for value and for location today? Do they agree?
2. How many manual extracts and uploads sit between operations, the ERP and the fixed-asset register?
3. What would you need to see before you allowed a new platform to exchange data with your ERP?

**CISO**
1. Can a privileged administrator change asset history today without leaving an independent trace?
2. Do you have an inventory of devices that hold sensitive data, with custody evidence through to disposal?
3. Where does post-quantum migration sit in your roadmap, and which records must stay verifiable for ten years or more?

**COO**
1. When equipment is moved, swapped or refurbished, how long until the register reflects it?
2. Which sites have not been verified this year, and what is the value of the assets there?
3. How do maintenance records and financial records stay aligned at component level?

**Asset management director**
1. How do you run verification campaigns today: scope, baseline, field evidence and close-out?
2. What proportion of your register has a named custodian?
3. How are exceptions (missing, unrecorded, mislocated) owned and resolved, and who signs them off?

### 11.3 Objection handling

**"We have SAP."**
Good. Keep it. SAP is the system of record for your ledger and your operations. AXIQOR does not replace it. We verify what SAP records against physical reality, reconcile the differences and produce evidence that the result can be trusted. Think of AXIQOR as the assurance layer on top of your ERP investment. Connector status for your SAP version: [STATUS: TBD]. If you have no fixed-asset module, AXIQOR Capital can also run standalone.

**"Is this blockchain?"**
No. AXIQOR uses a hash-linked, append-only evidence chain. Each entry contains a cryptographic fingerprint of the one before, so any change to history is detectable. Checkpoints can be verified independently and optionally anchored externally. There is no distributed ledger, no token and no consensus network, and none is needed to prove integrity.

**"Are you quantum-safe?"**
We do not use that term, and we would be cautious of anyone who does. AXIQOR has a post-quantum security architecture, subject to validation, aligned to NIST's FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) standards published in August 2024, and designed for cryptographic agility so algorithms can be replaced as standards evolve. Validation status is published in our Trust Center: [STATUS: TBD]. We are happy to brief your security team in detail.

**"Why not AssetCues?"**
AssetCues is a credible product for physical verification and financial asset control, and if that is the whole requirement, it deserves evaluation. AXIQOR is built around a wider question: can every dimension of the asset be proven, not only counted? Our differences are reproducible financial mathematics (versioned methods, pinned inputs, result digests), a cryptographically verifiable evidence chain, and a post-quantum security direction. We suggest evaluating both against the same sample register and the same audit questions. [EVIDENCE: TBD — comparative evaluation criteria sheet]

**"How does it integrate?"**
Through AXIQOR Connect: enterprise APIs, ERP data exchange, legacy register import with mapping and validation, and hardware integration for scanners and printers. We agree system-of-record ownership field by field before go-live. Available connectors and their status: [STATUS: TBD]. A technical briefing with your architects is the right next step.

**"Implementation risk?"**
We start narrow: one entity, one asset class or one campaign, against a frozen baseline, with read-only ERP access. Your ERP stays untouched until you approve write-back. Success criteria are agreed before we start. Typical phased plan: discovery and data assessment, pilot campaign, reconciliation and evidence package, then scale. Timelines and references: [EVIDENCE: TBD].

### 11.4 One-page Asset Truth Architecture sheet

**AXIQOR Asset Truth Architecture**
*An asset is not a database record. It has six dimensions of truth.*

| # | Dimension | The question | Evidence AXIQOR keeps | Exception when it fails | Family |
|---|---|---|---|---|---|
| 1 | Physical | Does it exist? | Verification against a frozen snapshot; scans, counts | Recorded, not found | Assets, Assurance |
| 2 | Financial | Is its value correct? | Balanced postings; reproducible depreciation with result digests | Fully depreciated, still in use | Capital, Assurance |
| 3 | Operational | Who controls it, what status? | Custody, approved transfers, lifecycle state | Custodian has left | Assets, Connect |
| 4 | Spatial | Where is it? | Location captured at verification | Recorded in Riyadh, found in Jeddah | Spatial |
| 5 | Visual | Can identity be established visually? | Photographs, nameplate reads, reviewer confirmation | Serial mismatch | Intelligence |
| 6 | Cryptographic | Can record integrity be verified? | Hash-linked evidence chain, checkpoints | History altered without correction | Trust |

**When all six agree:** the asset is trusted. **When one disagrees:** an Asset Integrity Exception is raised, owned, resolved with evidence and posted.
**Positioning line:** Beyond Asset Management. Engineering Enterprise Trust.
**Status:** each capability labelled Released / Validated / Forthcoming. Current: [STATUS: TBD].

### 11.5 Ten-minute demo storyline

| Min | Scene | What the buyer sees | Line to land |
|---|---|---|---|
| 0–1 | The problem | Three views of one asset: ERP extract, field photo, register line. They disagree. | "Which of these is true? Today, nobody can prove it." |
| 1–2 | Digital Asset Passport | One passport: identity, custody, location, value, history, six dimensions. | "One record that finance, operations and audit all reference." |
| 2–4 | Field verification | Campaign against a frozen baseline; photo, nameplate read, reviewer confirmation. [STATUS: TBD for AI steps] | "Every confirmation carries evidence, not a tick." |
| 4–6 | Reconciliation | Field results matched to the register; exceptions raised with value at risk and owners. | "Every difference has an owner, a deadline and a value." |
| 6–7 | Financial assurance | Depreciation re-run from pinned inputs; identical result digest. | "Same inputs. Same answer. Provably." |
| 7–8 | Evidence chain | Alter a past record; verification fails from that point forward. | "Your auditor can check this without trusting us." |
| 8–9 | ERP | Approved adjustment flows back to the ERP as a balanced entry. [STATUS: TBD] | "Keep your ERP. Add assurance." |
| 9–10 | Close | Evidence package; next step proposal on the buyer's own sample. | "Let's run this on 500 of your assets." |

Demo rules: use sample data only; label any non-released capability on screen; never show a benchmark that is not documented.
