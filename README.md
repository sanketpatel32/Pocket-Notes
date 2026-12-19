# Pocket Notes

Organize notes into color-coded groups in one browser. Choose **Create group**, give it a name and select the new group. Press Enter or use **Save note** to save. Shift+Enter inserts a line break.

## Where notes live

Notes are stored as plain text in local storage for the current browser profile and origin. There is no account, encryption or cross-device sync. Changing the port, domain or protocol opens a different set of notes. Clearing site data deletes saved notes.

Switching groups keeps each draft in memory until you save or reload. If a write fails, copy the draft before closing the tab. If a saved list cannot be read, the app leaves it untouched. Back up the original site data before trying to repair it. The group list uses the key **Notes**, and each group ID holds its own list of notes.

## Run locally

Use Node.js 24 and npm. Run the following commands from this directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify a change, run `npm test`, `npm run lint` and `npm run build`. Use `npm run preview` to check the production bundle. The preview normally uses a different port from the development server.
