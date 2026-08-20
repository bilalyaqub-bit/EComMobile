# DrawGym - Timed Reference-Drawing Practice

A gesture-drawing practice app in the spirit of ArtWorkout: pick a set of reference
images, choose how long each one stays on screen, and DrawGym runs the clock while
you draw. Everything runs client-side in the browser - your imported reference
photos never leave your device.

## Features

- **Timed practice sessions** - pick a duration per image (15s to 10m) and how many
  images to draw, then let the timer run the session for you.
- **Your own image sets** - import photos from your device and organize them into
  named collections, stored locally via IndexedDB.
- **Built-in starter pack** - a procedurally generated "Basic Forms" still-life set
  so you can start practicing immediately, no imports required.
- **Session controls** - pause/resume, skip forward/back, and keyboard shortcuts
  (space to pause, arrow keys to navigate, Esc to end the session).
- **Study aids** - grayscale and mirror toggles, shuffle and loop options.
- **History & streaks** - every session is logged locally so you can track total
  time practiced, images drawn, and your daily streak.

## Project Structure

```
EComMobile/
├── frontend/              # DrawGym React app (this is what you run)
│   └── src/
│       ├── components/    # Navbar, ImageStage, TimerRing
│       ├── hooks/         # useTimer
│       ├── lib/           # IndexedDB/localStorage persistence, demo pack, formatting
│       └── pages/         # Home, Setup, Session, Summary, Library, History
├── backend/                # Legacy Node/Express stub (not required to run DrawGym)
├── docs/                   # Legacy docs from an earlier project scope
└── docker-compose.yml
```

## Tech Stack

- React 18 + React Router
- Tailwind CSS
- IndexedDB (image storage) and localStorage (history/settings) - no backend
  or account system required

## Getting Started

```bash
cd frontend
npm install
npm start
```

Then open http://localhost:3000, hit **Start a session**, and try the built-in
starter pack. To practice with your own reference photos, go to **Library** and
import a folder of images.

### Production build

```bash
cd frontend
npm run build
```

## Notes

The `backend/` and `docker-compose.yml` in this repo are leftovers from an earlier
e-commerce project scaffold and are unrelated to DrawGym - the app is fully
self-contained in `frontend/` and needs no server.

## License

MIT License - See LICENSE file for details
