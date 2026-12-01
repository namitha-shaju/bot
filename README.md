# QueueLess — Hospital Queue Management Demo

A responsive, static hospital queue-management website with department browsing, fictional doctor profiles, a frontend booking/login demo, and **Queenie**, a rule-based offline chatbot.

## Features
- Browse 28 hospital departments and sample doctor information
- Responsive layout for desktop and mobile
- Offline chatbot powered by local data and rule-based matching
- Local department images and illustrated doctor portraits
- No backend, API key, or build step required

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser. (Using VS Code Live Server is also recommended.)

## Publish on GitHub Pages
1. Create a GitHub repository (for example, `QueueLess`).
2. Upload the files and folders from this project to the repository root. **Do not upload the ZIP itself as the site's only file.**
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish; the URL will appear in the Pages settings.

## Demo limitations and data notice
- Doctor names, qualifications, experience, biographies, and portraits are fictional demonstration data.
- Login, signup, booking, and token features are frontend demonstrations and do not create real accounts, appointments, or tokens.
- No live hospital data, availability, queue position, or waiting times are connected.
- Queenie is a local rule-based assistant, not a live AI model; it cannot diagnose or prescribe.

## Project files
- `index.html` — main page
- `style.css` — styling and responsive rules
- `script.js` — department, profile, and demo interactions
- `chatbot.js` — offline Queenie assistant
- `assets/` — local images and SVG artwork
