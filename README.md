# GyanSetu – Website Starter

A responsive, multi-page frontend starter for the GyanSetu learning-network project.

## Included
- Responsive homepage and navigation
- Learn (Classes 1–12) overview
- Notes library sample catalogue with search
- School Connect overview
- Sample interactive quiz
- Study planner (browser local storage demo)
- Sample dashboard
- Login and registration interface previews
- About, privacy and terms starter pages
- 404 page and GitHub Pages support

## Important limitations
This repository is a **frontend starter**, not a finished production education platform.
- Login and registration forms are demonstrations only. They do not authenticate users.
- The notes library contains sample entries only. No real upload, moderation or download system is connected.
- Planner tasks are stored in the current browser only, not in a shared database.
- Dashboards display demo values, not real student analytics.
- Role permissions, school verification, secure file handling, AI services, notifications and database persistence are not implemented yet.

Do not enter real student information or passwords into the demo. Before collecting children's data, obtain appropriate adult, technical and legal privacy/safety review. Use private-by-default profiles and moderated school-approved interactions.

## Run locally
You can open `index.html` in a browser for a quick preview. For a local development server, install Node.js and use a simple static server, or use the VS Code Live Server extension.

## Publish free with GitHub Pages
1. Create a GitHub repository named `gyansetu`.
2. Upload all files and folders from this project to the repository root (not the ZIP file itself).
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. The URL will appear in Settings → Pages.

For a project repository, the address is usually `https://YOUR-USERNAME.github.io/gyansetu/`.

## Recommended next development stage
Connect a backend such as Supabase for real authentication, PostgreSQL data, protected storage and server-side authorization. Configure database Row Level Security (RLS) policies before enabling real student accounts. Never put a Supabase service-role key or other private secret in frontend code or a public GitHub repository.

## Official learning links
- NCERT textbooks: https://ncert.nic.in/textbook.php
- CBSE Academic: https://cbseacademic.nic.in/
- CISCE: https://cisce.org/
- DIKSHA: https://diksha.gov.in/
- ePathshala: https://epathshala.nic.in/

GyanSetu is an independent project and is not affiliated with or endorsed by these organizations.
