
# Ethical Doubles — Ultimate
A polished, ready-to-run **Next.js 14 + Tailwind** site. All imports use `@/` alias (configured via `jsconfig.json`) so you won’t get path errors.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

If PowerShell blocks scripts on Windows, run once as Admin:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
```

## Deploy (Vercel, recommended)
1. Push this folder to a Git repo (GitHub).
2. Go to vercel.com → New Project → Import → Framework: Next.js
3. Build command: `next build` (default); Output directory: `.next` (default).

## Notes
- Demo audio files are placeholders; replace files in `/public/voice-demos/` with real MP3s.
- Talent avatars live in `/public/avatars/`.
- Data comes from `/data/talents.json`. Add your roster there.
