# LinkedIn Asset Fetch Instructions

Follow these steps to populate the portfolio with assets from Dr. Roop Singh Yadav's LinkedIn profile.

**Profile URL:** https://www.linkedin.com/in/dr-roop-singh-yadav-cchem-frsc-60172119/

---

## 1. Profile Photo

1. Go to the LinkedIn profile
2. Right-click on the profile photo
3. "Save image as..." 
4. Save to: `public/images/profile.jpg`

**Expected path:** `public/images/profile.jpg`

---

## 2. Certifications Section

1. Scroll to the "Licenses & Certifications" section on LinkedIn
2. For each certificate card, take a screenshot or right-click to save the certificate image
3. Save with these filenames:

| Certificate | Save as |
|-------------|---------|
| Fellow, Royal Society of Chemistry (FRSC) | `public/certificates/frsc.jpg` |
| Chartered Chemist (CChem) | `public/certificates/cchem.jpg` |
| Chartered Scientist (CSci) | `public/certificates/csci.jpg` |
| XLRI Senior Leadership | `public/certificates/xlri.jpg` |
| IIT Roorkee Program Management | `public/certificates/iit-roorkee.jpg` |
| IIT Chennai Strategic Leadership | `public/certificates/iit-chennai.jpg` |
| Toyota TPS / Lean | `public/certificates/toyota-tps.jpg` |

---

## 3. Activity / Posts Photos (Conference & Event Photos)

1. Scroll through the "Activity" or "Posts" section
2. Download any conference photos, event photos, or professional moments
3. Save to: `public/gallery/` with sequential names (1.jpg, 2.jpg, 3.jpg, etc.)

**Expected paths:**
- `public/gallery/1.jpg`
- `public/gallery/2.jpg`
- `public/gallery/3.jpg`
- `public/gallery/4.jpg`
- `public/gallery/5.jpg`
- (add more as needed)

---

## 4. Professional Photos

1. Any additional professional headshots or industry moment photos
2. Save to: `public/photos/`

**Expected paths:**
- `public/photos/1.jpg`
- `public/photos/2.jpg`
- `public/photos/3.jpg`

---

## 5. Executive CV (PDF)

1. Obtain the CV/Resume PDF from Dr. Yadav
2. Save as: `public/cv/dr-roop-singh-yadav-cv.pdf`

**Expected path:** `public/cv/dr-roop-singh-yadav-cv.pdf`

---

## 6. OG Image (for LinkedIn/Social Sharing)

1. Create or export a 1200×630px image (profile photo + name overlay works well)
2. Save as: `public/images/og-image.jpg`

**Expected path:** `public/images/og-image.jpg`

---

## Complete File Checklist

```
public/
├── images/
│   ├── profile.jpg      ← Profile headshot
│   └── og-image.jpg     ← Social sharing image (1200×630)
├── certificates/
│   ├── frsc.jpg
│   ├── cchem.jpg
│   ├── csci.jpg
│   ├── xlri.jpg
│   ├── iit-roorkee.jpg
│   ├── iit-chennai.jpg
│   └── toyota-tps.jpg
├── gallery/
│   ├── 1.jpg
│   ├── 2.jpg
│   └── ...
├── photos/
│   ├── 1.jpg
│   └── ...
└── cv/
    └── dr-roop-singh-yadav-cv.pdf
```

---

## Notes

- Use JPG or PNG format for images
- Ensure profile.jpg is at least 400×400px for best quality
- og-image.jpg should be 1200×630px for optimal LinkedIn/Twitter previews
- If any image is missing, the site will show fallback placeholders (user icon, shield icon, etc.)
