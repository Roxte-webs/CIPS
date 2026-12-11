# Greenfield Academy — React + TypeScript Website Demo

A responsive private-school website demo converted from the original static HTML prototype into a Vite + React + TypeScript application. It includes the requested Aurora Background, Liquid Glass Button and Metal Button components, Tailwind CSS, Framer Motion and a shadcn-compatible component layout.

## Stack and structure

- Vite + React + TypeScript
- Tailwind CSS 3
- shadcn-compatible `src/components/ui/` structure
- `src/lib/utils.ts` with the standard `cn()` utility
- Framer Motion animations and Lucide React icons

```text
src/
  components/ui/
    aurora-background.tsx
    liquid-glass-button.tsx
    demo.tsx
  lib/utils.ts
  App.tsx
  index.css
  main.tsx
```

Styles are imported from `src/index.css`. Tailwind scans `index.html` and `src/**/*.{js,ts,jsx,tsx}`.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Admin demo login

- Username: `admin2026`
- Password: `admin@2026`

Open **Admin login** in the footer. The admin panel can edit the school name, announcement, hero text, address, phone, email and news cards. Changes persist in the current browser using `localStorage` and update the public website.

## Important demo limitations

This is a front-end demonstration. The temporary credentials are included in client-side code and are NOT secure. Website changes are stored only in the current browser; they are not shared with other devices. The enquiry form displays a local confirmation but does not send data to the school. Do not deploy this as a production school portal without a backend.

For production, add server-side authentication, password hashing, role-based access, a shared database/CMS, validated enquiry API, secure file storage, HTTPS, backups, audit logs, rate limiting and privacy/consent workflows.

## shadcn CLI setup (optional)

The project already follows the standard shadcn component convention (`src/components/ui`) and has the `cn()` utility. To initialize shadcn components in a fresh compatible project, run:

```bash
npx shadcn@latest init
```

When prompted, use `src/components` for components, `src/components/ui` for UI primitives, `src/lib/utils.ts` for utilities, and `src/index.css` for global styles. Keeping reusable primitives in `components/ui` makes imports predictable and allows future shadcn components to be added without restructuring the app.
