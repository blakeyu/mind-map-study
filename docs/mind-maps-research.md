# Mind maps for studying: research and feature ideas

**Status:** Research and proposed next steps from December 21, 2026, not an approved release plan. Baseline: `9e32789` on `main`. No student pilot has been run. Read alongside [Learning research and proposed roadmap](learning-research.md) and the [Improvement review](improvement-review.md).

Mind maps help most when students rebuild them from memory; the real gains come from recall and spacing, so the app should use its maps to drive those.

## Summary

- Building a concept map beats studying a given one (g = 0.72 vs 0.43), but recalling the material beats mapping it with the text open. A map drawn from memory counts as recall.
- Students mostly reread and trust how familiar things feel. The app should make recall the default, not one of eight choices.
- The research supports the **Today session** as the first build, with two changes: missed cards return within the session until answered, and typed answers are checked against key ideas.
- Next: honest progress levels, a blank-map recall mode, and a short test plan for school unit tests (BC has no provincial exams in these courses).
- Avoid auto-made maps to look at, drawing or decorating as study time, learning-style modes, and mastery from self-ratings alone.

This builds on [Learning research and proposed roadmap](learning-research.md) and the [Improvement review](improvement-review.md), and on an app review of December 21, 2026 that also suggested the Today session first.

## What the research says about mind maps

Maps help when students build them from memory; looking at a finished map helps less, and the active ingredient is retrieval, not the map itself.

- **Building beats viewing.** A meta-analysis of 63 experiments found concept-map activities beat comparison activities (g = 0.58). Constructing a map gave g = 0.72; studying a given map gave g = 0.43 ([Schroeder et al., summarised by Clearing House Unterricht](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/10/CHU_KR-19_ENG_Schroeder-2_2017.pdf)).
- **The gain is smaller against good alternatives.** Against outlines, lists or text the effect fell to about g = 0.29 to 0.48; against lectures it was g = 1.05. Studies in the US and Canada showed the smallest effects (0.25 studying, 0.49 constructing). Use lasting more than a week gave bigger effects than under a week (about 0.7 vs 0.36).
- **Given maps work best for school-age students.** Studying a provided map gave g = 1.24 in grades 9 to 12 but only 0.32 at university, so the app’s ready-made maps are a reasonable starting point for teens.
- **Retrieval beats mapping while reading.** Students who practised recalling a science text learned more than students who drew concept maps with the text open, even when the final test was drawing a concept map ([Karpicke & Blunt, 2011, Science](https://pubmed.ncbi.nlm.nih.gov/21252317/)).
- **A map drawn from memory is a form of retrieval.** Drawing a map without the text worked as well as writing a paragraph from memory, and both beat studying with the text open (.48 vs .38 on factual questions, .39 vs .31 on inference) ([Blunt & Karpicke, 2014](https://andymatuschak.org/prompts/Blunt2014.pdf)).
- **Mapping first adds nothing to retrieval.** Making a concept map before recalling did not beat recall alone, and in one experiment it did worse, even with more time spent ([O’Day & Karpicke, 2021](https://learninglab.psych.purdue.edu/downloads/2021/2021_ODay_Karpicke_JEDP.pdf)).
- **Buzan-style mind maps have thin evidence.** The best-known trial had 50 medical students and one 600-word passage. The mind-map group did about 10% better a week later, but the confidence interval crossed zero and they reported lower motivation ([Farrand, Hussain & Hennessy, 2002](https://www.Gwern.net/doc/psychology/spaced-repetition/2002-farrand.pdf)).

For the app, this means the map is most useful as a frame for recall: hide it, ask the student to rebuild it, then compare. Viewing the map is a good way in, not the study session itself.

## How maps combine with other study methods

Practice testing and spacing are the two methods with the strongest evidence; a map earns its place when it feeds them.

| Method | Evidence | What it means for the app |
| --- | --- | --- |
| Retrieval practice (quizzing) | High utility in the [Dunlosky et al. review](https://pepper-tmp.oise.utoronto.ca/data/note/221966/Dunlosky_SciAmMind.pdf). Classroom quizzing gave g = 0.50 across 222 studies and 48,478 students ([Yang et al., 2021](https://scholars.hkbu.edu.hk/en/publications/testing-quizzing-boosts-classroom-learning-a-systematic-and-meta-/)). | Every session should ask before it shows. Hidden-label maps, typed answers and checked questions all count. |
| Spaced practice | High utility (Dunlosky). | The 1, 3, 7, 14, 30 day schedule is right in kind. New cards need to join it without the student having to pick a topic. |
| Successive relearning (retrieve until correct, then come back on later days) | Raised course exam scores by over 10%; 24 days after the exam students kept over 60% of relearned concepts versus under 20% of self-studied ones. Eighth graders kept nearly 60% after three sessions ([Dunlosky et al. teaching guide](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)). | A missed card should come back later in the same session until answered once, not only at the end. Later sessions get short: about 15 minutes, then under 5. |
| Accurate self-scoring | The same guide warns that overconfident students drop items too early, and says writing answers out helps students recall more and score more accurately. | Type first, then compare against the model answer’s key ideas, then rate. |
| Interleaving | Moderate utility overall, strongest in math. A randomised trial with 787 Grade 7 students mixing problem types scored 62 vs 38 on a later test ([WWC review of Rohrer et al., 2020](https://ies.ed.gov/ncee/wwc/Study/88770)). | Mix units in Today and in calculation practice, so students must choose the method, not just apply the one from the current lesson. |
| Elaboration and self-explanation | Moderate utility (Dunlosky). Self-explanation prompts gave g = 0.55 over 64 studies, mostly math and science; prompts to explain concepts beat prompts about planning ([Bisra et al., 2018, summary](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/09/CHU-KR-25_ENG_Bisra_2018_Selbsterklaerungen.pdf)). | Ask “why does this link exist?” on map connections, and “explain this step” on worked examples. |
| Feedback after errors | Errors made with high confidence are more likely to be corrected after feedback than low-confidence errors ([Metcalfe & Finn, 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415)). | Showing the correct answer right after a confident mistake is valuable; a quick confidence tap before Reveal makes this visible. |
| Dual coding and imagery | Imagery for text learning rated low utility, with inconsistent results (Dunlosky). | Keep the diagrams and the map, which carry real structure. Don’t add drawing or decorating as study time. |

The map adds one thing the other methods lack: it shows where an idea sits in the course. That helps students pick what to review and see links between units, which suits a recall-first design.

## How high school students study

Most students reread, cram and trust how familiar material feels; few use self-testing as a way to learn.

- **Rereading is the default.** Most college students surveyed repeatedly reread notes or the textbook, and relatively few self-test ([Karpicke, Butler & Roediger, 2009](https://pubmed.ncbi.nlm.nih.gov/19358016/)). About 90% reported some self-testing, but only 18% did it because it helps learning; about 70% used it to check what they knew. 65% to 80% said nobody taught them how to study ([Bjork, Dunlosky & Kornell, 2013](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/RBjork_Dunlosky_Kornell_2012.pdf)). These are university samples; teens are unlikely to do better.
- **Students misjudge what works.** In one study 90% did better with spaced study, yet 72% said massed study worked better. 75% chose blocked practice over mixed practice (same review). Students also felt they learned more from studying than from recalling ([Blunt & Karpicke, 2014](https://andymatuschak.org/prompts/Blunt2014.pdf)). So the app should make the better method the default, not a choice.
- **A short plan before a test helps.** College students who spent about 15 minutes, 7 to 10 days before each exam, planning which resources to use and why, ended about one third of a letter grade higher ([Association for Psychological Science on Chen et al., 2017](https://www.psychologicalscience.org/news/releases/thinking-strategically-about-study-resources-boosts-students-final-grades.html)). High school students who wrote if-then plans for obstacles completed over 60% more PSAT practice questions (about 140 vs 84) ([Duckworth et al., 2011](https://www.socmot.uni-konstanz.de/sites/default/files/duckworth_self-regulation_11.pdf)).
- **BC has no provincial exams in these courses.** The graduation assessments are Grade 10 Numeracy and Grade 10 and 12 Literacy ([BC graduation requirements](https://www2.gov.bc.ca/gov/content/education-training/k-12/administration/legislation-policy/public-schools/graduation-requirements)). The Numeracy Assessment is online, with problem situations and a written response, and draws on math from K to 10 ([BC curriculum site](https://curriculum.gov.bc.ca/provincial/grade-10-numeracy-assessment)). So for Chemistry, Physics and Pre-calculus, students prepare for school unit tests and finals, whose dates only the student or teacher knows.
- **Phones are restricted at school, used at home.** BC boards must restrict personal devices at school, with room for instructional use ([BC Ministry of Education](https://www2.gov.bc.ca/gov/content/education-training/k-12/administration/legislation-policy/public-schools/personal-digital-device-restrictions-in-schools)). 37% of Canadian youth exceeded the 2-hour recreational screen guideline in both 2019 and 2023 ([Statistics Canada, 2026](https://www150.statcan.gc.ca/n1/daily-quotidien/260319/dq260319b-eng.htm)). Study on a phone will mostly happen after school, in short sessions next to other apps, so a session must be quick to start and finish.

## What other study apps do well or miss

Flashcard apps schedule well but trust self-ratings; mind-map apps make maps to look at but rarely test recall. Mind Map Study can sit between them. Descriptions come from each product’s own help pages, not hands-on testing.

| App | Does well | Misses for this use |
| --- | --- | --- |
| [Anki](https://docs.ankiweb.net/deck-options.html?highlight=fsrs) | FSRS scheduler aims at a chosen recall rate (default 90%). Clear Again / Hard / Good / Easy buttons. | Self-rated only; no curriculum content; setup is heavy for teens. |
| [Quizlet Learn](https://help.quizlet.com/hc/en-au/articles/360030841732-Studying-on-Quizlet) | Adaptive rounds that get harder, with typed answers built in. | Free users get a limited number of Learn rounds per set; sets vary in quality; no map of the course. |
| [Brainscape](https://www.brainscape.com/academy/confidence-based-repetition-definition) | Simple 1 to 5 confidence scale drives when a card returns. | Scheduling rests entirely on confidence, which students overrate. |
| [NotebookLM / Gemini mind maps](https://support.google.com/notebooklm/answer/16212283?hl=en) | Builds a map from the student’s own sources; tap a node to ask questions. | The help page lists viewing, asking and regenerating, not editing or recall, so the student studies a given map. |

What Mind Map Study already has that these lack: BC-matched content in English and Chinese, a map tied to each card’s review record, formula sheets with diagrams, and no account. The gap to close is the one Quizlet covers and the others miss: asking the student to produce an answer before showing it, every session.

## Feature ideas, ranked

Ranked by expected learning gain first, then by fit with the static, account-free app. Sizes are rough: small is a few days, medium about a week or two, large is mostly new content that needs a teacher’s check.

| # | Feature | Research behind it | Size |
| --- | --- | --- | --- |
| 1 | **Today session with relearning:** one button builds about 15 cards (due, then missed, then up to 5 new from the current unit), mixed across topics. A missed card comes back 3 to 5 cards later until answered once. | Spacing and practice testing (high utility); successive relearning; interleaving. | Small to medium. Reuses `practice()` and `reviewQueue`; adds a session queue. |
| 2 | **Type first, then check key ideas:** a short answer box before Reveal. After Reveal, the model answer shows as 2 to 4 key ideas the student ticks against what they wrote, then they rate. | Writing out answers improves recall and self-scoring; overconfidence drops cards too early. | Small for the box. Medium for key ideas: a first version can split the answer by sentence; hand-written key ideas per card come later. |
| 3 | **Blank-map recall:** pick a unit, see only the centre and empty branches, type or list every topic and key point you remember for 3 minutes, then reveal the real map and tap the nodes you got. Missed nodes join Today. | Maps drawn from memory work as retrieval; constructing beats studying a map. | Medium. New mode in `map.js`; student self-matches, so no fuzzy text matching. |
| 4 | **Honest progress levels:** Not started, Learning, Developing, Mastered, from saved review records (for example, Mastered = a success on a return at least 7 days after the first). Show confidence vs result side by side. | Students judge learning by familiarity; delayed checks are more accurate. | Small to medium. Data already saved in review records. |
| 5 | **Test plan:** the student enters a test date and units. The app spreads Today sessions over the days left, and asks three short questions: what’s on the test, which app parts they’ll use, and an if-then plan for their biggest obstacle. | Exam-planning prompt (+1/3 letter grade); if-then plans (+60% practice in high school). | Small to medium. Stored locally beside progress. |
| 6 | **Checked questions in every course,** starting with 1 or 2 per calculation card, with a worked solution after the attempt and a confidence tap before. | Quizzing g = 0.50; confident errors are corrected best after feedback. | Large, mostly content. Fix exact-match exam grading first. |
| 7 | **Which method? sets** for Math, Physics and Chemistry: mixed problems from several units where the student first picks the equation or method, then solves. | Interleaved math practice (62 vs 38 in a Grade 7 trial). | Medium. Choice questions are quick to write per unit. |
| 8 | **Why does this link? prompts:** extend Chemistry 11’s cross-links to other courses and ask students to explain the connection before seeing it. | Self-explanation (g = 0.55); maps show structure that flashcards hide. | Medium to large, mostly content. |
| 9 | **Install on a phone and work offline** (manifest and service worker). | Practical: sessions happen in short gaps at home; safer saved progress on iPhone. | Small to medium. |
| 10 | **Numeracy-style situations for Math 10:** a short real-world scenario with several linked questions and one written explanation. | Matches the format of the Grade 10 Numeracy Assessment, a graduation requirement. | Medium, content. Lower priority than the course core. |

Ideas 1, 2 and 3 work together: the map shows the student what to rebuild, Today brings back what they missed, and typed answers make the ratings honest.

## Ideas to avoid

These sound helpful but the research points away from them, or they cost a lot for little learning.

- **Auto-made maps students only look at,** such as AI maps from notes. Studying a given map is the weaker use, and mapping before recall added nothing in O’Day and Karpicke (2021).
- **A free-form drawing editor as the main study tool.** It is a large build, and the time goes into layout rather than recall. Map-making helps when it is done from memory, which idea 3 covers with far less code.
- **Colour, images and decorating as study time.** Imagery for text learning rated low utility, and the mind-map group in Farrand et al. reported lower motivation.
- **“Visual learner” or learning-style modes.** A major review found no adequate evidence for matching teaching to learning styles ([Pashler et al., 2008](https://pubmed.ncbi.nlm.nih.gov/26162104/)).
- **Mastery from self-ratings alone,** as in confidence-only scheduling. Students overrate what they know, so a 100% ring after self-ratings misleads.
- **Reread or highlight modes.** Both rated low utility, and they are what students already do.
- **Long blocked sets of one topic** as the main practice. Students prefer them, but mixed practice teaches them to choose a method.
- **Accounts, cloud sync or AI tutors now.** They add cost and privacy work for minors, and none is needed for ideas 1 to 5.

## Recommended build order

The research supports the Today session as the first build, with two changes: missed cards come back within the session until answered, and typed answers are checked against key ideas, not just shown.

1. **Today session with type first** (ideas 1 and 2), with 3 or 4 browser tests for the practice dialog and saving. Every other idea feeds into it.
2. **Honest progress levels** (idea 4), so students and teachers see what has lasted a week, not what felt familiar.
3. **Blank-map recall** (idea 3), the one feature that turns the mind map itself into retrieval practice.
4. **Test plan** (idea 5), because BC students study for school tests on dates only they know.
5. **Fix exam grading, then checked questions and Which method? sets** (ideas 6 and 7), course by course, each after a teacher’s check.
6. **Install and offline** (idea 9), any time; it is independent.
7. **Link prompts and numeracy situations** (ideas 8 and 10), as content work alongside teacher review.

Decided for Today (December 21, 2026): 15 cards a set (about 10 minutes) and 5 new cards a day. Idea 4 is built in `levels.js` (December 26, 2026): Mastered needs a success on a due review day at least 7 days after the first success, with no miss since; ratings are still the student’s own. Ideas 1 and 2 are built in `today.js` (first version: key ideas are the model answer split by sentence; the browser tests are still to come). After Today ships, the student pilot plan in [learning-research.md](learning-research.md) (a 7-day delayed test without hints) is the right way to check whether any of this helps.

## Sources

- [Schroeder, Nesbit, Anguiano & Adesope: Studying and constructing concept maps, meta-analysis summary](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/10/CHU_KR-19_ENG_Schroeder-2_2017.pdf)
- [Karpicke & Blunt (2011), Science: retrieval practice vs concept mapping](https://pubmed.ncbi.nlm.nih.gov/21252317/)
- [Blunt & Karpicke (2014): retrieval-based concept mapping](https://andymatuschak.org/prompts/Blunt2014.pdf)
- [O’Day & Karpicke (2021): combining retrieval practice and concept mapping](https://learninglab.psych.purdue.edu/downloads/2021/2021_ODay_Karpicke_JEDP.pdf)
- [Farrand, Hussain & Hennessy (2002): the mind map study technique](https://www.Gwern.net/doc/psychology/spaced-repetition/2002-farrand.pdf)
- [Dunlosky: Strengthening the student toolbox (ratings of 10 techniques)](https://pepper-tmp.oise.utoronto.ca/data/note/221966/Dunlosky_SciAmMind.pdf)
- [Yang et al. (2021): testing boosts classroom learning](https://scholars.hkbu.edu.hk/en/publications/testing-quizzing-boosts-classroom-learning-a-systematic-and-meta-/)
- [Dunlosky, Greve, Badali, Wissman & Rawson: successive relearning teaching guide](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- [WWC review of Rohrer, Dedrick, Hartwig & Cheung (2020): interleaved math](https://ies.ed.gov/ncee/wwc/Study/88770)
- [Bisra et al. (2018): self-explanation meta-analysis summary](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/09/CHU-KR-25_ENG_Bisra_2018_Selbsterklaerungen.pdf)
- [Metcalfe & Finn (2011): hypercorrection of high-confidence errors](https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415)
- [Karpicke, Butler & Roediger (2009): do students practise retrieval?](https://pubmed.ncbi.nlm.nih.gov/19358016/)
- [Bjork, Dunlosky & Kornell (2013): self-regulated learning, beliefs and illusions](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/RBjork_Dunlosky_Kornell_2012.pdf)
- [APS on Chen et al. (2017): strategic resource use before exams](https://www.psychologicalscience.org/news/releases/thinking-strategically-about-study-resources-boosts-students-final-grades.html)
- [Duckworth et al. (2011): mental contrasting with implementation intentions in high school](https://www.socmot.uni-konstanz.de/sites/default/files/duckworth_self-regulation_11.pdf)
- [Pashler et al. (2008): learning styles, concepts and evidence](https://pubmed.ncbi.nlm.nih.gov/26162104/)
- [BC graduation requirements](https://www2.gov.bc.ca/gov/content/education-training/k-12/administration/legislation-policy/public-schools/graduation-requirements)
- [BC Grade 10 Numeracy Assessment](https://curriculum.gov.bc.ca/provincial/grade-10-numeracy-assessment)
- [BC personal digital device restrictions in schools](https://www2.gov.bc.ca/gov/content/education-training/k-12/administration/legislation-policy/public-schools/personal-digital-device-restrictions-in-schools)
- [Statistics Canada (2026): youth screen time and well-being](https://www150.statcan.gc.ca/n1/daily-quotidien/260319/dq260319b-eng.htm)
- [Anki deck options (FSRS)](https://docs.ankiweb.net/deck-options.html?highlight=fsrs), [Quizlet: studying on Quizlet](https://help.quizlet.com/hc/en-au/articles/360030841732-Studying-on-Quizlet), [Brainscape: confidence-based repetition](https://www.brainscape.com/academy/confidence-based-repetition-definition), [Google: mind maps in NotebookLM](https://support.google.com/notebooklm/answer/16212283?hl=en)

Some findings above were read from summaries or abstracts, not full papers; those links say so in their names.
