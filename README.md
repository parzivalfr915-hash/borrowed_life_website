# BORROWED LIFE ⚡
> **"Own less. Experience more."**  
> A student-first platform and campus sharing collective designed for college students in Bengaluru, India.

---

## 🌟 Concept Overview

**Borrowed Life** is an academic concept developed as part of a college Digital Marketing assignment. It addresses a fundamental student dilemma: college life is filled with creative ambitions, short film capstones, weekend Western Ghats treks, hostel game nights, and exam study sprints—yet purchasing specialized equipment outright is prohibitively expensive, creates dorm room clutter, and leads to idle hardware waste.

Borrowed Life champions access over ownership: **Borrow. Lend. Share.**

---

## 🎨 Brand Identity & Design System

- **Primary Background**: Deep Navy Blue (`#06152D`)
- **Accent Highlight**: Electric Cyan (`#00D5F5`, `#38E1FF`)
- **Secondary Surfaces**: Dark Blue Tones (`#0A1F3D`, `#0E274C`, `#030D1C`)
- **Typography**:
  - Display / Headlines: `Syne` (Ultra bold editorial) & `Space Grotesk` (Modern punchy tech)
  - Body: `Plus Jakarta Sans` (Clean, highly readable)
- **Authentic Assets**: Powered by official Borrowed Life campaign assets created for Instagram (`@borrowedlife.in`) and Facebook.

---

## 🚀 Website Structure & Pages

1. **HOME (`/`)**
   - **Hero Section**: Bold headline *"OWN LESS. EXPERIENCE MORE."*, supporting copy, dual CTAs, interactive floating product collage (Sony 4K Camera, PS5, Trekking Backpack, ANC Headphones).
   - **The Problem**: 3 distinct problem cards (*One-Time Needs*, *Student Budgets*, *Clutter & Waste*).
   - **Category Exploration**: Cards for Creator Gear, Tech & Gaming, Outdoors, Sports, and Study with direct filter links.
   - **How It Works**: 3-step process (*01 Explore*, *02 Request*, *03 Experience*).
   - **Interactive Selector ("What Would You Borrow?")**: Dynamic tab selector across Camera, PS5, Headphones, Trek Gear, Sports, and Books with tailored playful messaging and interactive pilot voting.
   - **Brand Promise**: 4 pillar blocks (*Save Money*, *Buy Less Waste Less*, *Share Within Campus*, *Access More*).
   - **Follow The Journey**: Direct links to Instagram and Facebook with showcase gallery of authentic campaign graphics.
   - **Final CTA**: Full-width glowing hero banner with direct routes to explore and contact.

2. **ABOUT (`/about`)**
   - **Hero**: *"A DIFFERENT WAY TO EXPERIENCE STUDENT LIFE."*
   - **Origin Story & Campus Dilemma**: Detailed editorial narrative on dorm storage constraints, short-term needs, and equipment costs.
   - **Mission**: *"MAKE EXPERIENCES MORE ACCESSIBLE TO STUDENTS."*
   - **Vision**: *"A CAMPUS CULTURE WHERE ACCESS, SHARING, AND SMARTER CONSUMPTION BECOME THE NORM."*
   - **Values**: *Accessibility*, *Community*, *Smarter Consumption*.
   - **Student Lifecycle Timeline**: Interactive journey from Freshers Week to Placement exams.

3. **EXPLORE (`/explore`)**
   - **Hero**: *"YOUR NEXT EXPERIENCE STARTS HERE."*
   - **Category Filters**: Instant switching between `ALL`, `TECH & GAMING`, `CREATOR GEAR`, `SPORTS`, `OUTDOORS`, and `STUDY` (synced with URL `?category=...`).
   - **Real-time Live Search**: Instant filtering by keyword, specifications, and tags.
   - **Curated Concept Cards**: Detailed concept equipment packages with zero false inventory claims and prominent *"CONCEPT CATEGORIES — AVAILABILITY COMING SOON"* badges.
   - **Item Suggestion CTA**: Every card allows students to suggest items for their campus pilot.

4. **HOW IT WORKS (`/how-it-works`)**
   - **Hero**: *"ACCESS. EXPERIENCE. RETURN."*
   - **Detailed 3-Step Walkthrough**: Deep dive into discovery, ID verification, physical campus pickup hubs, and return checklists.
   - **Peer Trust Architecture**: Explains student ID verification, safe campus meetups, and condition checks.
   - **Interactive FAQ Accordion**: 6 comprehensive questions and answers with smooth expand/collapse interactions.

5. **CONTACT & SUGGESTIONS (`/contact`)**
   - **Hero**: *"LET'S BUILD A CAMPUS THAT SHARES."*
   - **Interactive Form**: Inputs for Name, College Email, Bengaluru College / University, Enquiry Type dropdown, and Message.
   - **Auto-Prefill Support**: Clicking "Suggest" from any Explore item pre-populates the form.
   - **Honest Email Submission**: Directly opens the student's email client addressed to `borrowedlife.blr@gmail.com` with formatted parameters and provides a fallback one-click copy-to-clipboard modal.
   - **Direct Contact Information**: Official email, location, and social handles.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite 5
- **Routing**: React Router DOM 6
- **Icons**: Lucide React
- **Styling**: Modern CSS3 custom properties (CSS variables), glassmorphism, responsive CSS grid & flexbox, accessible focus states, and reduced-motion queries.
- **Hosting Target**: Netlify (includes `_redirects` and `netlify.toml` for 100% single-page app reload compatibility).

---

## 💻 Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port indicated in your terminal) to view the site.

### 3. Build for Production
```bash
npm run build
```
This generates the optimized production bundle inside the `dist/` directory.

### 4. Preview the Production Build Locally
```bash
npm run preview
```
Open [http://localhost:4173](http://localhost:4173) to preview the production site.

---

## 🌐 Deploying for Free to Netlify

### Option A: Drag & Drop (Zero Setup, 1 Minute)
1. Run `npm run build` on your computer.
2. Sign up or log in at [Netlify](https://app.netlify.com/).
3. Go to the **Sites** tab and drag the generated `dist/` folder directly into the browser window.
4. Your site will instantly be live on a free `*.netlify.app` URL with SSL enabled!

### Option B: Connect via GitHub
1. Push this project folder to your GitHub repository.
2. In Netlify, click **Add new site** → **Import an existing project** → **GitHub**.
3. Select your repository. Netlify will automatically detect the settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.
5. Client-side routing is automatically handled by the included `public/_redirects` and `netlify.toml` files, ensuring no 404 errors on refresh.

---

## 📱 Social Channels

- **Instagram**: [https://www.instagram.com/borrowedlife.in/](https://www.instagram.com/borrowedlife.in/)
- **Facebook**: [https://www.facebook.com/profile.php?id=61596752073892](https://www.facebook.com/profile.php?id=61596752073892)
- **Email**: [borrowedlife.blr@gmail.com](mailto:borrowedlife.blr@gmail.com)
