# Cross-device learning progress: optional accounts and private profiles

**Design proposal · December 17, 2026 · Baseline `95843e4` · Open for review**

**Review:** [Review of this proposal](cross-device-progress-review.md) (December 17, 2026) recommends adopting the direction with a revised first step: a two-tab data-loss fix, clock-free conflict rules and a no-account transfer-code alternative.

**Decision requested:** Should we support students who regularly alternate between a school computer, phone and home computer with automatic sync? If so, what is the smallest safe design? No provider, schema, release date or change to student data collection has been approved.

**Recommendation:** Keep studying free of registration. Improve local storage and backups first. Prototype a private **My Learning** dashboard without accounts. Only introduce optional sign-in if students need ongoing sync, and release it together with reliable sync. A login alone neither moves progress nor protects it from overwrites.

## What problem are we solving?

- **One-time move:** A student replaces a laptop. A reliable export and restore may be enough.
- **Regular switching:** A student studies Chemistry on a Chromebook, reviews different cards on a phone, then returns to the Chromebook. Both sets of work should survive, with one consistent daily review queue.
- **Shared device:** Two students use the same computer. Signing in must not silently claim the previous student's work. Signing out must not leave a dashboard, cached progress or a pending upload visible to the next student.

Ask pilot students which situations occur, how often, whether school accounts permit sign-in, and whether they would choose to store progress online. If occasional migration is the main need, stop after improving backups. A local profile picker could help separate household users but is not authentication or cross-device sync.

## Current behavior and constraints

- [app.js](../app.js) reads and writes browser-local ratings and review records. [The course registry](../courses/index.js) supplies stable course IDs and progress keys. Preserve those keys, point IDs, checked question IDs and the shared `chem11-language` preference. Do not key records by translated labels.
- [review.js](../review.js) stores summaries, not a complete attempt history. Only the first attempt per item per local day counts toward performance. Later misses can shorten the interval. Only self-ratings affect the progress ring and levels; checked practice is separate. A hint can count even when the student exits immediately.
- [progress-file.js](../progress-file.js) exports nonempty courses. A confirmed import **replaces** included courses, not individual cards. Older files can include empty courses; writes can fail partway through. A backup is not a sync protocol.
- Keep the static HTML/CSS/ES module app and bilingual catalogs. Cloud sync would introduce a new service boundary, not require a frontend rewrite. Keep exams, Rebuild, formula tasks and English practice session-only. See [learning research](learning-research.md) for the distinction between self-ratings and demonstrated recall.

## Student experience

1. **Guest by default.** All study features work without registration. Explain “Saved in this browser” and keep file export/import. Don't upload guest data or contact an identity provider simply because someone opened a lesson.
2. **My Learning.** Show each course's self-rated known count, due cards and a way to resume review. Show checked outcomes separately. Label weak cards as self-reported, not inferred mastery. Support both interface languages, keyboard use and narrow screens.
3. **Opt in.** Offer “Sign in to sync across devices” with a dismissible explanation of what leaves the device. Evaluate managed Google or Microsoft sign-in and an email link alternative. Test school restrictions and account recovery before choosing. No custom password system.
4. **First sign-in.** Show local and account counts by course. Default to keeping guest data separate. Offer an explicit import preview with conflicts, a backup option and cancel. Never silently attach shared-browser history to an account. Repeating an import must not inflate counts.
5. **While studying.** Distinguish “Saved on this device”, “Syncing”, “Synced”, “Offline — changes pending” and “Save failed”. Only claim success after the relevant write is acknowledged. Offline saving in an already open app is distinct from loading the whole app offline.
6. **Leave safely.** Offer a shared-device session without persistent account data. Before sign-out with unsent changes, offer to retry, export or explicitly discard. Clear account state across tabs and prevent stale requests from repopulating it. Distinguish sign-out, course reset, local cache removal and account deletion.

## Alternatives to compare

| Option | Benefit | Main limitation |
|---|---|---|
| Better file transfer only | No accounts or hosted student records | Manual; easy to overwrite newer work |
| Device pairing or student-controlled storage | May avoid a conventional profile | Still needs authorization, recovery, revocation and conflict handling |
| Optional managed identity + hosted sync | Continuity across devices and recovery | Introduces privacy, security, operating cost and support obligations |
| Mandatory accounts | One storage path | Blocks immediate study and collects data unnecessarily; not recommended |

For a hosted prototype, compare Supabase/PostgreSQL, Firebase and a small custom service against the same scenarios below. Supabase is a candidate, not a commitment. Verify current costs, hosting and backup locations, school identity compatibility, deletion, portability, access controls and operational burden against primary sources before selection. Use synthetic data for evaluation.

## Proposed technical boundary

```text
Study views / My Learning
          |
    ProgressStore ---- backup adapter (existing JSON compatibility)
          |
    local state + pending changes, scoped to guest or account
          |
    optional sync engine ---- authenticated service ---- private records
```

Start by routing reads, ratings, checked outcomes, resets and backups through one storage interface. Keep scheduling in the existing pure functions. Isolate authentication/session handling from the study UI. Introduce a cloud adapter only after the local contract is tested. Consider transactional browser storage for account state and pending changes; preserve existing guest data during any migration.

### Candidate data model, not a migration specification

| Record | Purpose and minimum fields |
|---|---|
| Private profile | Opaque account ID; optional nickname and preferred language. Keep login identifiers with the identity provider where possible. |
| Course state | Account ID, course ID, reset generation, sync revision; optional last topic if students want resume. Derive totals rather than storing duplicates. |
| Item state | Account, course, generation, mode (`recall` or `checked`), stable item ID; latest self-rating where applicable, schedule and counters. |
| Pending change / review event | Unique event ID, item identity, outcome, study day, ordering metadata and base revision. Retain only what reconciliation needs. |

### Sync rules to prototype

- Save the local change and its pending operation together. Retry until acknowledged. Deduplicate by account and operation ID, including when the server committed but the response was lost. Never replace a whole course on routine sync.
- Merge unrelated items independently. For the same item, compare a bounded event log plus checkpoints with versioned item updates. Test deterministic replay against `record()` in `review.js`. Never sum two devices' counters or let an immediate retry erase a miss.
- **Unresolved:** two offline devices can disagree about the first attempt of a day. Define ordering, clock skew, travel/time zones, late events and the retention window. Do not assume server arrival order equals study order. Specify how the latest self-rating can differ from the scheduling outcome.
- Treat reset as an explicit course-wide operation with a new generation. Reject stale uploads from earlier generations and explain how unsent work is handled. Decide whether offline resets should be allowed. Apply similar safeguards to restore and account deletion.
- Import legacy summaries as a baseline, not invented events. Preserve undated ratings as undated. For overlapping summaries without reliable chronology, preview choices rather than guessing or adding counters. Define whether signed-in restore replaces or merges before enabling it.

## Privacy and security gates

Students may be minors. Before any real student data is hosted, identify the operator and distinguish direct student use from school adoption. Review applicable consent, age, school approval and privacy assessment requirements with qualified reviewers. This proposal is not a compliance determination.

- Document data flows, purposes, retention periods, deletion from backups, recovery and incident response. Provide clear English and Simplified Chinese notices, export and deletion controls.
- No public profiles, advertising, behavioural tracking, leaderboards, parent/teacher access or unnecessary personal details. Do not collect real names, school, birthdays, contact lists or raw answers by default. Justify any retained attempt history separately.
- Enforce ownership on the server for every read and write, deriving identity from the authenticated session. Never ship privileged credentials in the static app. Test account isolation, session expiry, revocation and stale tabs. Keep sensitive data out of logs.
- Define what survives on a trusted device versus a shared computer. If safe cleanup or authorization cannot be demonstrated, do not roll out hosted sync.

## Suggested sequence and exit criteria

| Tentative milestone | Scope | Ready when |
|---|---|---|
| V1.12 | Local storage boundary and safer backups | Empty or wholly invalid legacy entries cannot erase progress; failed restores preserve or recover prior state; old files still load. |
| V1.13 | Local My Learning dashboard and student interviews | Counts match existing views in all four courses and both languages; evidence supports or rejects ongoing sync. |
| V2.0–2.1 | Private prototype: managed sign-in, explicit migration, sync and sign-out | Release together only after privacy review, recovery tests and the scenarios below pass. Guest mode remains independent. |
| Later | Optional history, recommendations or full offline launch | Separate evidence and privacy review justify each addition. Parent/teacher features are out of scope. |

### Minimum test scenarios for a hosted pilot

1. Existing guest upgrades, declines sign-in and continues studying with no data loss or account dependency.
2. A new device restores ratings, due dates and checked results. Importing the same guest baseline twice leaves counts unchanged.
3. Two devices edit different cards offline, then reconnect in either order. Both changes survive. Repeated delivery after a lost acknowledgement has no additional effect.
4. Two devices review the same card on one day, including a miss, hint or retry. Both converge on one counted observation and the agreed schedule. Repeat across midnight and time zones.
5. One device resets Chemistry while another is offline. Reconnecting cannot resurrect old Chemistry records or affect Physics.
6. Student A signs out with pending work; B signs in. No A data appears in B's views, export or uploads, including via another tab or browser Back. A cannot access B's records through the service.
7. Simulate unavailable storage, expired authentication, service outage and account deletion. The UI reports unsaved work accurately and offers recovery without silently losing or reassigning it.

## Review brief for other agents

Review independently before proposing implementation. Challenge the recommendation; a simpler no-account solution is a valid outcome. Do not create accounts, provision services or change runtime code as part of this review.

| Review lens | Question to answer |
|---|---|
| Product and learning | What student evidence would justify accounts? What should the smallest useful dashboard show without implying mastery? |
| Storage and sync | Can versioned summaries meet the scenarios without keeping detailed history? Give a concrete two-device conflict trace and expected final state. |
| Privacy and security | What could leak on a shared computer? What collection can be removed? Identify blockers for a personal pilot versus a school rollout. |
| Platform and operations | Compare two viable approaches, including one without hosted accounts. Explain cost assumptions, recovery, lock-in and an exit path. |
| UX, accessibility and QA | Walk through first sign-in, conflicting progress, offline sign-out and deletion. Identify confusing copy and propose automated browser tests. |

**Requested review output:** recommendation (adopt, revise or defer), top three risks ranked by impact, one alternative, one failing scenario with an acceptance test, and the smallest reversible next step. Cite repository paths for current behavior and dated primary sources for external claims. Explicitly separate facts, assumptions and unresolved decisions.
