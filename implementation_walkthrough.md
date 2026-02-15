# IT Software Services Landing Page Implementation

I have implemented a premium, high-conversion landing page structure for your IT Software Services company. The design follows a modern aesthetic with "Deep Electric Blue" as the primary brand color, Slate Gray typography, and Emerald Green success accents.

## Key Features

### 1. Robust Theme Support
- **Light & Dark Mode**: Implemented using `next-themes` and Tailwind CSS.
- **Toggle Component**: A custom `ThemeToggle` component with Framer Motion animations for smooth transitions.
- **Color Sync**: The entire UI dynamically adjusts colors while maintaining brand consistency.

### 2. Premium Hero Section
- **Split-Screen Layout**:
  - **Left**: Features a catchy H1 with a "Deep Electric Blue" gradient, persuasive sub-text, and high-conversion CTA buttons.
  - **Right**: An abstract 3D glassmorphism element that simulates real-time tech metrics and data visualizations, creating a "Scalable" and "Premium" feel.
- **Entrance Animations**: Staggered entrance animations for all text and buttons using Framer Motion.
- **Interactive Elements**: Floating success/speed cards and subtle "blob" background animations.

### 3. Responsive Bento-Box Services Grid
- **Dynamic Layout**: A responsive grid where key services (like Web Development) take more space, creating visual hierarchy.
- **Glassmorphism Cards**: Cards feature border-glows, subtle gradients, and premium shadows.
- **Interactive Hovers**: Cards lift on hover and feature an "ArrowUpRight" icon revealing interaction possibilities.
- **Service Categories**:
  - **Web Development**: Focused on static, dynamic, and scalable apps.
  - **App Development**: Native/Cross-platform focus.
  - **Cloud Services**: Architecture and migration.
  - **Domain Management**: Security and DNS.
  - **WordPress Maintenance**: Specialized performance and security.

## Tech Stack
- **React/Next.js**: Core structure.
- **Tailwind CSS 4**: Modern utility-first styling with the new `bg-linear-*` syntax.
- **Framer Motion**: High-performance animations and interaction logic.
- **Lucide-react**: Premium icon set for consistent visual language.

## File Structure
- `src/app/user/page.tsx`: The main page assembly.
- `src/components/dashboard/user/Hero.tsx`: Hero section component.
- `src/components/dashboard/user/ServicesGrid.tsx`: Bento grid component.
- `src/components/dashboard/user/ThemeToggle.tsx`: Theme switcher component.
- `src/components/ThemeProvider.tsx`: Theme provider wrapper.
