# Weather App Project Bootstrap Plan

## Overview
Set up a web-based weather app prototype that mimics a mobile UI, initialize it as a git repo, and prepare it to connect to the provided GitHub remote, without yet implementing business logic.

## Goals
- Create a modern web project that feels like a mobile app prototype for a future mobile weather app
- Use React with Vite and pnpm as the package manager
- Prepare git initialization and GitHub remote setup for `https://github.com/miss-dino/weatherapp-test.git`
- Do not implement any weather API or business logic yet – only scaffolding, UI shell, and project configuration

## Implementation Steps

### 1. Initialize Vite + React + TypeScript Project
- Run `pnpm create vite . --template react-ts` in the current directory to scaffold the project
- This will create the base structure with:
  - `package.json` with React, TypeScript, and Vite dependencies
  - `vite.config.ts` for Vite configuration
  - `tsconfig.json` and `tsconfig.app.json` for TypeScript config
  - `index.html` as the entry point
  - Basic `src/` structure with `main.tsx` and `App.tsx`

### 2. Install and Configure Tailwind CSS
- Install Tailwind CSS and its dependencies: `pnpm add -D tailwindcss postcss autoprefixer`
- Initialize Tailwind config: `pnpm exec tailwindcss init -p`
- Configure `tailwind.config.js` for content paths (`src/**/*.{js,ts,jsx,tsx}`)
- Update `src/index.css` to include Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`)
- Add base mobile-friendly styles (full viewport height, smooth scrolling)

### 3. Create Mobile-First UI Shell Structure
- **`src/components/MobileFrame.tsx`**
  - Wrapper component that centers a phone-like frame (~390px wide) on desktop
  - Full viewport background with gradient (blue sky theme)
  - Rounded corners and shadow to simulate device frame
  - Handles safe-area insets for mobile browsers

- **`src/components/WeatherScreenShell.tsx`**
  - Main weather screen component with placeholder UI matching the iOS design reference
  - Structure includes:
    - Status bar area (time, battery, signal indicators - placeholder)
    - Location header ("My Location" / "TANGERANG" - hardcoded)
    - Large temperature display ("32°" - hardcoded)
    - Condition text ("Sunny" - hardcoded)
    - High/Low temps ("H:35° L:23°" - hardcoded)
    - Weather summary text (hardcoded placeholder)
    - Horizontal scrollable hourly forecast strip (3-5 placeholder items)
    - 10-day forecast list (placeholder rows with day names, icons, temp bars)
  - Uses Tailwind classes for styling and layout
  - No data fetching - purely presentational

- **`src/components/HourlyForecast.tsx`**
  - Horizontal scrollable list component
  - Placeholder items showing time, icon, temperature
  - Includes sunset indicator placeholder

- **`src/components/DailyForecast.tsx`**
  - Vertical list component for 10-day forecast
  - Placeholder rows with:
    - Day name
    - Weather icon placeholder
    - Low/high temperatures
    - Visual temperature range bar (gradient bar with dot indicator)

### 4. Update App Component
- Modify `src/App.tsx` to render `MobileFrame` containing `WeatherScreenShell`
- Remove default Vite template content
- Ensure proper TypeScript types

### 5. Project Configuration Files
- **`.gitignore`**
  - Standard Node.js ignores (`node_modules/`, `dist/`, etc.)
  - Vite build outputs
  - IDE files (`.vscode/`, `.idea/`, etc.)
  - OS files (`.DS_Store`, `Thumbs.db`)
  - Environment files (`.env.local`, `.env.*.local`)

- **`README.md`**
  - Project description and purpose
  - Prerequisites (Node.js, pnpm)
  - Installation instructions (`pnpm install`)
  - Development commands (`pnpm dev`, `pnpm build`, `pnpm preview`)
  - Git/GitHub setup instructions:
    - How to initialize git (if not already done)
    - How to add the remote: `git remote add origin https://github.com/miss-dino/weatherapp-test.git`
    - How to push first commit: `git branch -M main && git push -u origin main`
  - Project structure overview
  - Future development notes

- **`vite.config.ts`**
  - Ensure React plugin is configured
  - Set up proper build options for production
  - Configure base path if needed

### 6. Initialize Git Repository
- Run `git init` in the project directory
- Create initial commit with all scaffolded files
- Document the GitHub remote setup in README (don't push yet - user will do this)

### 7. Verify Project Setup
- Ensure `pnpm install` works correctly
- Verify `pnpm dev` starts the development server
- Check that the UI shell renders correctly in the browser
- Confirm TypeScript compilation works without errors

## File Structure
```
Weather app/
├── .gitignore
├── index.html
├── package.json
├── pnpm-lock.yaml
├── postcss.config.cjs
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    └── components/
        ├── MobileFrame.tsx
        ├── WeatherScreenShell.tsx
        ├── HourlyForecast.tsx
        └── DailyForecast.tsx
```

## Design Notes
- The UI shell will match the iOS weather app design from the provided screenshot
- Use a blue gradient background to simulate sky
- White text for good contrast
- Rounded corners and card-based layouts
- Horizontal scrolling for hourly forecast
- Temperature range bars with gradient colors (orange to red)
- Mobile-first responsive design that works well on desktop too

## Dependencies
- **React** + **React DOM** (via Vite template)
- **TypeScript** (via Vite template)
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **PostCSS** + **Autoprefixer** (CSS processing)

## Next Steps (After This Setup)
- Add weather API integration
- Implement real data fetching
- Add location services
- Add routing for multiple screens
- Add state management if needed
- Add animations and transitions
