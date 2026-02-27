# Nexus SaaS Analytics Dashboard

Nexus is a modern, high-performance SaaS Analytics Dashboard built with a focus on premium aesthetics and user experience. It features a custom "Apple Liquid Glass" design language, bringing soft translucency, frosted glass effects, and dynamic micro-animations to the web.

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix primitives)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Theming**: `next-themes` (Dark, Light, and System modes)

## ✨ Key Features

- **Liquid Glass Aesthetic**: Custom translucent UI combining frosted glass cards with a dynamic mesh gradient background.
- **Advanced Data Visualization**: Fully animated and responsive Area, Bar, and Line charts courtesy of Recharts and Framer Motion.
- **Dark Mode Support**: Seamless transitioning between Daylight and Deep Sea (Dark) modes, altering the mesh gradient and preserving glass contrast.
- **UX Maturity**: Page transitions, card hover physics, and intelligent `Skeleton` loading states are employed to make navigating the app feel native and snappy.
- **Localization**: Dashboard mock data is formatted for Indian scale metrics (Lakhs, Crores) and INR (₹).
- **Core Pages**:
  - `/` (Overview Dashboard)
  - `/analytics` (In-depth Chart Views)
  - `/users` (Paginating and Searchable User Table)
  - `/settings` (Preferences, Notifications, and Billing config)

## 🛠️ Project Workflow & Architecture

### 1. Theming & Styling (`globals.css` & `tailwind.config.ts`)
The project uses custom CSS variables within `globals.css` to govern the Light and Dark mode palettes. Tailwind utility classes like `.glass`, `.glass-panel`, `.glass-card`, and `.liquid-glow` have been specifically authored to inject the backdrop-blur and soft rim-lighting required for the Liquid Glass effect.

### 2. Layouts & Navigation (`src/app/layout.tsx` & `src/components/layout/`)
Next.js 14's nested layout system is utilized to persistently wrap the application with the `Sidebar` and `Navbar`. The layout is wrapped by a `ThemeProvider` (from `next-themes`) which handles client-side hydration for dark mode preferences safely. 

### 3. Page Transitions (`src/app/template.tsx`)
A Next.js `template.tsx` file wraps page content in a `motion.div`. Unlike `layout.tsx`, `template.tsx` remounts on every navigation, allowing Framer Motion to fire a smooth "spring up" entrance animation natively every time you change routes.

### 4. Component Splitting (`src/components/dashboard/`)
The heavier logic is compartmentalized into client components:
- `StatCard`: Leverages `motion.div` for hover scaling.
- `Charts`: Contains wrappers around `ResponsiveContainer` allowing charts to be both fluid and animated.
- `UsersTable`: Contains its own state for active Search filtering and pagination slice logic.

## 📦 Getting Started

### Prerequisites

Ensure you have Node.js (v18.x or later) installed on your system.

### Installation

1. Clone or download the repository.
2. Install the dependencies:

```bash
npm install
```

### Running the Development Server

1. Start the dev server:

```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
3. Use the Sun/Moon toggle in the top right Navbar to switch between Light and Dark mode!

## 📄 License

This project is created for demonstration and learning purposes. Feel free to fork and utilize the code as a foundation for your own Next.js SaaS applications!
