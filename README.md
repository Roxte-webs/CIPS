# Greenfield Academy — Private School Website Demo

A responsive, animated school website prototype with a browser-based admin content panel.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or serve the folder with any static web server.
3. Visit `admin.html` for the admin panel.

## Temporary demo admin login
- Username: `admin2026`
- Password: `admin@2026`

## Included
- Public school homepage with responsive navigation.
- Hero visuals, animated floating cards, reveal-on-scroll sections and hover effects.
- About, values, academics, campus gallery, news, admissions enquiry form and contact sections.
- Admin login screen.
- Admin overview dashboard.
- Edit school name, hero introduction, phone, email and address.
- Add/delete news posts.
- Review and clear admission enquiries.
- Restore default demo content.
- Export saved content/news/enquiries to JSON.
- Browser localStorage persistence.

## Important demo limitations
This is a front-end demonstration, not a production school ERP or secure CMS:
- The temporary username/password are visible in `admin.js`. Anyone inspecting the source can discover them.
- Login is only a client-side demo gate; it is not secure authentication.
- Content and enquiry data are stored in the current browser only. They are not shared across devices and can be cleared by browser data cleanup.
- The enquiry form does not send email or contact the school.
- Admin edits currently save content/news locally; the public homepage starter content is a visual template. Production deployment requires wiring the saved data into a shared backend and rendering every managed field from it.
- External Google Fonts and Unsplash images require internet access.

## Before real school use
Implement server-side authentication, password hashing, role-based access, database-backed CMS, secure file storage, HTTPS, backups, audit logs, rate limiting, validation, consent/privacy workflows and tested payment integrations. Change the demo credentials and never ship secrets in frontend JavaScript.
