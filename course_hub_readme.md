# Soil Science Courses — Attendance, Live Polls & Quizzes

A zero-cost, multi-course classroom management web app (and installable mobile PWA) built for Soil Science courses at Tennessee State University (**AGSC 2200: Fundamentals of Soil Science**, **AGSC 5700: Environmental Soil Physics**, and future terms).

**Live Hub:** `https://soil-water-research-group.github.io/courses/`
- **AGSC 2200 Direct Link:** `https://soil-water-research-group.github.io/courses/agsc2200`
- **AGSC 5700 Direct Link:** `https://soil-water-research-group.github.io/courses/agsc5700`

---

## Key Features

### 1. Multi-Course & Multi-Semester Hub
- Manage multiple courses and terms from a single deployment with per-course color themes, icons, schedules, GPS locations, and direct QR codes.
- **Semester Lifecycle Controls:** Clone any course (and optionally its quiz bank with fresh empty grades) for a new semester, set the default landing course, or archive past terms to hide them from students.

### 2. Geofenced Attendance & Anti-Cheat Verification
- **4 Verification Modes (switchable anytime):**
  - **GPS + Code Fallback** *(default)*: Phones check in with 1-tap GPS; laptops that fail indoor GPS unlock the live rotating room code (flagged in the Live Feed with distance).
  - **Strict GPS + Rotating Code:** Requires both being inside the geo-wall and entering the live code.
  - **GPS Only:** Standard geofence check with fast Wi-Fi fallback.
  - **Rotating Code Only:** Zero GPS prompts for rooms with poor indoor signal.
- **Auto-Rotating Projector Code:** Fullscreen display with a 4-digit code that rotates every 20–60 seconds (with an 8-second grace overlap) to prevent code sharing with absent students.
- **Automated Schedules & Exclusions:** Configure weekly Lecture/Lab slots with per-slot room GPS coordinates, custom geofence radii (25–5,000 m), semester start/end dates, and holiday or field-trip exclusions (full-day or Lab/Lecture-only).
- **Device Locking:** Prevents a single phone or browser from checking in multiple students for the same session.

### 3. Live Polls, Word Clouds & Shuffled Quizzes
- **6 Question Types:**
  - **Multiple Choice (A–D)**
  - **Numeric** (auto-graded with `±` tolerance; ignores units)
  - **Keyword Match** (auto-graded with synonym support via `|` and near-miss typo detection)
  - **Written Short Answer** (1–2 sentence explanations graded via a one-tap **Speed Grader** with anonymous mode)
  - **Open Reflection** (ungraded discussion prompts)
  - **Live Word Cloud** (real-time growing word cloud on the projector with phrase/keyword modes, moderation, and PNG export)
- **Anti-Cheating Timed Quizzes:** Deterministic per-student Fisher-Yates shuffling of questions and choices, one-question-at-a-time navigation, and local draft recovery.
- **CSV Upload & Built-In Templates:** Download ready-to-use CSV templates directly from the Instructor Portal for Mixed, MCQ-only, Auto-Graded Short Answer, or Written/Open quizzes.

### 4. Accuracy-Only Gradebook & Exports
- Standardized to accuracy/question-point grading (no participation-point inflation).
- Tracks **both raw points and percentages** (individual quiz %, overall weighted %, and equal-weighted average %).
- One-click CSV exports ready for eLearn / D2L / Excel:
  - **Attendance Matrix CSV**
  - **Quiz Grades CSV**
  - **Combined Gradebook CSV**
  - **Single-Quiz Results CSV** (includes individual student responses)

### 5. Installable Mobile App (PWA) & Student Reminders
- Students can install the site directly to their iPhone or Android home screen via **Install App** (`manifest.json` + `sw.js`). Updates pushed to GitHub load automatically on next open.
- **Calendar Reminders (`.ics`):** One-tap calendar download that adds 5-minute check-in alerts for every lecture and lab while automatically excluding holidays and field trips.

---

## Repository Structure

```text
courses/
├── index.html          # Master single-file application (Student View + Instructor Portal)
├── manifest.json       # PWA manifest (app name, theme color, icons)
├── sw.js               # Service worker (network-first caching for automatic updates)
├── icon-192.png        # App icon (192x192)
├── icon-512.png        # App icon (512x512)
├── README.md           # Project documentation
├── agsc2200/
│   └── index.html      # Clean redirect to AGSC 2200
└── agsc5700/
    └── index.html      # Clean redirect to AGSC 5700
```

---

## Tech Stack
- **Hosting:** GitHub Pages (Static, $0/month)
- **Backend & Auth:** Firebase Firestore & Firebase Authentication (Spark Plan, $0/month)
- **Frontend:** Vanilla JavaScript (ES Modules), Tailwind CSS (CDN), HTML5 Canvas, QRCode.js

---

## New Semester Checklist (Instructor)
1. Sign into **Instructor Portal** (use an Incognito window on shared classroom podium computers).
2. Open **Schedule, Settings & QR** and click **Clone for Next Semester** (or create a new course).
3. Update the **Semester Start/End Dates**, **Weekly Schedule**, and **Excluded Dates** (holidays & field trips), then click **Save Course & Schedule Settings**.
4. Stand inside each classroom/lab on Day 1 and tap **Use My Current GPS** to pin the room coordinates and set your preferred radius (75–150 m recommended).
5. Archive the previous semester's course after exporting your final CSV gradebooks.

---

## Security & Privacy Notes
- Keep this repository **public** for free GitHub Pages hosting, and **never commit student CSV exports or passwords** to the repository.
- Database access is enforced by **Firebase Firestore Security Rules** and instructor authentication, not by repository visibility.
- Location is checked only at the moment a student taps **Check In** or submits a geofenced quiz; no background location tracking occurs.