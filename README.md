# SPHERE Lab Website (`sphere-lab-hq.github.io`)

Official research website for the **SPHERE Lab** (*Soil Physics, Hydrology, and Environmental Research Lab*) led by **Dr. Felix A. Ogunmokun** at Tennessee State University.

- **Live Website:** https://sphere-lab-hq.github.io/
- **Interactive Courses Hub:** https://sphere-lab-hq.github.io/courses/

---

## Repository Structure

```text
sphere-lab-hq.github.io/
├── index.html            # Home page (hero slider, PI welcome, highlights)
├── research.html         # Research themes, instrumentation & models
├── people.html           # Lab team, PI CV highlights & past mentorship
├── publications.html     # Filterable publications + Copy APA / BibTeX
├── teaching.html         # Courses (AGSC 2200, 4230, 5700) & workshops
├── outreach.html         # Grants, stakeholder outreach & posters
├── gallery.html          # Filterable photo gallery + lightbox
├── news.html             # Lab news & open positions
├── contact.html          # Office details & interactive map
├── assets/
│   ├── data.js           # <-- EDIT THIS FILE for 95% of updates!
│   └── layout.js         # Shared header, dropdown nav, search modal, footer
├── images/               # Upload your logo, headshots & gallery photos here
├── robots.txt            # Search engine indexing rules
└── sitemap.xml           # Google Search Console sitemap
```

---

## How to Update & Manage the Website (No Coding Required)

Almost all content lives in **`assets/data.js`**. You can edit it directly on GitHub in your browser:
1. Open **`assets/data.js`** in this repository.
2. Click the **pencil (Edit) icon** in the top-right corner.
3. Make your edit (examples below), scroll down, and click **Commit changes** to `main`.
4. Wait **1–2 minutes** for GitHub Actions to deploy, then refresh `https://sphere-lab-hq.github.io/`.

### 1. Add a New Publication or Presentation
In `assets/data.js`, find `publications: [` and paste a new entry at the top of the list:
```js
{
  type: "journal", // options: "journal", "submitted", "oral", "poster"
  year: 2027,
  title: "Your New Paper Title",
  authors: "Ogunmokun, F.A., Coauthor, A.",
  venue: "Water Resources Research, 63, e2027WR000001"
},
```

### 2. Add a New Grant
In `assets/data.js`, find `grants: [` and add a new block at the top:
```js
{
  title: "Project Title",
  sponsor: "USDA-NIFA",
  role: "PI",
  amount: "$250,000",
  period: "2027 – 2030",
  status: "Active" // or "Completed"
},
```

### 3. Add a New Lab Member
1. Upload their photo into the **`images/`** folder (e.g., `images/member-jane.jpg`).
2. In `assets/data.js`, add them inside `people: [` under `"Researchers & Graduate Students"` or `"Undergraduate Researchers"`.

### 4. Add Photos to the Gallery or Hero Slider
1. Open the **`images/`** folder on GitHub and click **Add file → Upload files**.
2. Upload your `.jpg` or `.png` images using these default filenames (or add new ones in `assets/data.js` under `gallery:` or `heroSlides:`):
   - `images/sphere-logo.png` (Lab logo)
   - `images/felix-ogunmokun.jpg` (PI headshot)
   - `images/member-akuley.jpg`, `images/member-kayode.jpg`, `images/member-hardy.jpg`, `images/member-lucas.jpg`
   - `images/gallery-1.jpg` through `images/gallery-6.jpg`
   - `images/teaching-2200.jpg`, `images/teaching-4230.jpg`

### 5. Switch the Website Color Palette (1-Line Change)
At the very top of **`assets/data.js`**, change `theme`:
- `theme: "tsu"` — **Bright TSU Royal Blue & Warm Gold** *(Default — vibrant TSU Blue with soft gold card canvas)*
- `theme: "navy"` — **Deep Hydrology Navy & Gold**
- `theme: "teal"` — **Watershed Teal & Gold**
- `theme: "soil"` — **Forest Soil Green & Gold**

---

## Troubleshooting
- **Missing top navigation tabs?** Make sure the **`assets/`** folder (`assets/data.js` and `assets/layout.js`) is uploaded as a folder—always **drag and drop** the `assets` folder into GitHub's upload box rather than using "choose your files."
- **Changes not showing immediately?** Wait 1–2 minutes for the green checkmark under the **Actions** tab, then hard-refresh (`Ctrl + Shift + R`).
