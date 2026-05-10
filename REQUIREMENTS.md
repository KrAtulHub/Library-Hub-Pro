# Project Requirements & Dependencies

## System Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher (or yarn/pnpm)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Core Dependencies

### Framework & Build
- **react**: ^19.2.0 - UI library
- **react-dom**: ^19.2.0 - React DOM rendering
- **vite**: Latest - Lightning-fast build tool
- **typescript**: - Type safety

### Routing & Navigation
- **@tanstack/react-router**: ^1.168.25 - Advanced routing
- **@tanstack/react-start**: ^1.167.50 - Full-stack React framework

### State Management
- **zustand**: ^5.0.13 - Lightweight state management
- **@tanstack/react-query**: ^5.83.0 - Server state management

### UI & Components
- **@radix-ui/***: Accessible UI components library including:
  - react-dialog, react-select, react-dropdown-menu
  - react-accordion, react-tabs, react-popover
  - react-alert-dialog, react-checkbox, react-radio-group
  - react-scroll-area, react-slider, react-switch, react-tooltip

### Styling
- **tailwindcss**: ^4.2.1 - Utility-first CSS framework
- **@tailwindcss/vite**: ^4.2.1 - Tailwind CSS Vite plugin
- **tailwind-merge**: ^3.5.0 - Merge Tailwind classes
- **class-variance-authority**: ^0.7.1 - Class name generation

### Forms & Validation
- **react-hook-form**: ^7.71.2 - Performant form management
- **@hookform/resolvers**: ^5.2.2 - Form resolvers
- **zod**: ^3.24.2 - TypeScript-first schema validation

### UI Utilities
- **lucide-react**: ^0.575.0 - Icon library
- **recharts**: ^2.15.4 - Composable charting library
- **date-fns**: ^4.1.0 - Date manipulation
- **react-day-picker**: ^9.14.0 - Date picker
- **embla-carousel-react**: ^8.6.0 - Carousel component
- **react-resizable-panels**: ^4.6.5 - Resizable panels
- **cmdk**: ^1.1.1 - Command menu component
- **sonner**: ^2.0.7 - Toast notifications
- **vaul**: ^1.1.2 - Drawer component
- **input-otp**: ^1.4.2 - OTP input component

### Server & Deployment
- **@cloudflare/vite-plugin**: ^1.25.5 - Cloudflare Workers integration

### Utilities
- **clsx**: ^2.1.1 - Conditional className utility
- **tw-animate-css**: ^1.3.4 - Tailwind CSS animations

## Development Dependencies

- **@vitejs/plugin-react**: ^5.0.4 - React Fast Refresh for Vite
- **@types/node**: ^22.16.5 - Node.js type definitions
- **@types/react**: ^19.2.0 - React type definitions
- **@types/react-dom**: ^19.2.0 - React DOM type definitions
- **eslint**: ^9.32.0 - JavaScript linter
- **eslint-config-prettier**: ^10.1.1 - ESLint Prettier config
- **eslint-plugin-prettier**: ^5.2.6 - ESLint Prettier plugin
- **eslint-plugin-react-hooks**: ^5.2.0 - React Hooks linting
- **prettier**: - Code formatter

## Installation

All dependencies are listed in `package.json` and can be installed with:

```bash
npm install
```

## Updating Dependencies

To check for outdated packages:

```bash
npm outdated
```

To update all packages to their latest versions:

```bash
npm update
```

To update a specific package:

```bash
npm install package-name@latest
```

## Peer Dependencies

Ensure all peer dependencies are compatible:

```bash
npm ls
```

## Notes

- **Bun Support**: This project can also use Bun package manager
- **Cloudflare Workers**: Optional integration for serverless deployment
- **Monorepo Ready**: Structure supports scalability

---

For more information, see [package.json](package.json)
