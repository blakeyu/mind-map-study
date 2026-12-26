# Does the mind map help students learn?

**Status:** Research and proposed next steps, not an approved release plan. Baseline: `a6fb559` on `main`. No student pilot has been run. This document summarizes the initial competitor and learning-science review; the sources below are starting points, not a new independent verification.

**V1.6 exam practice prototype:** Each course has six untimed numeric problems and a formula sheet. The first attempt and a single targeted retry use different values. Worked calculations appear only after submission. Results indicate whether the sheet was opened during that attempt, not whether the student worked independently. Exam results are session-only. The separate weak-area queue uses existing “Needs review” ratings and normal recall scheduling.

**V1.6 verification and handoff:** Node tests check both answer sets and point IDs. Isolated Chrome checks in both languages and courses exercised incomplete submission, formula use, a 4/6 attempt, a 2/2 retry, unchanged exam storage and weak-card updates after reload. This is a small calculation sample, not a full mock final. Changing numbers tests repetition, not transfer. Before expanding, ask a teacher to check wording, units and coverage, and reserve unfamiliar contexts for delayed testing.

**V1.5 Science in English prototype (December 16, 2026):** All 102 cards have one bilingual vocabulary cue in topic details. The separate English practice session uses English prompts and explanations with localized controls. Students can request a term pair, disable hints or retry hinted cards without support. Counts describe practice, not language proficiency or science mastery. No audio or session results are saved.

**V1.5 verification and handoff:** The vocabulary tests check coverage and language labels. Isolated Chrome checks exercised all 31 topics in both interface languages, including hints, unassisted retry, topic selection across language switches, Escape and unchanged storage. Before classroom use, have a bilingual teacher review the cues. Ask students to explain a related example in English without a cue; distinguish missing vocabulary from missing science knowledge. Include `english.js` in any manual deployment.

**V1.4 Rebuild Map prototype:** Three paths per course progress from one missing concept to a missing relationship and a longer path with three blanks. Chemistry reuses directed links, including polarity → intermolecular forces → boiling point. Physics connects velocity, acceleration and net force. Native dropdowns support keyboard and touch. The session reports first-try path matches only; spoken explanations are not graded or stored. This is guided reconstruction, not free-form mapping.

**V1.4 verification:** Node tests check bilingual paths and distinct choices. Isolated Chrome checks covered both languages and courses at phone widths, retry, reveal, explanation, Escape and unchanged storage. Next, ask students to reconstruct a path without choices and explain a new example before expanding coverage.

**V1.3 daily review prototype:** Both courses now offer due self-recall cards. Physics also schedules the four checked questions independently. Each item counts once per local day, with hints recorded when opened. Retention is measured on due returns after success, not on immediate retries. Undated ratings start with a baseline review. These intervals are hypotheses; repeated questions do not measure transfer to unseen problems. Teacher review and the student pilot remain open.

**V1.3 verification:** Nine Node tests cover scheduling and saved records. An isolated Chrome check exercised undated Chemistry ratings, same-day retries, language switching, hint then Escape and restart, a simulated next day, and resetting Physics without losing Chemistry progress. The checked score was 1/4 independent, three questions returned the next day, and the Physics self-rating ring remained at 0%.

**V1.2 prototype:** Physics 11 → Recall Mode → Start checked practice now offers four bilingual questions for `net`. Results were session-only in V1.2. Next: have a teacher review the questions and try a student explanation task before expanding coverage.

The map helps students find a topic. What we do not yet know is whether students can explain the connections, remember them a week later and use them to solve an unfamiliar problem. **A 100% progress ring currently means every point was last self-rated “Knew it.” It does not mean the student solved a single problem correctly.** (Since December 26, 2026 the ring shows progress levels from dated reviews instead; the ratings behind them are still the student’s own.)

## Prototype update: Chemistry map connections

The first experiment chosen was **inline relationships**, ahead of graded Physics practice. The initial separate Connections view was hard to discover. Its implementation is preserved in a local Git stash, not a shipped feature. The second prototype expands ↗ nodes directly in the original tree. It reuses 18 bilingual relationship questions across 16 concepts and eight units. No student pilot has been run.

Try **Chemical Bonding ↗ → Intermolecular forces → Boiling point**. Observe whether students find the links unaided, can explain the arrow direction and can apply the idea to a new pair of substances. Compare this with the standalone design before expanding coverage. Questions are for reflection, not graded evidence of mastery.

## Original graded practice proposal

1. Read `app.js` (`practice`, `saveProgress`, `updateProgress`), `map.js` (`showLabels`, `refresh`), and the `net` point in `physics.js`. Run `npm run dev`, open `/?course=physics`, and try **Forces & Newton’s Laws → Newton’s Three Laws** in both languages.
2. Confirm the first prototype's scope with the project owner. Suggested starting point: the `net` example below, not a new question bank for all 102 points.
3. Review the content flags below. Have a subject teacher check prompts, accepted answers, units and both translations before a classroom pilot.
4. Decide how to present self-ratings separately from checked answers. Keep the existing data readable. Do not silently reinterpret previous ratings as verified mastery.
5. After the next session, record decisions, test results and remaining questions here. Update `README.md` and `AGENTS.md` when features actually ship.

## Baseline before checked practice

The static app covers Chemistry 11 (8 units, 15 topics, 48 points) and Physics 11 (8 units, 16 topics, 54 points). Its strengths are ready-to-use BC-focused content, English and Simplified Chinese, no account requirement, and three views sharing one progress record per course.

| Current behaviour | What it tells us | What is missing |
|---|---|---|
| Fixed map with labelled nodes, hidden labels and individual reveals | Students can explore the course and try to recall names. | Students cannot build a map or explain a labelled relationship between branches. |
| Topic cards and explanations, including worked examples | Students can read a solution. | No independent attempt, error diagnosis or new problem to check transfer. |
| Reveal, self-rate, retry missed points in the current session | Students report confidence. | No objective accuracy, hint history, delayed checks or scheduled review. |
| English/Chinese toggle with shared ratings | Students can study in either language. | No side-by-side terminology, optional translated hints or separate English practice mode. |

## Competitors: what to borrow and what to test

The initial comparison used published feature descriptions, not paid-account testing or a controlled comparison. The table identifies useful ideas, **not** features that other products necessarily lack. Product documentation is not evidence of a learning benefit.

| Reference | Feature examined | A small experiment for our app |
|---|---|---|
| [Xmind: relationships](https://xmind.com/user-guide/relationship-new) | Labelled connections between topics outside the main hierarchy | Show only the selected node’s related concepts. Ask students to supply the missing relationship. |
| [RemNote: practising selected flashcards](https://help.remnote.com/en/articles/6904503-practicing-specific-flashcards) | Targeted practice and scheduled review queues | Offer a short “Due today” queue with an explanation of why each item returned. |
| [Google Notebook: mind maps](https://support.google.com/gemininotebook/answer/16212283?hl=en) | Exploring a concept from a map node and asking follow-up questions | Start with teacher-reviewed “Why?” prompts on nodes. AI is not required for this experiment. |
| [The Physics Classroom: student manual](https://www.physicsclassroom.com/getattachment/Concept-Builders/Directions/Student-Usage/StudentManual.pdf?disposition=inline&ext=.pdf&lang=en-US) | Concept-based questions grouped by skill | After an error, explain the misconception, then offer a different problem testing the same idea. |

## Learning evidence and its limits

- **Constructing versus viewing maps.** [Studying and Constructing Concept Maps: A Meta-Analysis](https://eric.ed.gov/?id=EJ1179084) reported larger effects for constructing maps (0.72) than studying provided maps (0.43). These are standardized effects relative to comparison conditions, not percentage improvements or a forecast for this app. Test whether students can reconstruct and explain connections, not just recognize positions.
- **Retrieval practice.** [Testing (Quizzing) Boosts Classroom Learning](https://pubmed.ncbi.nlm.nih.gov/33683913/) synthesized 222 studies involving 48,478 students. This supports testing students on what they can retrieve; it does not validate our current self-rating or any particular grading algorithm. Ask for an answer before showing the solution.
- **Delayed review.** The RemNote example illustrates how to present a queue. The timing below is a design hypothesis, not an optimal schedule established by this review. Measure delayed recall before tuning it.

## V1.2 first experiment: Newton’s second law

Use the existing `net` point and shared practice dialog. Keep ordinary self-recall available. A small sequence can test all three levels without introducing a new framework or service.

| Level | English prompt | 简体中文 | Expected evidence |
|---|---|---|---|
| Recall | Which equation connects net force, mass and acceleration? | 合力、质量与加速度的关系式是什么？ | ΣF = ma; distinguish net force from a single applied force. |
| Understand | At the same net force, what happens if the mass doubles? | 合力不变时，质量加倍，加速度如何变化？ | Acceleration halves because a = ΣF/m. |
| Apply | A 5 kg cart experiences a net force of 20 N to the right. Find its acceleration. | 质量为 5 kg 的小车受到向右 20 N 的合力。求加速度。 | 4 m/s² right / 向右 4 m/s². |

**Interaction:** Ask for a number with `m/s²` beside the field and a separate direction choice. Offer an optional hint (“Rearrange ΣF = ma”). After submission, show `a = ΣF/m = 20 N / 5 kg = 4 m/s²`, pointing right. If a student enters 100, explain why multiplying force by mass does not give acceleration. If only the direction is wrong, explain that acceleration follows net force. Do not infer a misconception from every unrecognized input.

**Implementation and verification:** `force-check.js` asks for an equation and a reason using single-choice questions, then requires a numeric magnitude and direction for two cart problems. A wrong answer gives a cue before the worked solution so the student can retry. The summary counts each question once: first try without a hint, first try with a hint, correct on retry (with or without hints), or solution viewed. V1.2 did not persist results or infer mastery.

An isolated Chrome check at 360 × 720 in both languages exercised all four outcomes, blank/invalid/negative input, missing direction, multiplication and direction feedback, both accepted decimal forms, the transfer problem, initial focus, returning to self-recall and unchanged ratings after navigation and reload. Full keyboard and screen-reader tests, teacher review and student reasoning checks remain open.

**Acceptance checks for the prototype:**

- [x] Accept `4` and `4.0` with the correct direction. Reject blank or invalid input without grading it as a physics mistake.
- [x] Distinguish independent first attempts, hinted answers, retries and self-ratings. Never count revealing an answer as an independent success.
- [x] Offer a new transfer question: a 3 kg cart with forces of 15 N right and 6 N left. Expected: 3 m/s² right. Keep a separate unseen problem for delayed testing.
- [ ] Exercise both languages, phone layout, keyboard navigation, focus and accessible feedback. Preserve existing Chemistry and Physics scores after reload and course switching.
- [ ] Check that the student can explain *why* the result changes, not just repeat the numbers.

## Content review before classroom use

**December 14, 2026:** The [V1.1 bilingual curriculum audit](curriculum-audit.md) maps both courses to BC standards, with point IDs, suggested oral checks, expected reasoning and gaps. An AI-assisted review covered 102 cards and 18 Chemistry relationships. `kp11` now explains shielding across and down the table; `kp17` distinguishes atomic mass from molar mass and compares O, O₂ and H₂O. The review is not human teacher approval.

**Verification:** In an isolated Chrome profile, all 31 topics completed reveal and rating in both languages (204 card reveals). The check matched Chinese answers to the translation data and checked bilingual link fields and endpoints. This tests delivery, not science accuracy or learning outcomes.

**Before the pilot:** Get human review of both languages, the curriculum gaps and proposed scoring. For the transfer problem, use “A 3 kg cart experiences 15 N right and 6 N left with balanced vertical forces. Find its acceleration.” / “质量为 3 kg 的小车竖直方向受力平衡，水平方向受到向右 15 N 和向左 6 N 的力。求加速度。” Accept 3 m/s² right / 向右 3 m/s² because (15 − 6) N / 3 kg = 3 m/s². Do not confuse this with the 5 kg prototype or 4 kg recall card. Automatic checks apply only to this separate prototype.

## Proposed roadmap, in order of priority

These are planning labels, not released versions or commitments.

| Phase | Deliverable | Purpose |
|---|---|---|
| V1.1 | Curriculum and bilingual accuracy audit | Avoid teaching or reinforcing errors. |
| V1.2 | Checked practice, hints, worked solutions and targeted feedback | Separate recall, explanation and application. Start with the small experiment above. |
| V1.3 | Daily review and separate performance indicators | Show what needs review and whether earlier learning lasts. |
| V1.4 | Selective cross-links and **Rebuild Map / 重建思维导图** | Practise reconstructing and explaining relationships. |
| V1.5 | Side-by-side terminology, optional Chinese hints and English-only questions | Help students move between understanding science and expressing it in English. |
| V1.6 | Mock exams, weak-area practice and formula sheets | Check transfer under exam-like conditions. |
| V2 | Student notes, progress backup and optional AI support | Consider only after the core learning loop has been evaluated. |

### Review and progress design notes

- Try retrying incorrect items in-session and tomorrow, hinted successes tomorrow, independent successes after 3 days, repeated successes after 7 days and consistent successes after 14–30 days. Tune with student results. Keep a manual practice option.
- Possible labels: **Not started**, **Learning**, **Needs review**, **Developing**, **Mastered**. Treat **Review due** as a separate flag: a previously successful item can become due. Define the threshold for mastery before using that label. A single self-rating is insufficient.
- Preserve `chem11-progress`, `physics11-progress`, `chem11-language` and stable point IDs. Consider separate versioned records for attempt outcomes, hint use, dates and review scheduling. Decide how per-course reset handles those records before collecting them. No backend or student accounts are required for the initial prototype.

### Map design notes

Start with one relationship at a time: **velocity → rate of change over time → acceleration** or **molecular polarity → influences → intermolecular forces → influence → boiling point**. Ask students to explain the link. Avoid implying that a single property determines boiling point.

Progress from choosing a missing label to completing a branch, supplying a relationship and reconstructing a topic. Support tap and keyboard placement as alternatives to dragging. Do not add every cross-link to the default overview.

## Student pilot: how to decide whether the changes help

**Primary question:** After equal study time, do students answer more questions correctly without hints seven days later? A second question is whether they can apply the principle to an unfamiliar problem.

Use two comparable topics. Each student studies one with conventional notes and one with the tool. Counterbalance the topic assignment and study order across students. Match total study and review time. Use comparable but different questions, the same scoring rubric and consistent language support. Obtain appropriate school and participant approvals before involving students; avoid recording names or unnecessary personal data.

| When | Activity |
|---|---|
| Day 1 | Pre-test both topics, study under assigned conditions, then take an immediate test. Record confidence before feedback. |
| Day 3 | Give both conditions equal review time. Use scheduled practice for the tool condition and notes for the comparison. |
| Day 7 | Test both topics without hints. Compare accuracy and change from baseline. |
| Day 14 | Give unseen application problems and ask students to explain their reasoning. |

Also examine repeated errors, confidence versus accuracy, time on task, vocabulary performance and where students felt confused. Report participant count, missed sessions and limitations. A small pilot can reveal usability issues and promising patterns, not prove effectiveness. This comparison tests the **whole study experience**; to isolate the value of the map, compare identical practice with and without the map in a later test.

**Open decisions:** Which teacher will review the content? What counts as independent mastery? Which two topics and assessment language will the pilot use? What improvement would justify expanding the prototype? Agree on these before interpreting results.
