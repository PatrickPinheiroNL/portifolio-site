# Patrick Freitas Pinheiro — Portfolio

Personal portfolio of **Patrick Freitas Pinheiro**, computer engineer
focused on DevOps and cloud: Linux, networking, Terraform, CI/CD, AWS, Azure,
Docker and Python.

Built with **React + TypeScript + Tailwind CSS**, bundled by Vite.

---

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server at http://localhost:5173
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Dev server with hot module replacement        |
| `npm run build`     | Type-check (`tsc -b`) then build to `dist/`   |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | Type-check only, no emit                      |

---

## Project structure

```
src/
├── App.tsx                 # Page composition (section order)
├── main.tsx                # React entry point
├── index.css               # Tailwind layers, color variables (light/dark)
│
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # Hero, About, Skills, Contact, ContactForm
│   └── ui/                 # Container, SectionHeader, ToolIcon (logos)
│
├── data/                   # All editable content lives here
│   ├── profile.ts          # Name, links, nav, toolbox, bio, education, certifications
│   └── skills.ts           # Skill areas: tools + one-line summary
│
├── lib/utils.ts            # `cn` class-name helper
└── types/index.ts          # Shared types
```

### Editing content

Content is separated from presentation. Edit `src/data/` — no component
changes needed.

- **Name, email, links, toolbox, bio, education, certifications** → `src/data/profile.ts`
- **Skills** → `src/data/skills.ts`

Colors live in `tailwind.config.js` (`sky`, `ink`, `muted`, `accent`).
Tool logos come from the [devicon](https://devicon.dev) package and are mapped
in `src/components/ui/ToolIcon.tsx`.

---

## Notes

- **Contact form** — validates client-side, then POSTs to
  [Web3Forms](https://web3forms.com), which relays the message to your inbox.
  This keeps the site fully static (no backend to host).

  **Setup — one step:** go to <https://web3forms.com>, enter the address in
  `profile.email`, and the access key arrives by email in seconds (no account
  needed). Paste it into `contactForm.accessKey` in `src/data/profile.ts`:

  ```ts
  export const contactForm: { accessKey: string } = {
    accessKey: 'paste-your-access-key-here',
  }
  ```

  Then rebuild and redeploy. Free tier covers 250 messages/month.

  The key is **public and write-only** — it can only send mail to the address it
  was created for, so committing it and shipping it in the bundle is safe and
  expected. While it is left empty the form falls back to opening the visitor's
  email client (`mailto:`).

  Spam is filtered by a hidden honeypot field; Web3Forms adds its own filtering
  on top.

---

## Accessibility & quality

- Single `<h1>`, ordered heading outline, landmark elements, skip-to-content link
- Full keyboard navigation with visible focus rings (`.focus-ring`)
- Labelled form fields with error messaging
- Honors `prefers-reduced-motion`
- No horizontal overflow from 320px upward

---

## Deploy

The build output is a static `dist/` folder — deploy it to Vercel, Netlify,
GitHub Pages or any static host.

```bash
npm run build
```
