# Scale Journey — MERGE LOG
Date: 2026-12-26 · Task: merge the strongest of Claude v2 + Bro v1, then publish (user approved: "ادمج الأقوى من النسختين وبعدين انشر")

## Live result
**https://mustafamahmud659-web.github.io/scale-journey/** — verified HTTP 200, title "Inside Your Hand", merge layer present; all subresources (assets-0…7.js, manifest.json, sw.js, icon.svg) verified HTTP 200 live.

## What came from each version
**Base (kept intact): Claude (chat) v2 — "Inside Your Hand"** (`claude-v2/index.html`, 5.8 MB single file)
- Full reel journey as 15 portal worlds: room → skin → blood → nucleus → DNA → haemoglobin → atom → atomic nucleus (quarks) → Milky Way → nearby stars → a star → planets → Solar System → Earth → above the clouds → room.
- Full EN + Egyptian Arabic UI/facts (unicode-escaped), WebXR (Quest) support + in-app headset button, `#tour` "Play the journey" autoplay (classroom mode — already in base, so merge item 7 needed no work), sources panel (#src/#data) with real data credits (PDB 1BNA / 1KX5 / 4HHB, Solar System Scope CC BY 4.0).
- Accuracy already correct in base: Earth 12,742 km, DNA 2 nm; none of the reel's wrong labels used as facts.
- **Also discovered in base:** its own FPS-based auto quality scaling (frame-time monitor lowers pixel-ratio multiplier `Nu` in steps). Merge item 3's engine was therefore already present — the merge only added the visible indicator (below).

**Ported from Bro v1** (`app/`, per its BUILD-LOG.md), implemented as one additive "merge layer" (CSS + HTML + one classic script injected into the base file; base scripts/worlds/bilingual system/WebXR untouched):
1. **Quiz** — Bro's 7 questions verbatim + 1 added (Kuwait Towers height). Fisher-Yates shuffle of question order AND options per run; code verifies and breaks any A-B-C-D correct-position cycle; wrong reel values (11,000 km, 50 nm, 27,000 ly) appear only as wrong options. Improvement over Bro v1: after answering, the correct option is also highlighted (classroom feedback).
2. **Landmarks stop** — Burj Khalifa 828 m + Kuwait Towers 187 m as a dedicated stop (menu button "🏙 Landmarks"): bilingual explainer + SVG chart (square-root height scale, exact numbers, person 1.7 m for scale; Burj ≈ 4.4× Kuwait Towers ≈ 487 people). Also a Landmarks stop inside the 2D fallback journey, and both towers are quiz questions. **Design decision:** Claude's worlds live in a minified portal-graph engine (builders array `Ea`, per-world `pick/toward` portals); injecting a new native 3D world into that minified graph could not be verified headlessly and risked breaking the whole journey, so the stop was implemented in the merge layer instead of as a native world. The arc of the base journey is unchanged.
3. **FPS "Lite" indicator** — merge-layer rAF monitor: a visible "⚡ Lite mode" badge appears when sustained FPS < 34 (while the base app's own scaler lowers pixel ratio) and clears after sustained recovery > 50 FPS.
4. **Graceful fallback (Atlas lesson)** — watchdog: if the base app never reaches its `ready` state (WebGL missing, error screen, or >25 s stall), a full 2D journey auto-opens — never a blank/dead screen. The 2D journey covers all 14 stops (Claude's 13 content stops + Landmarks) with bilingual names/scales/facts, prev/next + dots, "Try 3D again" (reload), and quiz access. A "▦ 2D journey" menu button also opens it manually (e.g. weak classroom devices); if 3D is running, it can be closed back.
5. **PWA** — manifest.json (name "Inside Your Hand — Scale Journey"), sw.js (network-first, runtime-caches same-origin files, offline fallback to index), icon.svg; manifest/icon links + mobile-web-app meta tags injected into the head; SW registered by the merge script.
6. **Numbers & sources page** — Bro v1's sourced list, bilingual: every key number with its source class (NASA Earth fact sheet 12,742 km; B-DNA 2 nm / 0.34 nm; cell-biology ranges nucleus 5–10 µm, RBC 7–8 µm; official Burj Khalifa 828 m / Kuwait Towers 187 m; Milky Way ~100,000 ly with 27,000 ly = Sun→centre distance), the base app's own data credits quoted live from its #data panel, and an explicit "Corrected reel errors (NOT used)" list.

## Publish-driven restructure (content byte-identical)
- Firebase was tried first: `firebase projects:list` → "Failed to authenticate, have you run firebase login?" — no Firebase login exists on this VM, so no site could be created/deployed from here. Fell back to GitHub Pages per instructions.
- GitHub connector's `push_files` rejected the single 5.98 MB file (HTTP 413, twice; verified nothing landed). The merged app was therefore split for transport **without changing any content**: the `window.ASSETS` data script became 8 chunk files (`assets-0.js`…`assets-7.js`, each ≤ ~1 MB, the 2 MB `bump` texture string split by concatenation), loaded by ordinary script tags in the original position; the Three.js module remains inline, byte-identical. QA verified all 21 ASSETS values reassemble **byte-identical** to the original.
- Pushed to repo `mustafamahmud659-web/mustafamahmud659-web.github.io`, branch `main`, folder `scale-journey/`, in 4 snapshot commits: aa47ec1 (PWA files), fbbe092 (index.html), dfd6f0b (assets 0–3), 968c812 (assets 4–7). Sync record: `~/workspace/scale-journey/publish-root.muse-github-snapshot-sync.json`.
- The single-file merged build is archived at `~/workspace/scale-journey/work/index-singlefile.html` (identical app, one file; use it for any future Firebase deploy once logged in).

## QA performed ✅
- Syntax: `node --check` passes on all extracted scripts (ASSETS data, Claude module, merge script, asset chunks, sw.js); manifest JSON parses.
- jsdom headless (single-file build): **27/27 checks pass** — merge UI present; quiz builds 8 questions; score line works; 30 quiz rebuilds → 30 distinct sequences, no A-B-C-D cycle, correct option always findable; landmarks dialog shows 828 m / 187 m + chart; sources dialog lists 12,742 km, nucleus correction (50 nm → 5–10 µm), Milky Way correction; AR toggle (documentElement.lang) flips merge UI + quiz to Arabic; fallback auto-shows when 3D can't start (jsdom has no WebGL — a real end-to-end test of the watchdog), first stop renders, next/prev work, 14 dots; all 15 Claude world ids still present; Earth "12,742 km wide" present in base data; no merge-layer JS errors.
- jsdom headless (split build, served over HTTP): ASSETS loads from chunks, 21 keys, every value byte-identical to the original (incl. reassembled `bump`); merge UI, quiz (8 q), AR flip, fallback auto-show all pass again.
- Local HTTP serve: all files 200. **Live URL: 200 with correct title/content; all subresources 200.**

## NOT tested ⚠️ (needs Moustafa's devices — not claimed)
- Real WebGL rendering / visual quality of the 3D scenes in an actual browser (no GPU/headless Chrome in this VM; the 3D path is code-inherited from Claude v2, which was itself only computer-tested).
- Quest 3 / Meta Quest Browser WebXR session.
- Real-device touch/pinch, autoplay tour timing on device, PWA install prompt, FPS Lite badge triggering on a genuinely slow device.
- Whether GitHub Pages' ~1 MB+ asset chunks load fast enough on school Wi-Fi — first load is ~6 MB total (same as Claude v2's single file).

## Files in this folder
index.html (shell + inline module + merge layer) · assets-0.js … assets-7.js (texture data, byte-identical chunks) · manifest.json · sw.js · icon.svg · MERGE-LOG.md (this file)
