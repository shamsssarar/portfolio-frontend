# SD. | Full-Stack Software Engineer Portfolio

> **The Architecture of Logic.** <br>
> A highly optimized, serverless personal portfolio showcasing full-stack capabilities, complex database architectures, and premium UI engineering.

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Site-0a0a0a?style=for-the-badge&logo=vercel)](https://shamssarar.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)](#)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-FF0055?style=for-the-badge&logo=framer)](#)

## 🏗️ Architecture & Philosophy

This portfolio is not a standard template. It is a custom-engineered web application designed to bridge the gap between rigorous backend logic (rooted in my BSc Mathematics background) and sleek, modern frontend design.

The aesthetic is dark, minimal, and highly interactive—featuring a hardware-accelerated HTML5 `<canvas>` digital rain matrix, scroll-linked parallax depth mapping, and complex asynchronous state management.

### Key Features

- **Decoupled Architecture:** The frontend is completely decoupled from the Node.js/Express backend, both operating in serverless environments via Vercel.
- **Smart Interactions:** Implements intersection observers and `framer-motion` for staggered fade-ups, scroll-driven parallax card layouts, and a dynamic "floating island" smart navigation bar.
- **Glassmorphism UI:** Strategic use of backdrop filters allows background logic to seamlessly bleed through foreground components without sacrificing readability.
- **Optimized Assets:** Full implementation of `next/image` for automatic device-specific resolution scaling (srcset) and WebP conversion.

## 💻 Tech Stack

**Frontend Engine**

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Motion/Physics:** Framer Motion
- **Icons:** Lucide React & Custom SVGs

**Backend System** _(Refer to the separate backend repository)_

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database ORM:** Prisma
- **Database:** PostgreSQL (Neon)

## 🚀 Projects Showcased

1.  **FoodHub Architecture:** A comprehensive food delivery backend featuring secure user authentication, complex relational order management, and real-time database updates.
2.  **Vehicle Rental System:** A scalable rental management platform handling inventory tracking, booking logic, and secure payment workflows.
3.  **AiMS Nation Portal:** An internal management system designed for an educational institution to track student progress and academic schedules.

## 🛠️ Local Development Setup

To run this project locally, ensure you have Node.js installed, then follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/shamsssarar/portfolio-frontend.git](https://github.com/shamsssarar/portfolio-frontend.git)
   cd portfolio-frontend
   ```
2. **Install dependencies:**

```bash
npm install
```

3. **Start the development server:**

```bash
npm run dev
```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the portfolio.

## 📡 Deployment

This application is deployed on the Vercel edge network. The continuous integration pipeline automatically builds and optimizes the Next.js application upon pushing to the main branch.

Environment variables and cross-origin resource sharing (CORS) are strictly configured to maintain a secure handshake with the dedicated portfolio API.

## 📬 Connect

- **LinkedIn:** [Shams Sarar](https://www.linkedin.com/in/shamss-sarar-6652902a7/)
- **GitHub:** [@shamsssarar](https://github.com/shamsssarar)

#

Designed and engineered by Shams Sarar.

