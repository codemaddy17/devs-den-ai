# Dev's Den 🌌

**Dev's Den** is an AI-powered, cinematic developer productivity workspace designed for students, software engineers, and tech teams. It features a sleek, futuristic SaaS-style interface combining a neon green, matte black, and white color palette with ultra-premium, GPU-optimized Framer Motion animations.

![Dev's Den Dashboard](public/og-image.png) *(Note: Replace with actual screenshot)*

## ✨ Key Features

- **Cinematic Dashboard**: A bento-grid style dashboard featuring fully interactive charts (Recharts), dynamic contribution heatmaps, and stat cards that tilt in 3D space based on mouse position.
- **Advanced Motion Design**: Integrates bespoke spring physics and cinematic easing curves for fluid page transitions, staggered reveals, and layout shifts inspired by top-tier SaaS products (like Linear, Vercel, and ReactBits).
- **AI Workspace**: A built-in chat interface simulating an intelligent coding assistant with markdown support, syntax-highlighted code blocks, one-click copy, and cinematic streaming effects.
- **Drag & Drop Task Management**: A Kanban-style task board with fluid layout animations, filtering, and priority tagging.
- **Premium Micro-Interactions**:
  - **Custom Physics Cursor**: A glowing orb that trails the mouse and expands intelligently when hovering over interactive elements.
  - **Aurora Backgrounds**: Dynamic, organic gradient meshes with fuzzy SVG noise overlays for an immersive, tactile aesthetic.
  - **Spotlight Cards**: Mouse-tracking radial gradient "spotlights" that highlight card borders on hover.
  - **Magnetic Buttons**: Call-to-action buttons that gently pull toward your cursor using spring physics.
  - **Split Text Reveals**: Staggered, character-by-character text reveal animations with cinematic blur.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (v4) + Vanilla CSS (`index.css`) for core design tokens
- **Animation Engine**: Framer Motion (GPU-accelerated, custom spring variants)
- **State Management**: Zustand
- **Routing**: React Router DOM (v6)
- **Icons**: Lucide React
- **Data Visualization**: Recharts

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/codemaddy17/devs-den-ai.git
   cd devs-den-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📁 Project Structure

```text
src/
├── animations/        # Custom Framer Motion variants and spring configurations
├── assets/            # Static images and icons
├── charts/            # Recharts data visualization components
├── components/        
│   ├── animations/    # Complex ReactBits-style motion components (Aurora, Spotlight, etc.)
│   ├── dashboard/     # Dashboard-specific components (StatCards, etc.)
│   ├── layout/        # Sidebar, Topbar
│   └── shared/        # Reusable UI (CustomCursor, MagneticButton, etc.)
├── constants/         # Mock data and configuration variables
├── hooks/             # Custom React hooks (e.g., useAnimatedCounter)
├── layouts/           # MainLayout and AuthLayout routing wrappers
├── pages/             # Core views (Dashboard, Tasks, AIWorkspace, Profile, etc.)
├── store/             # Zustand state stores (theme, tasks, ai, sidebar, etc.)
└── utils/             # Helper functions (e.g., tailwind class merging)
```

## 🎨 Design Philosophy

Dev's Den prioritizes **Visual Excellence** and a **Dynamic UX**:
*   **Color Palette**: True Matte Black (`#0a0a0a`), Neon Green (`#22c55e`), and Crisp White (`#ffffff`).
*   **Typography**: Clean, modern sans-serif fonts suitable for coding environments.
*   **Glassmorphism**: Extensive use of backdrop blurs (`backdrop-blur-xl`) paired with semi-transparent secondary backgrounds.
*   **Motion**: Avoids generic linear transitions in favor of mass-and-stiffness-based spring physics, ensuring interactions feel weighty, satisfying, and deeply polished.

## 📄 License

This project is open-source and available under the MIT License.
