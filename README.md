# Monalisa Patra — Portfolio Website

A modern, responsive personal portfolio built with **React**, **Vite**, and **Tailwind CSS** featuring a warm editorial light theme with a seamless midnight telemetry dark mode.

## Features

- **Editorial Light / Dark Theme Toggle** (saved in `localStorage`, respects system preference)
- **Interactive UI & IoT Demo Card** in the hero showcasing simulated MQTT telemetry, React Native equipment control toggles, and a profile config preview
- **Filterable Skills & Projects** (`All`, `IoT & Real-Time`, `Web`, `Mobile`, `Full-Stack`)
- **Project Case Study Modal** with full contributions, modules, tech stack, and keyboard/button navigation
- **Built-in Print-Ready Resume Viewer** with one-click **Print / Save as PDF**
- **Direct Contact Section** with copy-to-clipboard email and a pre-filled email composer

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Your Details

All personal details, projects, skills, experience, education, and social links live in one place:

- [`src/data/profile.js`](./src/data/profile.js)

To add your **public LinkedIn URL** and **GitHub URL**, update these lines in `src/data/profile.js`:

```js
linkedinUrl: 'https://www.linkedin.com/in/your-public-handle',
githubUrl: 'https://github.com/your-username',
```

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework Preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Click **Deploy**.
