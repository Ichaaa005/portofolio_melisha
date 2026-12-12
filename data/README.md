# Central Portfolio Data

This folder is the single source for the content that is edited in files. The
public site imports these files through `data/index.ts`; do not duplicate the
same text inside page or component files.

## What is static vs database-managed

- `personal.ts`, `about.ts`, `education.ts`, `experience.ts`,
  `certificates.ts`, and `social-links.ts` are static files. Edit them directly.
- `projects.ts` and `skills.ts` are fallback/placeholder files. Projects and
  skills also live in Prisma, which is used by `/admin` and the existing
  database actions.
- When the database has published projects/skills, the public pages use the
  database records and hide placeholder entries. When the database is empty,
  the static placeholder entries are shown so the layout can be inspected.
- Adding a project or skill in `/admin` updates the public pages immediately.
  Adding a non-placeholder entry to `projects.ts` or `skills.ts` also updates
  the public pages when it is not already in the database.

The Prisma schema, migrations, admin pages, and existing records are kept.
Do not delete models, migrations, or rows unless you intentionally want to.

## Files

### `personal.ts`

Edit:

- `fullName` — full name used in the header, hero, footer, and metadata.
- `nickname` — short name used in accents or small labels.
- `title` — professional title, for example "Web Developer".
- `profileImage` — image path under `public/`, for example
  `/images/profile/me.jpg`.
- `email` — your contact email. Leave empty to hide it and use the form.
- `location` — city/country. Leave empty to hide it.
- `availability` — short status shown in the hero.

### `about.ts`

Edit:

- `introduction` — short hero paragraph.
- `biography` — longer About section text.
- `interests` — list of personal/professional interests.
- `goals` — list of professional goals.
- `values` — three short design/working values shown in About.

### `education.ts`

Each entry needs:

- `institution`, `degree`, `studyProgram`
- `startYear`, `graduationYear` (strings; use `"—"` or empty if unknown)
- `description`
- `isPlaceholder` — set to `true` only for a temporary example entry.

Add or remove objects in the `education` array. The timeline updates
automatically.

### `experience.ts`

Each entry needs:

- `organization`, `position`, `period`
- `responsibilities` — array of strings
- `isPlaceholder` — set to `true` only for a temporary example entry.

Add or remove objects in the `experience` array. The timeline updates
automatically.

### `skills.ts`

Each entry needs:

- `name`
- `level` — 1 to 5
- `category` — for example "Bahasa Pemrograman", "Framework", "Tools",
  "Skill Profesional", or "Placeholder"

The public skills page also reads Prisma. A static entry with
`isPlaceholder: true` is hidden when the database has skills. Add a new object
to the `skills` array to add a static skill.

### `projects.ts`

Each entry needs:

- `title`, `slug` (URL-friendly, unique), `summary`
- `description` — longer text used on a project detail page
- `imageUrl` — optional image path or URL; null uses a typographic fallback
- `technologies` — array of tag strings
- `githubUrl`, `liveUrl` — optional URLs
- `featured` — shows the project first in the ordering
- `date` — optional display date
- `isPlaceholder` — set to `true` only for a temporary example entry.

The public project page also reads Prisma. A static entry with
`isPlaceholder: true` is hidden when the database has published projects. Add
a new object to the `projects` array to add a static project.

### `certificates.ts`

Each entry needs:

- `title`, `issuer`, `issueDate`
- `imageUrl` — optional certificate preview path/URL
- `credentialUrl` — optional verification link
- `isPlaceholder` — set to `true` only for a temporary example entry.

Add or remove objects in the `certificates` array. The gallery updates
automatically.

### `social-links.ts`

Add or edit entries with:

- `platform` — `github`, `linkedin`, `instagram`, `website`, or `email`
- `label` — visible label
- `href` — full URL. Leave `href` empty to hide the link.

Only non-empty links are rendered. Add a new platform/object when needed.

### `index.ts`

`index.ts` re-exports the content and provides the server-only helpers:

- `getProjects()` — merges static fallback projects with published Prisma
  projects, removes duplicates by slug, and puts featured projects first.
- `getSkillsList()` — merges static fallback skills with Prisma skills,
  removes duplicates by name, and groups them by category in the UI.
- `getProjectBySlug(slug)` — used by the project detail page.

Import from `@/data` in server components and pages. Client components should
receive serialized props instead of importing this module.

## Image assets

Put images under:

```text
public/images/profile/me.jpg
public/images/projects/...
public/images/certificates/...
public/images/general/...
```

Then reference the path from the relevant data file, for example:

```ts
imageUrl: "/images/projects/my-project.jpg"
```

Do not reference paths with a leading `public/` in the data file; the app
serves files from `public` at the root.

If a profile image is missing, the hero shows a graceful monogram/heart
placeholder instead of breaking. Add your photo at
`public/images/profile/me.jpg` and keep the path in `personal.ts`.

For project/certificate images, the same fallback behavior applies: missing
images use a designed placeholder. Use descriptive filenames and keep image
files under the matching folder.

## How the UI consumes the data

- `app/page.tsx` imports `personal`, `about`, `education`, `experience`,
  `certificates`, `socialLinks`, and the `getProjects`/`getSkillsList` helpers.
- `app/projects/page.tsx` and `app/skills/page.tsx` use the same helpers.
- `app/contact/page.tsx` uses `personal` and `socialLinks`.
- Components render props; they do not own portfolio content.

After changing data files, restart the dev server if a change does not appear.
Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before inspecting
the result.