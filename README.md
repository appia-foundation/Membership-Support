# Appia Foundation: Membership Support Guidelines

> **Status: DRAFT, 19 December 2026.** Not yet reviewed by the Appia Foundation Executive Director, Linux Foundation membership operations or the Steering Committee.

Practical guidance for everyone involved in bringing a new member into the Appia Foundation: how an enquiry becomes an onboarded member, who owns each step, and the standard emails to use along the way.

Content is written as a Docusaurus site, following the structure of the [SWI Guidance](https://github.com/Green-Software-Foundation/SWI-guide) repository.

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Home page: hero and cards linking to each stage |
| `docs/getting-started.md` | Process at a glance and the ground rules |
| `docs/process/` | The end-to-end process, one page per stage, plus roles and responsibilities |
| `docs/emails/` | Boilerplate emails with To/Cc rules |
| `docs/reference/` | Membership levels and fees, FAQ, tracker fields, links |

Each `docs/` folder has a `_category_.json` that sets its sidebar label and order; pages use `sidebar_position` front matter.

## Working locally

```bash
npm install
npm start       # local preview at http://localhost:3000/Membership-Support/
npm run build   # static output in build/
```

The site is built with Docusaurus 3. Broken internal links fail the build.

## Publishing

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. In the repository settings, under Pages, set the source to **GitHub Actions**. The site is then at https://appia-foundation.github.io/Membership-Support/.

## Look and feel

The structure follows the OpenSTX documentation site (dark mode by default, gradient hero, card grid, structured footer, a draft banner on every page). Branding follows appiafoundation.org: the white horizontal Appia logo in the header, a "Become a Member" button, and the Joint Development Foundation line in the footer.

All colours are set in one block at the top of `src/css/custom.css`. The official Appia logo files and the brand colours (sampled from them) are in `static/img/` and the top of `src/css/custom.css`.

The draft banner is added by `src/theme/DocItem/Content/index.js`. Delete that file's banner when the guide is approved.

## Conventions

- British English and UK date formats (for example, 19 December 2026).
- Placeholders are written in [square brackets] and must be replaced before an email is sent.
- Anything marked **[TO CONFIRM]** is an assumption that needs a decision or a check before this guide is treated as final.
- Do not add the names or contact details of prospective or current member representatives to these pages.

## Page conventions

- The process is defined once, in `src/data/stages.js` (stages, steps, owners, emails). The home page explorer, the process overview board, the panel at the top of each stage page (`<QuickGuide stage="enquiry" />`) and the role tables (`<RoleSteps role="ed" />`) all read from it. Change a step there and every page updates. Detail that is not a step goes in `<details>` blocks on the stage page.
- `docs/executive-director.md` is the ED roles and responsibilities page. Owners are shown with role badges (`<span className="role role--ed">ED</span>`, also `role--pm`, `role--pmo`, `role--chair`, `role--org`).
- Role names are ED, PM (Linux Foundation programme manager for Appia) and PMO (Linux Foundation membership operations).
- Each email template is a heading, a From/To line and a `<details>` block starting with the Subject line. The Copy buttons are added automatically.
- Anything not agreed is marked **TO CONFIRM** and listed in `docs/reference/open-questions.md`. Update both together.
