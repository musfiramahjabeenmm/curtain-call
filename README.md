<div align="center">

# 🎭 Curtain Call

### A vintage photobooth in your browser

*Strike a pose.*

![React](https://img.shields.io/badge/React-5E0B15?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5E0B15?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5E0B15?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-5E0B15?logo=tailwindcss&logoColor=white)

[The experience](#-the-experience) · [Features](#-features) · [Getting started](#-getting-started) · [Roadmap](#%EF%B8%8F-roadmap)

</div>

---

## 🎬 The experience

### 1. The curtain rises
Red velvet parts and the booth welcomes you in.

<p align="center"><img src="docs/opening.pn" alt="Opening screen with red curtains and the Curtain Call title" width="800"></p

### 2. Choose your act
Two tickets, two ways to play: **Solo** or **Half & Half**.

<p align="center"><img src="docs/menu.png" alt="Menu with Solo and Half & Half tickets" width="800"></p>

### 3. Take home your strip
Four countdowns, four poses, then your strip slides out of the booth.

<p align="center"><img src="docs/strip.png" alt="Finished four-frame theatre ticket photo strip" width="300"></p>

## ✨ Features

- 📸 **Live booth:** four frames shot straight from your camera
- 🎞️ **Five filters:** Original, Noir, Sepia, Faded and Warm
- 🎟️ **Ticket strip:** stamped with row, show number, date and time
- 🖨️ **Printing animation:** the strip feeds out step by step
- 🔊 **Booth sounds:** countdown, shutter and printer, with mute
- 🤝 **Half & Half** *(coming soon)*: share a link and finish one strip together

## 🛠️ Built with

| Layer | Tools |
|---|---|
| App | React, TypeScript, Vite |
| Styling and motion | Tailwind CSS, Framer Motion |
| Camera and images | getUserMedia, Canvas |
| Sound | Web Audio API |
| Backend *(in progress)* | Supabase |

## 🚀 Getting started

You need [Node.js](https://nodejs.org) and a device with a camera.

```bash
git clone https://github.com/<your-username>/curtain-call.git
cd curtain-call
npm install
npm run dev
```

Open `http://localhost:5173` (or the address in your terminal) and allow camera access.

## 📁 Project structure

```text
src/
├── components/   # Stage and sound toggle
├── lib/          # Camera, filters, sound and strip layout
├── screens/      # Opening, Menu, Booth and Result
└── App.tsx       # Screen flow
```

## 🔒 Privacy

Solo photos stay in your browser and are never uploaded.

## 🗺️ Roadmap

- [x] Solo booth
- [x] Theatre ticket strip
- [ ] Half & Half with shareable links
- [ ] Classical ticket and airmail strips

---

<div align="center">

*Every picture deserves an encore.* 🌹

</div>
