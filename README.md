# Mobile App UI — React + Vite

A production-ready mobile-first UI built with React 18, Vite 5, and React Router DOM v6. The app renders inside a centered mobile frame on desktop and spans full-screen on real mobile devices.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Routing | React Router DOM v6 |
| Styling | CSS Custom Properties |
| Font | Inter (Google Fonts) |

---

## Project Structure

```
mobile-app-ui/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── BottomNav.jsx / .css
│   │   ├── Button.jsx / .css
│   │   ├── Card.jsx / .css
│   │   ├── Header.jsx / .css
│   │   └── MobileFrame.jsx / .css
│   ├── pages/
│   │   ├── Home.jsx / .css
│   │   ├── Screen1.jsx / .css
│   │   ├── Screen2.jsx / .css
│   │   └── Screen3.jsx / .css
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Routes

| Path | Page | Description |
|---|---|---|
| `/` | Redirect | Redirects to `/home` |
| `/home` | Home | Dashboard overview |
| `/screen1` | Screen 1 | Stats & activity feed |
| `/screen2` | Screen 2 | Project management |
| `/screen3` | Screen 3 | Profile & settings |

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder.

### Preview production build locally

```bash
npm run preview
```

---

## GitHub Upload

```bash
# 1. Initialize a git repository
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "Initial commit: Mobile App UI"

# 4. Create a new repository on GitHub, then add the remote
git remote add origin https://github.com/<your-username>/<repo-name>.git

# 5. Push to GitHub
git branch -M main
git push -u origin main
```

---

## Vercel Deployment

### Option A — Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (follow the prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B — Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel auto-detects Vite — no extra configuration needed.
5. Click **Deploy**.

### Vercel Build Settings (if manual)

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## Environment Variables

No environment variables are required for the base project. To add them, create a `.env` file:

```env
VITE_API_URL=https://api.example.com
```

Access them in code via `import.meta.env.VITE_API_URL`.

---

RENDER DEPLOYMENT:

https://react-xd-assignment.onrender.com/screen1

## License

MIT
