# CivicPulse — Client

The frontend application of **CivicPulse**, a Smart City Infrastructure Management Platform that helps citizens report public infrastructure issues and enables municipal authorities to manage, monitor, and resolve them efficiently.

## 🚀 Overview

The CivicPulse client is built with Next.js and TypeScript, providing a responsive and user-friendly interface for different platform roles.

It supports four user roles:

- **Citizen** — Report infrastructure issues and track submitted reports.
- **Administrator** — Manage users, departments, staff, and platform operations.
- **Department Manager** — Review department-related issues and coordinate maintenance activities.
- **Maintenance Staff** — View assigned tasks, update work progress, and maintain work history.

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login with Better Auth.
- Role-based access and dashboard navigation.
- Protected pages and authenticated user sessions.
- Profile management.

### 👤 Citizen Dashboard
- Submit infrastructure issue reports.
- Upload issue images.
- Provide issue location information.
- View and manage personal reports.
- Track issue status and progress.
- Browse reported public issues.

### 🛡️ Administrator Dashboard
- Platform overview and analytics.
- User management.
- Department management.
- Maintenance staff management.
- Monitor reported issues and platform activities.

### 🏢 Department Manager Dashboard
- Department-specific issue overview.
- Monitor and review assigned department issues.
- Coordinate maintenance staff.
- Manage issue assignments and priorities.
- Track department work progress.

### 🧰 Maintenance Staff Dashboard
- View assigned maintenance tasks.
- Access issue details and location information.
- Update work progress and issue status.
- Add maintenance work notes.
- View completed and previous work history.

### 🎨 User Interface
- Responsive design for desktop, tablet, and mobile.
- Modern dashboard layouts.
- Interactive UI components.
- Smooth animations and transitions.
- Interactive maps using Leaflet.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| HeroUI | UI components |
| Lucide React | Icons |
| Gravity UI Icons | Additional icons |
| Better Auth | Authentication |
| React Leaflet | Interactive maps |
| Leaflet | Map integration |
| Motion | Animations |
| Lenis | Smooth scrolling |
| Three.js | 3D graphics |

## 📁 Folder Structure

```text
client/
│
├── public/
│   └── logo
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── citizen-all-issue/
│   │   ├── city-workflow/
│   │   ├── contact/
│   │   ├── create-issue/
│   │   ├── dashboard/
│   │   ├── faq/
│   │   ├── live-incident/
│   │   ├── map-smoke-test/
│   │   ├── unauthorized/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── homepage/
│   │   ├── map/
│   │   ├── provider/
│   │   ├── shared/
│   │   └── issueImageUpload
│   │
│   │
│   ├── lib/
│   │
│   ├── services/
│   │
│   │
│   └── types/
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
└── README.md
├── tsconfig.json
```


## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Gazi-Md-Salauddin/CivicPulse.git
```

### 2. Navigate to the Client Directory

```bash
cd CivicPulse/client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file inside the `client` directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_URL=http://localhost:3000
```

Add any other environment variables required by your actual client configuration.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |

## 🌐 Live Demo

**CivicPulse:** https://civicpulse-teal-nine.vercel.app

## 👨‍💻 Developer

**Gazi Md Salauddin**

- GitHub: https://github.com/Gazi-Md-Salauddin
- Project Repository: https://github.com/Gazi-Md-Salauddin/CivicPulse

## 📄 License

Copyright (c) 2026 Gazi Md Salauddin. All rights reserved.

This project is proprietary. Unauthorized copying, modification, distribution, or commercial use of this project's code is not permitted without prior written permission.

---

<p align="center">
  Built with ❤️ for smarter and better communities.
</p>