# Review: cross-device progress proposal

**Review of [Cross-device learning progress](cross-device-progress.md) · December 17, 2026 · Baseline `be513d9`**

**Recommendation: adopt the direction, revise the first step.** The proposal is sound. Study stays free of sign-up, a login alone does not solve sync, accounts stay optional, and privacy is a gate rather than an afterthought. Two things change the plan: a data-loss bug that exists today, and a simple answer to the conflict rule the proposal leaves open.

Each claim below is marked as a **fact** (checked in this repository or a cited source), an **assumption**, or an **open decision**.

## Finding: two tabs already lose each other's progress

**Fact.** `app.js` keeps ratings and review records in memory and writes the whole course object on every rating. Before the fix in V1.12 it never re-read storage or listened for changes from other tabs. In a browser test, Math 10 was open in two tabs and each tab rated a different card. The second tab's save erased the first tab's rating and its review record:

```text
after tab A: {"exponent-laws":"known"}
after tab B: {"prime-factorization":"unknown"}     <- tab A's rating is gone
review records: prime-factorization
```

This is the two-device conflict in miniature, on one device. Fixing it is the smallest useful first step:

- save one card at a time instead of the whole course;
- refresh when another tab saves.

That builds the merge logic, and the tests for it, before any server exists. **Status:** fixed in V1.12 (see the end of this document).

## Suggestions

### 1. Make conflict resolution independent of clocks and arrival order

The proposal leaves "first attempt of a day across devices" unresolved. A rule that needs no clocks and no ordering:

- **Same card, same local day:** keep the more cautious result: `miss` > `shown` > `retry` > `hinted` > `first`, and `unknown` > `known`. Use it for both the performance counters and the schedule. `record()` already counts only one observation per day, and an immediate retry cannot erase a miss, so the cautious result matches the existing design.
- **Self-ratings:** the later local day wins. On the same day, "Needs review" wins.
- **Reset:** a higher reset generation always wins.

These rules give the same result in any order, and receiving the same change twice has no effect. That covers scenarios 3 and 4 without device clocks. **Open decision:** confirm with the pilot that the cautious same-day result is acceptable to students. **To verify:** combining two days' results must equal replaying them through `record()`.

Two-device example:

| | Phone (offline) | Chromebook | After sync |
|---|---|---|---|
| Day 10, card `slope` | `known` | `unknown` | `unknown` counted once; due day 11 |
| Card `pythagorean` | `known` | not studied | `known` (no conflict) |

Self-ratings have no dates today (`progress-file.js` stores ID → rating), so "later day wins" needs a day on each rating. That changes the backup format: bump `FORMAT` and keep loading older files, treating their ratings as undated.

### 2. Plan around Safari deleting stored progress

**Fact (external).** WebKit's documentation says Safari's tracking prevention deletes a site's script-writable storage, including LocalStorage, after seven days of Safari use without interaction with that site. Sites saved to the Home Screen are exempt. A WebKit bug report says Safari deletes the data even when persistent storage is granted. **Assumption:** current Safari still behaves this way; check on a device before relying on it.

An iPhone student who stops for a week may lose everything. Low-cost mitigations before any accounts:

- suggest "Add to Home Screen" on iPhone;
- show "Last backup: N days ago" beside the backup buttons;
- prompt a backup before a long break.

### 3. Evaluate a transfer code with no accounts

The proposal's comparison table lists "student-controlled storage" without detail. A concrete version:

- the app generates a random sync code, shown as a QR code;
- the data is encrypted in the browser before upload, so the server stores ciphertext under a hash of the code, with no name, email or login;
- each device merges with the rules in suggestion 1.

This collects far less personal data than accounts, which matters when students may be minors, and it suits phone-to-Chromebook switching. Limits:

- losing the code means losing access;
- anyone holding the code can read the progress;
- it still needs a small hosted store and a privacy review.

A step with no server at all: make backup files merge card by card instead of replacing whole courses.

### 4. Combine My Learning with the Today session

[Improvement review](improvement-review.md) section 2 proposes one **Today** session. My Learning (due cards, counts, resume) overlaps with it. Design them as one surface so Recall Mode gets simpler, not busier.

### 5. Split the decision

- **Approve now:** the local work (V1.12–V1.13). It is reversible and nothing leaves the device.
- **Decide later:** the hosted options (accounts or a transfer code), with pilot evidence.

### 6. Smaller corrections to the proposal

- Add to the test scenarios: two tabs online, each rating a different card; both ratings must survive. This failed before V1.12.
- Shared device: the language choice (`chem11-language`) is shared by every course and every person using that browser profile.
- Data model: give the course-level reset generation to guest data too, so a reset in one tab cannot be undone by a stale tab.

## Top three risks, by impact

1. **Silent loss that happens today:** the two-tab overwrite (fixed in V1.12) and Safari's seven-day deletion (not yet addressed).
2. **Sync rules that depend on clocks or arrival order,** so devices reach different states. Suggestion 1 removes this.
3. **Collecting minors' data before there is evidence that anyone needs sync.** Mitigate with pilot interviews and the transfer-code alternative.

## Failing scenario and acceptance test

Two tabs are open on Math 10. Tab A rates `exponent-laws` Knew it. Tab B, opened before that, rates `prime-factorization` Needs review.

**Pass when:** after each save and after reloading either tab, both ratings and both review records exist, and the progress ring and Daily review agree in both tabs.

Automated as a browser check; the storage merge itself is a Node test.

## Smallest reversible next step

1. Save one card at a time (re-read, change one card, write).
2. Refresh views on the `storage` event.
3. Add the two-tab test above.
4. Show "Last backup".

Next after that: card-by-card merge for backup files.

## Status

- **V1.12 (December 17, 2026):** steps 1–3 are done.
  - Ratings and review records are saved one card at a time: the app re-reads storage, changes that card and writes back.
  - Reset and backup restore still replace a whole course.
  - Other tabs refresh when storage changes.
  - The fix also closes a second gap found while testing: before V1.12, a tab opened before a reset in another tab brought the reset ratings back on its next save.
  - The two-tab scenario passes in a browser.
- **Not done yet:** "Last backup", card-by-card backup merge, dated ratings, and the Safari mitigations.

## Sources

Accessed December 17, 2026:

- [Tracking Prevention in WebKit](https://webkit.org/tracking-prevention/): the seven-day cap on script-writable storage, and the Home Screen web app exemption.
- [Full Third-Party Cookie Blocking and More](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) (WebKit blog, March 2020): extends the cap to LocalStorage and other script-writable storage.
- [WebKit bug 266559](https://bugs.webkit.org/show_bug.cgi?id=266559): data deleted after seven days even with persistent storage granted.
