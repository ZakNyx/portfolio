# ⚡ Zakaria Ihirri — Interactive Portfolio

A modern, high-performance, and visually stunning interactive portfolio website built using **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Motion** (Framer Motion). It features rich glassmorphic aesthetics, a custom dynamic cursor, magnetic interactions, custom typography, and support for both dark and light modes.

---

## ✨ Key Features

*   **Premium Glassmorphism**: Tailored translucent components using smooth gradients and modern styling tokens.
*   **Dual Theme Support**: Beautiful light and dark themes with persistent storage and a smooth toggle.
*   **Interactive Project Grid**:
    *   3D translation and hover effects.
    *   Custom-coded **animated border gradients** that transition smoothly on hover.
    *   Strict typography contrast control to guarantee readable text in both light and dark backgrounds.
*   **SVG Brand Badges**: Technologies showcased with high-quality, lightweight Devicon brand icons (no outdated emojis).
*   **Motion Transitions**: Page elements animate gracefully into view when scrolled, using custom intersection observer hooks.
*   **Custom Interface Polish**:
    *   Dynamic reactive cursor dot trailing user focus.
    *   Magnetic button micro-animations.
    *   Fully responsive layout built from the ground up for mobile, tablet, and desktop views.
*   **Fully Functional Contact Form**: Linked securely to **Formspree** with zero-exposure client keys.

---
## 🌐 Live Demo

*   Explore the portfolio online:

*   **https://zihirri.vercel.app/**

---
## 🛠️ Technology Stack

*   **Core**: React 18, TypeScript, Vite (HMR enabled)
*   **Styling**: Tailwind CSS, PostCSS, Custom Design System Tokens
*   **Animations**: Motion (Framer Motion), CSS keyframe transforms
*   **Typography**: *Cal* and *Inter* fonts

---

## 🚀 Getting Started

Follow these instructions to get the project up and running locally.

### Prerequisites

*   Node.js (v18.x or higher)
*   npm (v9.x or higher)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/ZakNyx/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a copy of `.env.example` named `.env` and enter your Formspree form key:
    ```bash
    cp .env.example .env
    ```
    Open `.env` and configure:
    ```env
    VITE_FORMSPREE_KEY=your_formspree_key_here
    ```

4.  **Start the Local Development Server**:
    ```bash
    npm run dev
    ```
    The website will be available at `http://localhost:5173`.

---

## 📦 Production & Deployment

To generate a fully optimized, production-ready build:

```bash
npm run build
```

This compiles TypeScript and outputs static assets inside the `dist/` directory.

### Free Hosting Deployments

*   **Vercel / Netlify**: Simply link your GitHub repository. The platform will automatically recognize the Vite setup, run `npm run build`, and deploy the `dist` folder.
*   **GitHub Pages**:
    Ensure the `base` path in your `vite.config.ts` matches your repository name, and use the `gh-pages` package to build and deploy your static build.
