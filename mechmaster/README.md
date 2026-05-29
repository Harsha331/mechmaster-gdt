# MECHMASTER GD&T - Mechanical Engineering Knowledge Hub

MECHMASTER GD&T is a premium, production-ready learning and reference platform designed for mechanical design engineers, manufacturing operators, quality/metrology inspectors, and students. The platform teaches geometric dimensioning and tolerancing (ASME Y14.5 and ISO GPS), 3D CAD modeling best practices, engineering drawing blueprint standards, and features real-time interactive calculations.

---

## 🚀 Key Features

* **GD&T Master Course**: Study Form, Orientation, Location, Profile, and Runout tolerances alongside dynamic SVG illustrations.
* **Interactive Calculators**: Real-time tools for:
  * **True Position**: Computes X/Y coordinate shifts.
  * **MMC Bonus Tolerance**: Calculates geometric tolerances dynamically based on material modifiers.
  * **Tolerance Stack-up**: Worst-case and Statistical (RSS) dimension chain analysis.
  * **Hole & Shaft Fits**: ISO fit class lookup (H7/g6, H7/p6, etc.) with visualization.
* **Engineering Reference Hub**: reference modules for CNC milling/turning speeds, engineering material selectors, and metrology standards.
* **Blueprint Reading Exercises**: Practice multi-view drawing projection and cross-section hatching rules interactively.
* **User Dashboard**: Save bookmarks, sync completed topics, and take learning progress evaluations.
* **PWA Standalone Mode**: Fully responsive mobile-ready layout with service worker asset caching.

---

## 🛠️ Technology Stack

* **Framework**: Next.js 16 (App Router with Turbopack)
* **Frontend Library**: React 19, TypeScript
* **Styling**: Tailwind CSS v4, custom theme tokens
* **UI Components**: HeroUI (formerly NextUI)
* **Backend Database & Auth**: Firebase Auth, Firestore
* **Automation & Deployment**: GitHub Actions, Firebase Hosting

---

## ⚙️ Local Development Setup

### 1. Prerequisites
Ensure you have Node.js (version 18+) and npm installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables Configuration
Copy the template file to `.env.local`:
```bash
cp .env.local.example .env.local
```
Open `.env.local` and enter your Firebase web app project credentials. If these keys are left as default, **the application will automatically run in local-storage mock mode**, letting you test the entire authentication, dashboard progress, bookmarks, and user profiles database out-of-the-box.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Build for Production
Verify typescript compilation and static generation:
```bash
npm run build
```

---

## 🔒 Security & Firestore Rules

Production-grade rules are defined in `firestore.rules` and protect user progress:
* All users have read access to course topics and quizzes.
* Users can only read and write their own profile information (`/users/{uid}`).
* Admin-level access is required to edit curriculum contents.

To deploy Firestore rules manually:
```bash
firebase deploy --only firestore:rules
```

---

## 🌐 Deployment to Firebase Hosting

This project is configured for Firebase. You can deploy it manually or automatically:

### Manual Deployment
Install the Firebase CLI globally:
```bash
npm install -g firebase-tools
```
Log in to your account and select your project:
```bash
firebase login
firebase use --add
```
Build and deploy the application:
```bash
npm run build
firebase deploy --only hosting
```

### Automated CI/CD
A GitHub Actions workflow is located at `.github/workflows/deploy.yml`. When you commit to `main`, GitHub will automatically build your Next.js application and deploy it to the live channel of Firebase Hosting. You need to add the `FIREBASE_SERVICE_ACCOUNT` secret key inside your GitHub repository settings.
