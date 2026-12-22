# Fariha Akter Prity — Data Analytics Portfolio

![Portfolio Status](https://img.shields.io/badge/Deployment-GitHub%20Pages-1f4e46?style=flat-square)
![Stack](https://img.shields.io/badge/Built%20With-React%20%7C%20TypeScript%20%7C%20Tailwind%20CSS-2c2a27?style=flat-square)
![Hosting](https://img.shields.io/badge/Hosting-Static%20Site-9c7a4c?style=flat-square)

A modern, responsive, fully static personal portfolio website for **Fariha Akter Prity**, Computer Science and Engineering undergraduate at American International University-Bangladesh (AIUB) specializing in **Data Analytics, Data Visualization, SQL, and Machine Learning**.

---

## GitHub Repository Details

Use these exact details when creating your repository on GitHub so GitHub Pages serves your site directly at your root domain:

- **Repository Name:** `FarihaAkterPrity.github.io`
- **Repository URL:** `https://github.com/FarihaAkterPrity/FarihaAkterPrity.github.io`
- **Expected Live Site URL:** `https://FarihaAkterPrity.github.io/`
- **Recommended Repository Description:**
  > Personal data analytics portfolio of Fariha Akter Prity (CSE @ AIUB) featuring interactive live demos in machine learning, BI dashboards, SQL analytics, and data visualization.
- **Recommended Topics / Tags:**
  `portfolio` `data-analytics` `data-visualization` `machine-learning` `sql` `power-bi` `python` `react` `typescript` `tailwindcss` `github-pages`

> *(Alternative if you prefer hosting it under a separate repository name: use `data-analytics-portfolio`, then enable GitHub Pages on `main` → live URL becomes `https://FarihaAkterPrity.github.io/data-analytics-portfolio/`.)*

---

## Highlights & Interactive Features

- Editorial cream, off-white, beige, charcoal, and muted forest-teal design with **Light / Dark mode toggle**
- Sticky responsive navigation bar with active-section tracking and mobile menu
- Framed hero portrait with click-to-zoom lightbox and animated typing titles
- **8 Portfolio Projects with built-in Live Interactive Demos** (powered by illustrative client-side datasets — zero backend required):
  1. **Machine Learning Based Student's Academic Performance Prediction** — Risk simulator with model toggle (`Ensemble`, `XGBoost`, `Logistic`) and SHAP-style feature impact bars
  2. **Student Retention Model** — Department-filtered semester cohort retention heatmap with attrition factor insights
  3. **Sales Dashboard** — Multi-region & quarterly slicer dashboard with dynamic KPIs, revenue vs. profit chart, and category table
  4. **Inventory Database** — Interactive SQL query explorer with copyable SQL scripts (`Low Stock Alert`, `Valuation`, `Products`, `Suppliers`, `Movements`)
  5. **E-Commerce Customer Churn & RFM Segmentation** — Clickable Recency vs. Monetary scatter plot, segment filters, and retention actions
  6. **Personal Finance & Expense Forecasting Tracker** — 6/12-month cash-flow view, adjustable savings target slider, and category share breakdown
  7. **Hospital Operations & Readmission SQL Analytics** — Switchable operational KPI SQL queries across five clinical departments
  8. **University Course Review Sentiment Explorer** — Topic & polarity filters with a live client-side sentence sentiment analyzer
- Honest **Resume / CV** section supporting direct real PDF download (`Fariha_Akter_Prity_Resume.pdf`) and new-tab viewing, plus a printable verified CV summary preview
- Static **Contact** section with clickable social profiles (GitHub, Facebook, Instagram, Email, Phone), copy-to-clipboard actions, and a `mailto:` inquiry form

---

## Project Structure

```text
├── index.html                        # SEO metadata, OpenGraph tags, JSON-LD, Google Fonts
├── src/
│   ├── App.tsx                       # Root layout, theme persistence, scroll observers
│   ├── index.css                     # Tailwind CSS v4 config, dark mode variant, print rules
│   ├── data/
│   │   ├── portfolioData.ts          # Single editable file for profile, skills, projects & links
│   │   └── projectDemoData.ts        # Illustrative datasets powering the 8 interactive demos
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── AboutAndEducation.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx       # Filterable project gallery + Live Demo / Overview modal
│   │   ├── InteractiveProjectDemos.tsx
│   │   ├── ExperienceAndCerts.tsx
│   │   ├── ResumeAndContact.tsx
│   │   ├── Footer.tsx
│   │   └── SocialIcons.tsx
│   └── assets/images/                # Editorial project artwork thumbnails
└── public/
    └── assets/
        └── aistudio/                 # Uploaded portrait photo & resume PDF
```

---

## Local Development & Customization

```bash
npm install
npm run dev
```

To personalize any content, edit **`src/data/portfolioData.ts`**:
- **Projects:** Fill in `githubUrl`, `liveDemoUrl`, and update descriptions or add new entries inside `PROJECTS`.
- **Certifications:** Add verified certificate URLs inside `CERTIFICATIONS`.
- **Resume PDF:** Your uploaded resume PDF is already linked (`public/assets/aistudio/Fariha_Prity_Resume_f3eb22fa.pdf`) and downloads as `Fariha_Akter_Prity_Resume.pdf`. To update it later, place your new PDF in `public/assets/` and update `PROFILE.resume.filePath`.
- **Profile Photo:** Replace or point `PROFILE.photoPath` to `./assets/profile.jpg` if you swap portraits later.

---

## Deploying to GitHub Pages

1. Build the static production site:
   ```bash
   npm run build
   ```
   This generates a ready-to-host static bundle inside **`dist/`** with `index.html` at the root.
2. Create a new public repository on GitHub named **`FarihaAkterPrity.github.io`** under [`github.com/FarihaAkterPrity`](https://github.com/FarihaAkterPrity).
3. Upload the contents of the **`dist/`** folder to the root of that repository (so `index.html` sits directly at the repository root).
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
6. After 1–2 minutes, your live portfolio will be available at:
   **`https://FarihaAkterPrity.github.io/`**

---

## Contact

- **Email:** [farihaazadprity02@gmail.com](mailto:farihaazadprity02@gmail.com)
- **GitHub:** [@FarihaAkterPrity](https://github.com/FarihaAkterPrity)
- **Location:** Dhaka, Bangladesh

*Note: All 8 interactive in-browser live demos use clearly labeled illustrative sample datasets created to showcase interactive data exploration and visualization capabilities on a fully static site.*
