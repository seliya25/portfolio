<div align="center">

# ✦ Achintha Dilhara — Portfolio

### Computer Science Undergraduate · Full-Stack & Mobile Developer

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=0A1931)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0A1931)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=0A1931)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0A1931)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white&labelColor=0A1931)](https://www.docker.com/)

</div>

---

## 🌐 Live Preview

> A modern, single-page portfolio built with **React + TypeScript + Tailwind CSS** — showcasing skills, projects, and contact information — all data-driven from a typed local data access layer.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Dark Theme UI** | Deep midnight-blue palette with frost-white text and sky-blue accents |
| 🖼️ **Profile Carousel** | Animated image carousel powered by Swiper.js |
| 🛠️ **Skills Showcase** | Categorised languages, frameworks, and tools with floating animated icons |
| 📂 **Project Gallery** | Project cards with modal image galleries |
| 📬 **Contact Section** | Direct links to socials and contact details |
| 📱 **Responsive Design** | Mobile-first layout that scales beautifully to all screen sizes |
| ⚡ **Vite-Powered** | Lightning-fast HMR dev server and optimised production builds |
| 🐳 **Docker Support** | Multi-stage Docker build with Nginx serving the production bundle |
| 🔒 **Type-Safe Data Layer** | All content served through a validated, fully-typed local DAL |

---

## 🧰 Tech Stack

### Languages
![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![C++](https://img.shields.io/badge/C++-00599C?style=flat-square&logo=c%2B%2B&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Dart](https://img.shields.io/badge/Dart-0175C2?style=flat-square&logo=dart&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![MATLAB](https://img.shields.io/badge/MATLAB-0076A8?style=flat-square&logo=mathworks&logoColor=white)

### Frameworks & Libraries
![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)

### Tools & Infrastructure
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## 🗂️ Project Structure

```
portfolio/
├── src/
│   ├── app.tsx                    # Root SPA layout & loader orchestration
│   ├── tailwind.css               # Global theme tokens & Tailwind utilities
│   ├── features/                  # Section-level feature components
│   │   ├── LandingSection.tsx     # Hero section (profile, floating icons)
│   │   ├── ProfileBIO.tsx         # Name, title, and bio text
│   │   ├── ProfileImageCarousel.tsx  # Swiper-powered image carousel
│   │   ├── SkillsSection.tsx      # Skills with category grouping
│   │   ├── ProjectsSection.tsx    # Project cards grid
│   │   └── ContactSection.tsx     # Contact & social links
│   ├── shared/
│   │   └── components/            # Reusable UI components (NavBar, Footer, …)
│   ├── data/
│   │   ├── profile.json           # Name, title, bio, profile images
│   │   ├── skills.json            # Languages, frameworks, tools + icons
│   │   ├── projects.json          # Project entries with images & tools
│   │   ├── socialLinks.json       # Social platform links
│   │   ├── quickLinks.json        # Nav section references
│   │   ├── cv.json                # CV download config
│   │   └── data-access/
│   │       └── access.data.ts     # Typed DAL — single source of truth
│   └── utils/                     # Helper utilities
├── public/                        # Static assets
├── dockerfile                     # Multi-stage Docker build
├── docker-compose.yml             # Local container orchestration
├── vite.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **npm** ≥ 10
- **Docker** *(optional — for containerised deployment)*

---

### 🖥️ Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Dilhara11/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (with HMR)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

### 🏗️ Production Build

```bash
# Type-check and build optimised output to /dist
npm run build

# Preview the production bundle locally
npm run preview
```

---

### 🐳 Docker

```bash
# Build and run with Docker Compose (serves on port 8080)
docker-compose up --build

# Or build and run manually
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

### 🧪 Tests & Linting

```bash
# Run unit tests (Vitest)
npm test

# Lint source files (ESLint)
npm run lint
```

---

## 📐 Architecture & Design Principles

- **Single-Page Application** — all sections rendered on one page; in-page anchor navigation via `getNavLinks()`.
- **Data Access Layer** — all content is read exclusively from `src/data/data-access/access.data.ts`. No data is hard-coded in components.
- **Component hierarchy** — container/section components call the DAL and pass typed props down to pure presentational children.
- **Theme tokens** — colours, fonts, and spacing are defined once in `src/tailwind.css` and consumed via Tailwind utilities throughout.
- **Mobile-first** — layouts are designed for small screens first and progressively enhanced for larger viewports.

---

## 📬 Connect

<div align="left">

[![GitHub](https://img.shields.io/badge/GitHub-Dilhara11-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dilhara11)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Achintha_Kaveen-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/achintha-kaveen-02b119313)

</div>

---

<div align="center">

Made with ❤️ by **Achintha Dilhara** · General Sir John Kotelawala Defence University

</div>
