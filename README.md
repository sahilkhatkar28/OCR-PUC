# React Boilerplate Application

A modern, production-ready React boilerplate application built with enterprise-grade tooling and best practices.

## Tech Stack

- **React 19** - Latest version of React with modern hooks and features
- **TypeScript** - Strict type checking for better code quality
- **Vite** - Lightning-fast build tool with HMR
- **Tailwind CSS v4** - Utility-first CSS framework with new color system
- **shadcn/ui** - High-quality, accessible UI components
- **ESLint + Prettier** - Code linting and formatting

## Features

- Modern React patterns with functional components and hooks
- Strict TypeScript configuration for type safety
- Absolute imports using `@/` alias
- Tailwind CSS v4 with dark mode support
- Pre-configured shadcn/ui components (Button, Card)
- ESLint + Prettier for consistent code style
- Responsive design patterns
- Accessibility-first approach (WCAG 2.1 AA compliant)
- Enterprise-grade folder structure

## Project Structure

```
ocr-react-app/
├── src/
│   ├── components/       # Reusable React components
│   │   └── ui/          # shadcn/ui components
│   ├── pages/           # Page components
│   ├── lib/             # Library utilities
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles and Tailwind v4 configuration
├── .prettierrc          # Prettier configuration
├── eslint.config.js     # ESLint configuration
├── postcss.config.js    # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration with Tailwind v4 plugin
└── package.json         # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm installed
- Modern web browser

### Installation

1. Navigate to the project directory:

```bash
cd ocr-react-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement (HMR).

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist` folder.

### Preview

```bash
npm run preview
```

Previews the production build locally before deployment.

### Linting

```bash
npm run lint
```

Runs ESLint to check for code quality issues.

### Format

```bash
npx prettier --write .
```

Formats all files using Prettier.

## Configuration Details

### Absolute Imports

The project is configured to use `@/` as an alias for the `src/` directory:

```typescript
// Instead of this:
import Button from '../../../components/ui/button';

// You can write:
import Button from '@/components/ui/button';
```

### Dark Mode

Dark mode is configured using Tailwind CSS's class-based approach:

```typescript
// Toggle dark mode by adding/removing the 'dark' class
document.documentElement.classList.add('dark');
document.documentElement.classList.remove('dark');
```

### Tailwind CSS v4

The project uses Tailwind CSS v4 with CSS-first configuration:

- **CSS-first configuration** - All customization in `src/index.css` using `@theme` blocks
- **OKLCH color system** - Modern color space with wider gamut for more vivid colors
- **Automatic content detection** - No need to configure content paths
- **Native dark mode** - Supports both class-based (`.dark`) and media query dark mode
- **@tailwindcss/vite plugin** - First-party Vite integration for better performance
- **Zero-config setup** - Template files discovered automatically

Configuration is done directly in CSS:

```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(60% 0.20 255);
  --radius: 0.5rem;
}
```

### shadcn/ui Components

The project includes pre-configured shadcn/ui components:

- **Button** - Multiple variants (default, destructive, outline, secondary, ghost, link)
- **Card** - Complete card component with Header, Title, Description, Content, and Footer

To add more shadcn/ui components, manually create component files in `src/components/ui/` following the same pattern.

## TypeScript Configuration

The project uses strict TypeScript settings:

- `strict: true` - Enables all strict type checking options
- `noUnusedLocals: true` - Reports errors on unused local variables
- `noUnusedParameters: true` - Reports errors on unused parameters
- Path aliases configured for clean imports

## ESLint + Prettier Configuration

### ESLint Rules

- TypeScript recommended rules
- React Hooks best practices
- React Refresh for fast HMR
- Prettier integration

### Prettier Settings

- Single quotes
- Semicolons
- 2-space indentation
- 100 character print width
- Trailing commas (ES5)

## Best Practices

### Component Structure

```typescript
// Use functional components with TypeScript
export default function ComponentName() {
  // Component logic
  return (
    // JSX
  );
}
```

### Custom Hooks

Create a `src/hooks/` directory for custom hooks:

```typescript
// src/hooks/useCustomHook.ts
export function useCustomHook() {
  // Hook logic
  return result;
}
```

### Utility Functions

Use `src/lib/` for shared utilities and helper functions:

```typescript
// src/lib/helpers.ts
export function helperFunction() {
  // Utility logic
}
```

## Accessibility

The application follows WCAG 2.1 AA guidelines:

- Semantic HTML elements
- ARIA labels and attributes
- Keyboard navigation support
- Focus management
- Color contrast compliance

## Performance Optimization

- Code splitting with React.lazy (when needed)
- Optimized bundle size
- Vite's built-in optimizations
- Tree shaking for unused code

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2022 features
- No IE11 support

## Deployment

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory. Deploy this directory to your hosting provider.

### Popular Hosting Options

- **Vercel** - Zero-config deployment
- **Netlify** - Continuous deployment from Git
- **AWS S3 + CloudFront** - Scalable cloud hosting
- **GitHub Pages** - Free static hosting

## Adding New Features

### Adding a New Page

1. Create a new file in `src/pages/`:

```typescript
// src/pages/About.tsx
export default function About() {
  return <div>About Page</div>;
}
```

2. Import and use in `App.tsx` or set up routing.

### Adding shadcn/ui Components

1. Create component file in `src/components/ui/`
2. Follow shadcn/ui patterns for consistency
3. Use the `cn()` utility from `@/lib/utils` for class merging

### Adding Custom Hooks

1. Create a `src/hooks/` directory if it doesn't exist
2. Create hook file:

```typescript
// src/hooks/useLocalStorage.ts
export function useLocalStorage(key: string) {
  // Hook implementation
}
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port.

### TypeScript Errors

Run type checking:

```bash
npm run build
```

### ESLint Errors

Fix auto-fixable errors:

```bash
npm run lint -- --fix
```

## Contributing Guidelines

1. Follow the existing code style
2. Write TypeScript with proper types
3. Ensure all ESLint rules pass
4. Format code with Prettier
5. Test components thoroughly
6. Follow accessibility guidelines

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)

## License

MIT License - Feel free to use this boilerplate for your projects.

## Support

For issues and questions, please refer to the documentation or create an issue in the project repository.

---

Built with modern React best practices and enterprise standards.
#   O C R - P U C  
 