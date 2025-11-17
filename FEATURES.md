# OCR Application - Feature Documentation

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # App header with navigation and theme toggle
│   │   ├── Sidebar.tsx      # Responsive sidebar navigation
│   │   └── Layout.tsx       # Main layout wrapper
│   ├── ui/                  # 40+ shadcn-ui components
│   └── theme-provider.tsx   # Theme provider using next-themes
├── pages/
│   ├── Home.tsx            # Dashboard page
│   ├── ScanDocument/       # Document scanning page
│   │   ├── index.tsx
│   │   └── styles.css
│   ├── Documents/          # Document management page
│   │   ├── index.tsx
│   │   └── styles.css
│   ├── Images/             # Image gallery page
│   │   ├── index.tsx
│   │   └── styles.css
│   ├── History/            # Activity history page
│   │   ├── index.tsx
│   │   └── styles.css
│   ├── Folders/            # Folder management page
│   │   ├── index.tsx
│   │   └── styles.css
│   └── Settings/           # Settings page
│       ├── index.tsx
│       └── styles.css
├── config/
│   └── routes.tsx          # Centralized route configuration
├── lib/
│   ├── utils.ts            # Utility functions
│   └── query-client.tsx    # TanStack Query setup
└── index.css               # Global styles with theme variables
```

## Installed Dependencies

### Core Libraries
- **React 19** - Latest React with modern hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **React Router DOM** (v7.9.6) - Client-side routing
- **TailwindCSS v4** - Utility-first CSS

### UI Libraries
- **shadcn-ui** - 40+ accessible UI components
- **Lucide React** - Icon library
- **Radix UI** - Headless UI primitives

### Data Management
- **TanStack Query** (v5.90.9) - Server state management
- **TanStack Table** (v8.21.3) - Table/data grid

### Theme Management
- **next-themes** (v0.4.6) - Theme switching (dark/light mode)

## Theme System (Dark & Light Mode)

### Implementation
The application uses `next-themes` for theme management with three modes:
- **Light Mode** - Clean, bright interface
- **Dark Mode** - Easy on the eyes
- **System** - Follows OS preference

### Features
1. **Header Toggle** - Quick theme switch button in header (Sun/Moon icon)
2. **Settings Page** - Full theme configuration with dropdown
3. **Persistent** - Theme preference saved in localStorage
4. **CSS Variables** - All colors defined with OKLCH color space
5. **No Flash** - Prevents flash of wrong theme on page load

### Using Theme in Components
```tsx
import { useTheme } from 'next-themes';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </button>
  );
}
```

## Pages Overview

### 1. Dashboard (Home)
- **Path:** `/`
- **Features:**
  - Welcome message
  - Feature cards
  - Interactive counter demo
  - Tech stack display

### 2. Scan Document
- **Path:** `/scan`
- **Features:**
  - Drag & drop file upload
  - Multiple file support
  - Upload progress tracking
  - Processing status indicators
  - Extracted text display
  - Recent scans tab
  - Supports: PDF, JPG, PNG, DOC, DOCX

### 3. Documents
- **Path:** `/documents`
- **Features:**
  - Document listing table
  - Search functionality
  - Filter by type (PDF, DOCX, etc.)
  - Status badges (processed, processing, failed)
  - Actions: View, Download, Delete
  - Responsive table design

### 4. Images
- **Path:** `/images`
- **Features:**
  - Grid and List view toggle
  - Image thumbnails
  - Search functionality
  - Status tracking
  - Actions: View, Download, Delete
  - Responsive grid layout

### 5. History
- **Path:** `/history`
- **Features:**
  - Timeline and Table view
  - Activity grouping by date
  - Filter by time period
  - Filter by type
  - Action tracking (uploaded, processed, deleted, downloaded)
  - Status indicators

### 6. Folders
- **Path:** `/folders`
- **Features:**
  - Folder creation dialog
  - Folder grid view
  - Folder browsing
  - File counts (documents & images)
  - Last modified dates
  - Color-coded folders
  - Nested folder content view

### 7. Settings
- **Path:** `/settings`
- **Features:**
  - **Profile:** Update personal information
  - **Notifications:** Email, Push, SMS preferences
  - **Preferences:** Theme selection, Language, Auto-save
  - **Security:** Password change, 2FA
  - **Advanced:** API key, Data export/delete

## Component Library (shadcn-ui)

### Form Components
- Input, Textarea, Checkbox, Radio Group, Switch, Slider, Select

### Layout Components
- Card, Separator, Tabs, Accordion, Collapsible, Resizable

### Navigation Components
- Dropdown Menu, Navigation Menu, Menubar, Context Menu, Breadcrumb

### Feedback Components
- Alert, Badge, Progress, Skeleton, Sonner (Toast), Tooltip, Hover Card

### Overlay Components
- Dialog, Sheet, Drawer, Popover

### Data Display
- Table, Avatar, Aspect Ratio, Calendar, Carousel

### Actions
- Button, Toggle, Toggle Group, Command Palette, Scroll Area, Pagination

## Responsive Design

All pages are fully responsive with:
- **Mobile:** Single column, hamburger menu, touch-friendly
- **Tablet:** 2-column grids, adaptive layouts
- **Desktop:** Multi-column, sidebar visible, optimized spacing

### Breakpoints (TailwindCSS v4)
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px

## Mock Data

All pages use mock data for demonstration:
- Simulated file uploads with progress
- Sample documents and images
- Activity history entries
- Folder structures
- Settings configurations

Ready for API integration - just replace mock data with API calls.

## Color System

### Light Mode
- Background: White/Light gray
- Primary: Blue (#1d8dff)
- Cards: White
- Text: Dark gray
- Borders: Light gray

### Dark Mode
- Background: Very dark gray
- Primary: Lighter blue
- Cards: Dark gray
- Text: Light gray/White
- Borders: Medium gray

All colors use OKLCH color space for better perceptual uniformity.

## Performance Optimizations

1. **Lazy Loading** - All pages are lazy-loaded using React.lazy()
2. **Code Splitting** - Automatic chunking by Vite
3. **Suspense** - Loading fallbacks with skeletons
4. **Tree Shaking** - Unused code removed
5. **TanStack Query** - Efficient data caching

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Fix lint errors
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check
```

## Next Steps

1. **API Integration**
   - Replace mock data with actual API calls
   - Use TanStack Query for data fetching
   - Add error handling and loading states

2. **OCR Service**
   - Integrate OCR API (Tesseract.js, Google Vision, AWS Textract, etc.)
   - Add language detection
   - Support multiple OCR engines

3. **Authentication**
   - Add user login/signup
   - Implement JWT authentication
   - Protect routes

4. **File Storage**
   - Connect to cloud storage (AWS S3, Firebase Storage, etc.)
   - Handle large file uploads
   - Implement CDN

5. **Features to Add**
   - Export functionality (PDF, TXT, CSV)
   - Batch processing
   - OCR accuracy metrics
   - Search within extracted text
   - Collaborative features
   - File versioning

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic HTML

---

**Version:** 1.0.0  
**Last Updated:** November 2024

