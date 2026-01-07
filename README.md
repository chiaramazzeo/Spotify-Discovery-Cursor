# Spotify Discovery Prototype

A responsive music discovery prototype with dark-themed UI, built with React, TypeScript, and Tailwind CSS.

## Features

- 🎵 Music discovery interface with filterable recommendations
- 📱 Fully responsive design (mobile and desktop)
- 🎨 Dark theme UI matching the design specifications
- 🔍 Advanced filtering by Genre, Context, Year, and Origin
- 💫 Interactive components with smooth transitions

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── TopNavigation.tsx      # Top navigation bar
│   ├── BottomNavigation.tsx  # Mobile bottom navigation
│   ├── FilterPanel.tsx       # Filter sidebar/panel
│   ├── MusicCard.tsx         # Music recommendation card
│   └── FeaturedContent.tsx   # Featured content section
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
├── types.ts                  # TypeScript type definitions
├── data.ts                   # Sample data
└── index.css                 # Global styles
```

## Responsive Design

- **Mobile**: Collapsible filter panel, bottom navigation, single column layout
- **Tablet**: Two-column grid layout, side filter panel
- **Desktop**: Three-column grid layout, fixed side filter panel

## Technologies Used

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
