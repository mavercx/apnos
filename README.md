# Apnos v1.0

Freediver Strength & Apnea Trainer — Personal PWA

## Stack
- React 18 + Vite
- vite-plugin-pwa (offline support + install prompt)
- localStorage (no backend required)
- Deploy: Vercel

## Struktur
```
src/
├── App.jsx              ← Root + BottomNav + Install banner
├── index.css            ← Global styles + font import
├── main.jsx             ← Entry point + SW register
├── data/
│   └── schedule.js      ← SCHEDULE, FRENZEL_STEPS
├── utils/
│   └── storage.js       ← localStorage, streak, history helpers
└── tabs/
    ├── TodayTab.jsx     ← Checklist harian
    ├── ScheduleTab.jsx  ← Jadwal 7 hari
    ├── ApneaTab.jsx     ← CO₂ & O₂ timer
    ├── FrenzelTab.jsx   ← Step-by-step frenzel drill
    └── HistoryTab.jsx   ← Kalender + streak + log
public/
├── favicon.svg
├── favicon.png
├── icon-192.png
└── icon-512.png
```

## Local Development
```bash
npm install
npm run dev
```

## Deploy ke Vercel

### Cara deploy (pertama kali)
1. Push repo ke GitHub
2. Buka vercel.com → Login → Add New Project
3. Import repo dari GitHub
4. Vercel auto-detect Vite — tidak perlu ubah setting apapun
5. Klik Deploy — selesai dalam ~30 detik

### Auto-deploy
Setiap `git push` ke branch `main` → Vercel otomatis rebuild & deploy.

### Domain
- Default: `apnos.vercel.app` (atau nama repo)
- Custom domain: Project Settings → Domains → tambah domain kamu

### Catatan PWA
Tambahkan `vercel.json` di root project agar service worker tidak di-cache:
(sudah disertakan di project ini)

## Install sebagai PWA
- **Android:** Chrome → menu ⋮ → "Add to Home Screen"
- **iOS:** Safari → Share → "Add to Home Screen"
- **Desktop:** Chrome address bar → install icon

## Roadmap
- v0.1 ✅ Checklist, jadwal, apnea timer, frenzel drill
- v0.4 ✅ Histori + streak + kalender mini
- v1.0 ✅ PWA install, offline support, ikon, service worker
