# Feedback: report a problem or suggest an improvement

**Status:** proposal, December 18, 2026. Nothing is built yet. It can ship with the next deployment once Netlify deploys resume.

## Goal

Let anyone who uses the app (students, teachers, parents and other users) report a wrong card, an odd translation, a broken feature or an idea in under a minute, and give the reviewer enough context to find and fix it. Teachers can use the same form for curriculum comments, which feeds the review every course still needs ([curriculum audit](curriculum-audit.md)).

**Not goals:** accounts, replies inside the app, a public bug list, or any storage of reports inside the app.

## Who sends feedback

| Who | Typical report | Contact |
|---|---|---|
| Student | Wrong answer on a card, confusing wording, a bug | Never asked |
| Teacher | Curriculum comment, missing topic, wrong term | Optional email, so the owner can follow up |
| Parent or other user | Bug, translation, suggestion | Never asked |

The app does not know who is using it, so the person chooses. The choice is optional and defaults to *Prefer not to say*. Students are minors, so a contact field appears only for teachers.

## What the person sees

A **Report a problem** button in five places:

| Place | Item filled in |
|---|---|
| Topics List → card details | card ID, for example `ambiguous-case` |
| Recall card, after the answer is shown | card ID |
| Each formula on the Formulas tab | formula ID |
| Each diagram | diagram ID |
| App header (or Recall Mode) | none: a general report |

It opens the shared `#practice` dialog with:

1. **I am a…** (optional): Student · Teacher · Parent · Other · Prefer not to say.
2. **Type:** Wrong or unclear content · Translation · Something is broken · Suggestion · Curriculum comment.
3. **What's wrong?** A text box, up to 500 characters.
4. **Contact email (optional):** shown only when *Teacher* is chosen, for a reply about a curriculum comment.
5. **What will be sent:** a read-only summary of the details below, so the person sees everything that leaves the app.
6. A reminder: *Do not include your name or other personal information in the description.*
7. **Open the form to send** (opens the form in a new tab with everything filled in) and **Copy report** (copies the same text, for a teacher or any other channel).

The person presses **Submit** on the form page; nothing is sent until then. The dialog and its labels follow the app language; anyone may write in English or Chinese.

## What is collected

| Field | Example | Source |
|---|---|---|
| Role | Teacher | person (optional) |
| Type | Translation | person |
| Description | 两解情形 is not the term our class uses | person |
| Contact | a teacher's email | person, teachers only (optional) |
| Course | `precalc11` | `COURSE_DATA.id` |
| Item | `card:ambiguous-case` | where the button was pressed |
| Language | `zh-Hans` | `i18n.js` |
| Tab | `list` | current tab |
| App version | `264f6c8d40` | the build's `?v=` stamp on `app.js` (`dev` locally) |
| Browser | Chrome 131 on ChromeOS | user agent, shortened to browser and system |

**Personal information:** none from students, parents or other users: no name, email, school or progress. Ratings and review records are never included. The only personal field is a teacher's optional contact email. Google records the time of each response; the form must not collect email addresses automatically, because that would apply to students too.

## Where reports go

**Recommended: a Google Form opened with its fields filled in.** A Google Form accepts a link of the form `https://docs.google.com/forms/d/e/<form-id>/viewform?usp=pp_url&entry.<n>=<value>&…`, so the app needs no server. Responses land in a Google Sheet the owner can sort and filter.

- The form ID and the `entry` number of each field live in **one setting** (`feedback-config.js`). Switching to another destination, such as a school district's Microsoft Form with data stored in Canada, changes only that file.
- If no form is configured, the dialog shows only **Copy report**.
- Long text is cut so the link stays well under browser URL limits (about 2000 characters).
- Opening a link in a new tab needs no change to the site's headers.

**Not chosen:**
- Posting directly to the form from the app: the browser cannot confirm success, and the person would not see the real form.
- GitHub issues: students would need a GitHub account. The same form covers teachers, so no separate channel is needed.
- Email links: they put an address on the site and depend on each person's mail setup.
- Netlify Forms: uses the same credits that ran out, and ties reports to Netlify.
- An own server: too much to run at this stage.

## Code outline

- `feedback.js` (new, imported from `app.js`): pure functions `buildReport(context, input)` and `reportUrl(config, report)`, plus the dialog. Pure functions keep it testable in Node, like `progress-file.js`. The contact field is dropped from the report unless the role is Teacher.
- `feedback-config.js`: `{ formUrl, fields: { type: 'entry.…', … } }`, empty until the form exists.
- `index.html`: the header button; the other buttons are drawn by the views that show cards, formulas and diagrams.
- `locales/zh-Hans.js`: the dialog text and the four types.
- Nothing is written to `localStorage`.

## Tests

- **Node** (`tests/feedback.test.mjs`): every field is encoded; long text is cut; the link has no contact field unless the role is Teacher; role, type and version values are as expected; with no form configured there is no link; every string has a translation.
- **Browser checklist:** the button in all five places in both languages; the contact field appears only for Teacher; Escape and Back; the summary matches the link; Copy report; the form opens filled in; nothing changes in storage; 360 px layout.

## Setting up the form (owner)

1. Create a Google Form with ten short-answer or paragraph questions: Role, Type, Description, Contact, Course, Item, Language, Tab, Version, Browser. None is required except Type and Description.
2. In Settings, turn off email collection and sign-in. On a school Google Workspace account, also turn off *Restrict to users in your organization*, or students on other accounts cannot answer.
3. Use **Get pre-filled link**, fill each answer with a placeholder, and copy the link. It shows each question's `entry` number.
4. Give the link to the developer, who copies the form ID and `entry` numbers into `feedback-config.js`.
5. Link the form to a Google Sheet, and add a **Status** column (new, fixed, won't fix) for review.

## Review workflow

1. Every week or two, export the sheet as CSV.
2. Group reports by course and item; read Curriculum comments from teachers first, since they unblock classroom use. Each `card:` or `formula:` value points to one entry in `courses/<id>/`.
3. Fix content in English and Chinese, run `npm test`, commit and deploy.
4. Mark rows as fixed, and reply to teachers who left a contact email. Translation reports go into the open Chinese-terms question in each course's curriculum review.

## Risks

- **Spam or rude text:** Google Forms has no captcha. Volume should be small; the form can be closed or limited at any time.
- **Personal information typed into the description, or a student choosing Teacher to leave an email:** the reminder reduces it; delete such rows when reviewing.
- **Teachers' emails:** keep the sheet private to the owner and delete contact details once the comment is answered.
- **Data stored by Google in the US:** acceptable while nothing personal is collected. A school may prefer its own form; the setting makes that a small change.
- **Students outside a school account:** the form must accept answers without sign-in.

## Open questions

1. Whose account should own the form: a personal Google account or a school one?
2. Should the button appear on the recall card, or only after a session, to avoid distracting from recall?
3. Is a teacher's optional contact email worth the extra personal data, or should teachers who want a reply contact the owner another way?
