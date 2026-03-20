# Setup Instructions — Dr. Roop Singh Yadav Portfolio

## 1. Rename Vercel Project to DrRoopSinghYadav-vercelapp

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Open your project (websitepapa)
3. Click **Settings** → **General**
4. Find **Project Name**
5. Change from `websitepapa` to `DrRoopSinghYadav-vercelapp`
6. Click **Save**

Your new URL will be: `https://drroopsinghyadav-vercelapp.vercel.app`

---

## 2. Make Download CV Actually Work — Exact Steps

**Your CV must be at this exact path for the Download Executive CV button to work:**

```
websitepapa/
  public/
    cv/
      dr-roop-singh-yadav-cv.pdf   ← Put your CV PDF here
```

**Step-by-step:**

1. In your project folder, go to `public/`
2. Create a folder named `cv` if it doesn't exist
3. Copy your CV PDF into `public/cv/`
4. Rename the file to exactly: `dr-roop-singh-yadav-cv.pdf`
5. Run `npm run build` to verify, then deploy (or push to git for auto-deploy)

**Local test:** After adding the file, run `npm run dev` and click "Download Executive CV" — it should download the PDF.

**Note:** If the browser opens the PDF in a new tab instead of downloading, that's normal for some browsers. Users can use the browser’s save/print to download. For a forced download, we can add an API route later.

---

## 3. Add Photos from LinkedIn (Manual — No Automation)

LinkedIn does not allow automated photo fetching. Add images manually:

### Profile Photo (Hero)
1. Go to [your LinkedIn profile](https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/)
2. Right-click your profile photo → **Save image as**
3. Save to: `public/images/profile.png` (or update Hero to use `.jpg` if you prefer)

### Conference / Gallery Photos
1. Open your LinkedIn **Activity** or **Posts**
2. For each post with a photo you want, right-click → Save image
3. Save to `public/gallery/` as `1.jpg`, `2.jpg`, `3.jpg`, etc. (in order)

### LinkedIn Posts Carousel
1. Save photos from your LinkedIn posts to `public/photos/` as `1.jpg`, `2.jpg`, `3.jpg`, etc.
2. In `data/profile.ts`, update `GALLERY_POSTS` with each post’s `imagePath`, `linkedInPostUrl` (copy from LinkedIn), and `title`

---

## 4. Link Gallery Images to LinkedIn Posts

When someone clicks a gallery image, it opens the corresponding LinkedIn post. Update the URLs in `data/profile.ts`:

### Conferences
Find the `CONFERENCES` array and set `linkedInPostUrl` to the exact post URL, for example:
```
https://www.linkedin.com/posts/dr-roop-singh-ph-d-60172119_dcatweek2025-apis-excipients-activity-7303707331064668160-XqFS
```

To get a post URL: open the post on LinkedIn → click the **⋯** menu → **Copy link to post**

### Professional Photos (GALLERY_POSTS)
Same process — add the `linkedInPostUrl` for each photo in the `GALLERY_POSTS` array in `data/profile.ts`.

---

## 5. Custom Domain (drroopsingh.com)

1. In Vercel: **Settings** → **Domains**
2. Add `drroopsingh.com` and `www.drroopsingh.com`
3. Update your domain registrar DNS as shown in Vercel
4. See `CLOUDFLARE-DNS-SETUP.md` for Cloudflare details
