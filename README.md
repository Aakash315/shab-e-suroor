# Shab-e-Suroor — nostalgia radio

A single-page Next.js radio for the ghazal/qawwali playlist you sent, built to the
spec: fixed hero background (with grain overlay), a floating glass player pill on
desktop and a stacked card on mobile, driven by the YouTube IFrame API.

## Run it

```bash
npm install
npm run dev
```

## Two things I deliberately left for you

**1. YouTube video IDs are blank.** Your own brief says: *"Do not suggest, search
for or add copyrighted tracks on my behalf... warn me before you add it."* Every
track in your list is commercially released film music or a Nusrat/Rahat Fateh
Ali Khan recording — all copyrighted — so I've left `videoId: ""` for all 36
tracks in `lib/tracks.ts` rather than go find and attach YouTube links myself.
Drop in the official/rights-holder video ID for each track (the part after
`?v=` in the URL) and it'll play — that's the one-line change the spec asked
for. I also marked artist as `"TBD — confirm artist"` wherever I wasn't
confident of the exact original singer, rather than guess.

**2. Only one background image.** You uploaded one landscape illustration; I
copied it to both `public/bg/scene-wide.png` and `public/bg/scene-tall.png` as
a placeholder so the site works today. Your spec wants the portrait version
"separately composed, not a crop" — send that over and I'll swap it in.

## Other things worth knowing

- **Listener count** is a simulated ambient number (`components/ListenerCount.tsx`)
  that drifts slowly — there's no real presence-tracking backend here. Wire it
  to something real (Vercel KV, Pusher presence, etc.) if you want an accurate figure.
- **Social links** in `components/TopBar.tsx` point at `#` — add your real URLs.
- **The vinyl is the live YouTube player**, per your instruction not to hide it
  in a 1px/opacity-0 box — it's genuinely mounted at 80px (desktop) / 64px
  (mobile), and a bit of client logic makes sure exactly one instance moves
  between the two layouts so it's never sitting inside a `display:none`
  container while "active." Worth knowing: YouTube's branding guidelines
  expect players to be large enough for controls to be legible, and a
  vinyl-sized circle is small for that. It works, but if you want to be safely
  inside their guidelines, a good option is adding a tap-to-expand "now
  playing" view at a normal 16:9 size — happy to build that next if useful.
