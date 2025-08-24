# Technology Stack

## Core Technologies

- **React 19.1.1** - UI framework with modern hooks
- **TypeScript 5.8.3** - Type-safe JavaScript
- **Vite 7.1.2** - Build tool and dev server
- **i18next 25.4.2** - Internationalization framework
- **react-i18next 15.7.2** - React bindings for i18next

## Development Tools

- **ESLint 9.33.0** - Code linting with TypeScript support
- **@vitejs/plugin-react** - Vite React plugin with Fast Refresh

## Build System

Vite-based build system with TypeScript compilation.

## Common Commands

### Development

```bash
npm run dev          # Start development server
npm run preview      # Preview production build locally
```

### Build & Deploy

```bash
npm run build        # Build for production (TypeScript compile + Vite build)
```

### Code Quality

```bash
npm run lint         # Run ESLint on all files
```

## Project Configuration

- Uses ES modules (`"type": "module"`)
- TypeScript project references for app and node configs
- Vite handles HMR and fast refresh automatically
