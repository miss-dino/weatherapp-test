# Weather App

A modern web-based weather app prototype designed to mimic a mobile application interface. Built with React, TypeScript, Vite, and Tailwind CSS.

## Quick Start

**First time setup:**
1. **Install Node.js**: Download the LTS version from [nodejs.org](https://nodejs.org/)
   - Choose the macOS installer (.pkg file)
   - Run the installer and follow the prompts
   - Restart your terminal after installation
2. **Verify installation**: Open terminal and run:
   ```bash
   node --version
   npm --version
   ```
   Both should show version numbers (e.g., v20.x.x)
3. **Install dependencies**: In terminal, navigate to this directory and run:
   ```bash
   cd "/Users/andrea/Documents/Weather app"
   npm install
   ```
4. **Start the app**:
   ```bash
   npm run dev
   ```
5. **Open your browser** to the URL shown (usually `http://localhost:5173`)

## Prerequisites

- **Node.js** (v18 or higher recommended)
  - Download from [nodejs.org](https://nodejs.org/) - choose the macOS installer
  - After installation, restart your terminal
  - Verify installation: `node --version` and `npm --version`

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

## Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── MobileFrame.tsx       # Wrapper component for mobile-like frame
│   ├── WeatherScreenShell.tsx # Main weather screen UI shell
│   ├── HourlyForecast.tsx    # Horizontal scrollable hourly forecast
│   └── DailyForecast.tsx     # 10-day forecast list
├── App.tsx                   # Main app component
├── main.tsx                  # React entry point
└── index.css                 # Global styles with Tailwind
```

## Git & GitHub Setup

Git has been initialized and the remote has been added. To complete the setup:

1. Configure your git identity (if not already set globally):
```bash
git config user.email "your.email@example.com"
git config user.name "Your Name"
```

2. Add all files and create initial commit:
```bash
git add .
git commit -m "Initial commit: Weather app project setup"
```

3. Rename branch to main and push:
```bash
git branch -M main
git push -u origin main
```

Note: The GitHub remote has already been added: `https://github.com/miss-dino/weatherapp-test.git`

## Current Status

This is the initial project setup with a UI shell only. The app displays placeholder data matching the iOS weather app design. No real weather data or API integration is implemented yet.

## Future Development

- [ ] Integrate weather API (OpenWeatherMap, WeatherAPI, etc.)
- [ ] Add location services for automatic location detection
- [ ] Implement real-time weather data fetching
- [ ] Add search functionality for different locations
- [ ] Add routing for multiple screens (settings, search, etc.)
- [ ] Add state management (if needed)
- [ ] Add animations and transitions
- [ ] Add unit tests

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## License

MIT
