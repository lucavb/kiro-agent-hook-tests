# Project Structure

## Root Directory

- `src/` - Application source code
- `public/` - Static assets and translation files
- Configuration files at root level

## Source Code Organization (`src/`)

- `App.tsx` - Main application component
- `main.tsx` - Application entry point
- `i18n.ts` - Internationalization configuration
- `assets/` - Static assets (images, icons)
- `*.css` - Component and global styles

## Internationalization Structure (`public/locales/`)

```
public/locales/
├── en/translation.json    # English translations
├── de/translation.json    # German translations
├── fr/translation.json    # French translations
└── es/translation.json    # Spanish translations
```

## Key Conventions

### Translation Keys

- Use camelCase for translation keys (`appTitle`, `taskPlaceholder`)
- Pluralization follows i18next convention (`taskCount`, `taskCount_plural`)
- Interpolation uses double braces (`{{count}}`)

### Component Structure

- Functional components with TypeScript interfaces
- React hooks for state management (`useState`)
- `useTranslation` hook for i18n access

### File Naming

- React components: PascalCase with `.tsx` extension
- Configuration files: kebab-case or camelCase
- Translation files: `translation.json` in language folders

### Import Organization

- External libraries first
- Internal components and utilities
- CSS imports last
- i18n configuration imported in main.tsx
