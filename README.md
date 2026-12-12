# Soil Science Courses — Attendance & Live Quiz Hub

A lightweight, geofenced classroom attendance, live iClicker-style polling, and auto-graded quiz web application built for Soil Science courses taught by the **Soil-Water Research Group** at Tennessee State University.

No app store download is required—students open the link or scan the classroom QR code directly in their mobile browser.

---

## Live Links

* **Course Hub (Default Active Term):** `https://soil-water-research-group.github.io/courses/`
* **AGSC 2200 — Fundamentals of Soil Science (Spring 2027):** `https://soil-water-research-group.github.io/courses/?course=agsc2200-sp27`
* **AGSC 5700 — Environmental Soil Physics (Fall 2027):** `https://soil-water-research-group.github.io/courses/?course=agsc5700-fa27`

---

## For Students

1. **Open the course link** (or scan the Day-1 QR code from the syllabus slide) in your phone's browser.
2. **Register once** with your Full Name, Student ID (T-Number), and University Email. Your browser remembers your profile for one-tap check-ins.
3. **Allow Location Access** when prompted and tap **Check In Now** during the open attendance window while inside the classroom geo-wall.
4. **Participate in Live Polls & Quizzes** on the same screen whenever your instructor launches a question or timed quiz.

> **Tip:** One device can only check in one student per session. If you switch phones mid-semester, re-enter your exact Student ID and university email to reconnect your profile.

---

## Key Features

### Automated Geofenced Attendance
* **Central Time Auto-Scheduling:** Attendance windows open and close automatically on each course's weekly schedule (for example, AGSC 2200 MWF 9:10 AM Lectures with a 10-minute window and Monday 2:00 PM Labs with a 15-minute window).
* **Per-Course & Per-Slot Room GPS:** Each course has a default building geo-wall (e.g., AITC Center, 250 m radius), and individual schedule slots can use a separate room and GPS location (e.g., Lab in Lawson Hall 207).
* **Anti-Cheating Safeguards:** Haversine GPS distance verification, one-device-per-session locks against buddy-punching, and an optional 4-digit projector room code.
* **Manual Overrides & Field Days:** Force-open makeup sessions anytime using the default room, any saved slot room, or live GPS captured on-site during field trips.

### Live iClicker Polling & Timed Auto-Graded Quizzes
* **Live Polling Mode:** Push one question at a time with optional 60-second timers, track real-time response counts, toggle A/B/C/D bar charts, and open a high-contrast full-screen **Projector View**.
* **Anti-Cheating Timed Quiz Mode:** Displays one question at a time (`Question 1 of N`) with deterministic per-student Fisher–Yates shuffling of both question order and A–D answer choices, plus automatic local draft saving if a student refreshes.
* **Answer-Key Protection:** Correct answers are stored in an instructor-only Firestore collection (`quiz_keys`) and are only exposed to students after clicking **Reveal Answer** or **Release Answer Key**.
* **Participation + Accuracy Auto-Grading:** Combine participation points and correctness points automatically, with optional geo-wall enforcement.

### Multi-Course & Multi-Semester Hub
* **Unlimited Courses & Terms:** Create new courses or clone an existing course (schedule, GPS coordinates, and quiz bank) into a new semester with a fresh empty roster.
* **Unique Color & Icon Per Course:** Customize each course with preset palettes or a custom hex color, unique icon, direct URL (`?course=...`), and color-matched printable QR code.
* **Gradebook Exports:** Export **Attendance Matrix CSV**, **Quiz Grades CSV**, or a **Combined Gradebook CSV** ready for eLearn/D2L and Excel.

---

## CSV Quiz Upload Format

Prepare quizzes in Excel or Google Sheets and export as `.csv` using the following 8 columns:

```csv
QuizName,Question,A,B,C,D,CorrectOption,Points
Week 2 Soil Texture Check,"Which soil separate has the smallest particle diameter (< 0.002 mm)?",Sand,Silt,Clay,Gravel,C,2
```

* Blank option cells (such as column `D` on a 3-choice question) are hidden automatically on student screens.
* Download a ready-to-edit template anytime via **Instructor Portal → Quizzes & iClicker → Sample CSV**.

---

## Semester Rollover Checklist (Instructor)

1. **End of Semester:** Export the **Combined Gradebook CSV** under **Roster & Gradebook**, then click **Archive Course** in **Schedule, Settings & QR** to hide the finished term from students while keeping records intact.
2. **Start of Next Semester:** Either switch to the upcoming course and click **Set as Default Landing Course**, or click **Clone for Next Semester** to carry over schedules, GPS coordinates, and quizzes into a new term.
3. **Day-1 Calibration:** Stand inside each lecture hall or lab room, tap **Use My Current GPS** in **Schedule, Settings & QR**, and click **Save Course & Schedule Settings**.

---

## Architecture & Tech Stack

* **Frontend:** Single-file static web app (`index.html`) using Vanilla JavaScript (ES Modules), Tailwind CSS CDN, and QRCode.js — hosted on **GitHub Pages** with automatic HTTPS.
* **Backend:** **Firebase Authentication** (Anonymous auth for seamless student sessions; Email/Password auth for Instructor Portal access) and **Cloud Firestore** (`config`, `roster`, `attendance`, `device_locks`, `quizzes`, `quiz_keys`, and `quiz_submissions`) on the free Spark plan.

---

## Maintainer

**Soil-Water Research Group**  
Tennessee State University — Nashville, TN
