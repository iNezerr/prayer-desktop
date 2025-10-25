# Prayer Time Tracker - Desktop App

Desktop application for tracking prayer time and sessions, built with Electron + React + TypeScript.

## Features

- Timer for tracking prayer sessions
- Local storage with offline support
- Sync with Supabase backend
- Cross-platform (Windows, macOS, Linux)

## Tech Stack

- **Electron** - Desktop application framework
- **React** - UI library
- **TypeScript** - Type-safe development
- **Webpack** - Module bundler (via Electron Forge)
- **Jest** - Testing framework
- **Prettier** - Code formatting
- **ESLint** - Code linting

## Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Run tests with coverage
npm test:coverage
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format

# Check formatting
npm run format:check
```

### Building

```bash
# Package the app
npm run package

# Create distributable installers
npm run make
```

## Project Structure

```
src/
  ├── __tests__/        # Test files
  ├── App.tsx           # Main React component
  ├── index.ts          # Electron main process
  ├── renderer.ts       # Electron renderer process
  ├── preload.ts        # Preload script
  ├── index.html        # HTML template
  ├── index.css         # Global styles
  ├── global.d.ts       # TypeScript declarations
  └── setupTests.ts     # Jest setup
```

## Sprint Progress

- [x] Sprint 0.2: Setup Electron + React + TypeScript boilerplate
- [ ] Sprint 1: Database & Auth Setup
- [ ] Sprint 2: Core Timer & Local Sessions
- [ ] Sprint 3: Sync with Supabase
- [ ] Sprint 4: Dashboard & Statistics
- [ ] Sprint 5: Topics & Goals
- [ ] Sprint 6: Reports, Export & Notifications
- [ ] Sprint 7: Polish, CI, and Release

## License

MIT
