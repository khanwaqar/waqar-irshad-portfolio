# Portfolio / LinkedIn alignment audit

## Source and scope

Updated this portfolio using the LinkedIn PDF supplied by Muhammad Waqar Irshad and the stated goal of international/remote engineering opportunities. Existing project case studies provide additional portfolio context, but their results have not been independently verified.

The repository was clean before these edits. Deployment is triggered by pushes to `main` through `.github/workflows/main.yml`.

## Changes made

- Repositioned the hero, About text, skills order, services, and SEO around senior backend/full-stack engineering, PHP/Symfony, Laravel, and Python/Scrapy data extraction.
- Fixed `headerData.desciption` in the landing component: the typo prevented the existing introduction from appearing.
- Matched all five employer names, titles, and month-level dates to LinkedIn. Added Hybrid Mediaworks and contribution descriptions/bullets to experience cards.
- Changed experience cards from fixed heights to content-driven sizing so longer descriptions fit on mobile and desktop.
- Featured four LinkedIn-backed work summaries: Zimmo data quality, real-estate extraction, Laravel/Shopify integration, and Craft CMS development. Existing other project case studies remain accessible in the full project list.
- Subsequently added the owner-supplied Aabroo e-commerce project, its seven features/workflows, and https://aabroo.com.pk. Aabroo now occupies the fourth featured slot; the general Craft CMS summary remains in the full project list.
- Replaced the Zimmo case study's unsupported 87% accuracy / 60% manual-QA claims and ranking claim with the supplied contribution details. Labeled the Zimmo destination as a client website rather than a demo of internal tooling.
- Added Laravel, Scrapy, and REST APIs to the skills list, prioritized PHP/Symfony, and removed duplicate React. Skills without a dedicated logo now have a safe visual fallback.
- Added the five certification titles from LinkedIn alongside the existing course certificates.
- Matched the education name and degree wording to LinkedIn.
- Matched the displayed phone number to the LinkedIn PDF, changed location to Rawalpindi, Pakistan (UTC+5), and enabled email/telephone links.
- Added explicit international remote availability and moved experience/work ahead of education and certificates.
- Replaced outdated static metadata, including the incorrect History-degree reference and template-domain URLs. Added project-specific metadata, absolute social preview URLs, and actual project detail URLs in collection structured data.
- Hid demo/code buttons when no destination exists and added keyboard navigation to project cards.
- Adjusted the mobile hero to fit the introduction and contact button without fixed-height overflow.
- Repaired missing optional dependency entries in `package-lock.json` while installing the existing dependencies. Package versions in `package.json` were not changed.

## Content that needs owner confirmation

### Phone number

The supplied LinkedIn PDF lists `+923075717379`; the previous portfolio and bundled CV used `+923075817379`. The website now follows LinkedIn. Confirm which number is current before publishing.

### Existing downloadable CV

`src/assets/pdf/resume.pdf` is an older, separately maintained document. It still has the previous phone number, an eight-year summary, and no Hybrid Mediaworks entry. The existing Download CV link still serves that document. Replace it with an updated export to bring the downloadable document into sync as well.

### Project results outside LinkedIn

Existing case studies include claims not substantiated by the supplied LinkedIn PDF:

- NewsHub: 2.5× session duration.
- Finora: 120+ freelancers and $25K+ transactions in the first quarter.
- POS: approximately 40% faster checkout.
- Sales Deals: 10K+ deals daily.
- Other case studies also describe conversion, engagement, and performance improvements.

These existing project records were retained rather than assumed inaccurate. Confirm the figures, personal contribution, live status, and project architecture before relying on them in applications. The new work summaries do not add speculative architecture or impact figures.

Useful additions: the period covered by millions of property records, measured data-quality improvements, Vizz team size and leadership responsibilities, exact Shopify integration scope, and Craft CMS implementation details/screenshots.

## Verification

- `npm run build`: successful production build, including CRA's lint checks. Remaining lint warnings are unused imports/state/handlers belonging to the already-commented-out contact form. The toolchain also reports an outdated Browserslist database and a Node deprecation notice.
- Headless Chrome production smoke checks passed:
  - Desktop introduction, employer names, phone/email links, four featured work cards, and a single description meta tag.
  - Keyboard navigation from a work card to its detail page.
  - Zimmo, extraction, Laravel/Shopify, Craft CMS, and an existing NewsHub detail route.
  - Project search filtering for Craft CMS.
  - Mobile widths of 375px and 320px: no horizontal document overflow; hero buttons remain within the hero.
  - No uncaught browser runtime exceptions during these checks.
- External project destinations and certificate URLs were not independently validated.

## Editing guide

- `src/data/headerData.js`: headline, intro, main SEO, CV asset.
- `src/data/aboutData.js`: professional summary.
- `src/data/experienceData.js`: employment history and contributions.
- `src/data/projectsData.js`: work summaries, case studies, links, and metrics.
- `src/data/skillsData.js`, `servicesData.js`, `achievementData.js`: expertise and learning.
- `src/data/contactsData.js`: phone, email, location, and availability.
- `public/index.html`: fallback metadata for crawlers that do not execute JavaScript.

Local preview: `npm start`. Production verification: `npm run build`.
