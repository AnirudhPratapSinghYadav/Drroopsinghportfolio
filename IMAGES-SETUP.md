# Why Your Images Aren’t Showing — And How to Fix Them

## The Real Reason

Your `public/` folder does not contain the images the site expects. The code is correct; the files are simply missing.

Current `public/` contents: `robots.txt` only. No `certificates/`, no `photos/`, no `gallery/`, no `images/`.

When the app loads `/photos/1.jpg` or `/certificates/frsc.jpg`, the request returns 404, the `onError` handler runs, and you see the placeholder (grey icon, “Click to view on LinkedIn”, etc.).

---

## Step-by-Step Fix

### 1. Create the folders

```bash
cd public
mkdir certificates photos gallery images cv
```

Or create them manually:

- `public/certificates/`
- `public/photos/`
- `public/gallery/`
- `public/images/`
- `public/cv/`

---

### 2. Certificate images

The site expects these exact filenames in `public/certificates/`:

| File to add | Certificate |
|------------|-------------|
| `frsc.jpg` | Fellow, Royal Society of Chemistry |
| `cchem.jpg` | Chartered Chemist |
| `csci.jpg` | Chartered Scientist |
| `iit-roorkee.jpg` | Project Management (IIT Roorkee) |
| `iit-chennai.jpg` | Strategic Leadership (IIT Chennai) |
| `toyota-tps.jpg` | Lean Excellence / TPS (Toyota) |

**How to get them:**

1. Open each certificate (PDF/screenshot).
2. Export or screenshot as image (e.g. PNG or JPG).
3. Save into `public/certificates/`.
4. If saved as `.png`, rename to the `.jpg` names above, or update `data/profile.ts` to use `.png` for those entries.

---

### 3. Gallery post images (LinkedIn carousel)

The site expects:

- `public/photos/1.jpg`
- `public/photos/2.jpg`
- `public/photos/3.jpg`
- …add more as needed.

**How to get them:**

1. Go to [your LinkedIn profile → Posts](https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/recent-activity/).
2. For each post whose image you want:
   - Right-click the image → “Save image as”.
   - Save into `public/photos/` as `1.jpg`, `2.jpg`, `3.jpg`, etc.
3. In `data/profile.ts`, update `GALLERY_POSTS` so each entry has the correct `imagePath`, `linkedInPostUrl`, and `title` for that image.

---

### 4. Conference images

The site expects:

- `public/gallery/1.jpg`
- `public/gallery/2.jpg`
- `public/gallery/3.jpg`
- …up to 8 for the conference cards.

Same idea as gallery posts: save images from LinkedIn (or elsewhere) into `public/gallery/` and match them to `CONFERENCES` in `data/profile.ts`.

---

### 5. Profile photo (Hero)

The site expects:

- `public/images/profile.png`

Right-click your LinkedIn profile photo → “Save image as” → save to `public/images/profile.png`.

---

### 6. CV

Put your CV PDF at:

- `public/cv/dr-roop-singh-yadav-cv.pdf`

---

## Checklist

Before expecting images to appear, confirm:

- [ ] `public/certificates/` has `frsc.jpg`, `cchem.jpg`, `csci.jpg`, `iit-roorkee.jpg`, `iit-chennai.jpg`, `toyota-tps.jpg`
- [ ] `public/photos/` has `1.jpg`, `2.jpg`, `3.jpg` (or more) matching `GALLERY_POSTS`
- [ ] `public/gallery/` has `1.jpg`, `2.jpg`, etc. for conference cards
- [ ] `public/images/profile.png` exists
- [ ] `public/cv/dr-roop-singh-yadav-cv.pdf` exists

---

## About LinkedIn

LinkedIn does not allow automated image fetching. You must:

1. Save images locally.
2. Place them in the correct `public/` folders.
3. Keep `data/profile.ts` URLs and paths in sync with those files.

---

# LinkedIn Recommendations — How to Add Them

LinkedIn does NOT expose an API to fetch recommendations. You must copy them manually:

1. Go to: https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/details/recommendations/
2. For each recommendation, copy the quote text, recommender name, their title, and company.
3. Open `data/profile.ts` and find `RECOMMENDATIONS`.
4. Replace the placeholder entries with real data:

```ts
export const RECOMMENDATIONS = [
  { quote: "The exact text of the recommendation...", name: "Person Name", title: "Their Role", company: "Their Company" },
  { quote: "Another recommendation...", name: "Another Person", title: "Role", company: "Company" },
];
```

Add as many as you like. The section auto-rotates every 5 seconds and links to your LinkedIn recommendations page.
