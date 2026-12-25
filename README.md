<div align="center">

# 🎭 Curtain Call

### A vintage photobooth in your browser

*Draw the curtain, strike a pose.*

**[Try it live](https://curtain-call-iota.vercel.app)**

</div>

---

## 📸 Preview

| Opening | Photo strip |
|:---:|:---:|
| ![Opening screen](public/opening-screen.png) | ![Menu screen](public/menu.png)|

## 🌹 Why "Curtain Call"?

A curtain call is the moment at the end of a show when the performers return to take a bow while the audience applauds. The name fits in three ways:

- **The theme:** the red curtain opening and the theatre-ticket strip bring that stage feeling.
- **Half & Half:** two people do their parts separately, then come together on one strip, like a cast taking a bow.
- **The link:** you "call" another person to join you and finish the strip.

*Every picture deserves an encore.*

## ✨ Features

- **Solo:** take four frames and download your strip
- **Half & Half:** take the left halves, share a link and let someone complete the right
- **Five filters:** Original, Noir, Sepia, Faded and Warm, one per strip
- **Vintage experience:** countdown, flash, booth sounds and a printing animation
- **Theatre ticket strip:** stamped with row, show number, date and time

## ⚙️ How Half & Half works

1. Person A picks a filter and takes four left halves.
2. The app uploads them and creates a link with a random session ID.
3. Person B opens the link, sees A's halves and takes the right halves with the same filter.
4. The halves are joined into one strip. The same link then shows the finished result.

## 🛠️ Tech stack

| Layer | Technology | Used for |
|---|---|---|
| Frontend | React, TypeScript, Vite | Screens and app logic |
| Styling | Tailwind CSS | Vintage theme and responsive layout |
| Animation | Framer Motion | Curtains, transitions and printing |
| Camera and images | getUserMedia, Canvas | Capture, filters and strip layout |
| Sound | Web Audio API | Countdown, shutter and printer |
| Database | Supabase Postgres | Session details, accessed through SQL functions |
| File storage | Supabase Storage | Half & Half photos |
| Cleanup | Edge Functions, pg_cron | Hourly removal of old data |
| Hosting | Vercel | Deployment over HTTPS |

## 🔒 Privacy

- Solo photos stay in your browser and are never uploaded.
- Half & Half links expire 24 hours after they are created.
- Uploaded photos are deleted automatically once they are over 24 hours old.
- Until deletion, anyone with a photo's exact address can view it.

## 🚀 Run locally

```bash
git clone https://github.com/musfiramahjabeenmm/curtain-call.git
cd curtain-call
npm install
```

Create `.env.local`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Then start the app:

```bash
npm run dev
```

Half & Half also needs your own Supabase project with the `sessions` table, its SQL functions and a `halves` storage bucket.

## 📁 Project structure

```text
src/
├── components/   # Stage and sound toggle
├── lib/          # Camera, filters, sound, strip and Supabase logic
├── screens/      # Opening, Menu, Booth, Result, Share and Join
└── App.tsx       # Screen flow
```

## Author

Built by Musfira Mahjabeen M
