# Travel Buddy – Trip Planner

A beautiful, React Native Expo application for planning and managing your trips with itinerary planning, expense tracking, photo gallery, and currency conversion.

## Features

- **Trip Management**
  - Create and manage multiple trips
  - Set destinations, dates, and budgets
  - Beautiful cover images for each trip
  - Trip status tracking (Upcoming, Ongoing, Completed)

- **Daily Itinerary Planner**
  - Plan activities for each day
  - Set time slots for activities
  - Add locations and notes
  - Timeline view of your day

- **Expense Tracker**
  - Track expenses by category
  - Automatic budget progress tracking
  - Currency conversion support
  - Categorized expense reports

- **Photo Gallery**
  - Upload multiple photos per trip
  - Grid view with full-screen preview
  - Camera and library support
  - Image management

- **Currency Conversion**
  - Real-time exchange rates
  - Support for 10+ popular currencies
  - Automatic total calculation
  - Offline rate caching

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Clone and navigate to the project:**
```bash
cd travel-buddy
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install Expo CLI globally (if not already installed):**
```bash
npm install -g expo-cli
```

4. **Start the development server:**
```bash
npm start
```

5. **Run on your platform:**
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Screens Overview

### Main Screens

1. **Trip List (Home)**
   - View all your trips
   - Filter by status (upcoming/ongoing/completed)
   - Quick access to trip details
   - Create new trip FAB

2. **Create Trip**
   - Trip name and destination
   - Date range selector
   - Budget and currency
   - Cover photo upload

3. **Trip Details**
   - Overview of trip information
   - Quick stats (days, expenses, photos)
   - Access to itinerary, expenses, and gallery

4. **Itinerary Planner**
   - Day-by-day planning
   - Add/edit/delete activities
   - Time-based scheduling
   - Location tracking

5. **Expense Tracker**
   - Add expenses with categories
   - View expense breakdown
   - Budget progress bar
   - Currency conversion

6. **Photo Gallery**
   - Grid view of all photos
   - Upload from camera or library
   - Full-screen viewer
   - Delete photos

## Project Structure

```
travel-buddy/
├── app/                      # Expo Router screens
│   ├── (tabs)/              # Tab-based navigation
│   │   ├── index.tsx        # Trip list screen
│   │   ├── explore.tsx      # Explore destinations
│   │   └── profile.tsx      # User profile
│   └── trip/                # Trip-related screens
│       ├── [id].tsx         # Trip details
│       ├── create.tsx       # Create trip
│       ├── itinerary.tsx    # Itinerary planner
│       ├── expenses.tsx     # Expense tracker
│       └── gallery.tsx      # Photo gallery
├── components/              # Reusable components
│   ├── ui/                  # UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── DatePicker.tsx
│   ├── trips/              # Trip components
│   ├── itinerary/          # Itinerary components
│   ├── expenses/           # Expense components
│   └── gallery/            # Gallery components
├── services/               # Business logic
│   ├── storage.service.ts  # AsyncStorage wrapper
│   ├── currency.service.ts # Currency conversion
│   └── image.service.ts    # Image handling
├── store/                  # State management
│   └── tripStore.ts        # Zustand store
├── utils/                  # Utility functions
│   ├── dateHelpers.ts      # Date formatting/calculations
│   ├── validation.ts       # Form validation
│   └── currencyHelpers.ts  # Currency utilities
├── constants/              # App constants
│   ├── theme.ts           # Colors, typography, spacing
│   └── categories.ts      # Expense categories
└── types/                  # TypeScript types
    └── index.ts           # Type definitions
```

## Design System

### Colors
- Primary: Indigo (#4F46E5)
- Secondary: Pink (#EC4899)
- Success: Green (#10B981)
- Warning: Amber (#F59E0B)
- Error: Red (#EF4444)

### Typography
- Headings: Poppins (Bold/Semibold)
- Body: System Default (Regular)
- Captions: System Default (Regular, smaller)

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

## Configuration

### Currency API
The app uses the ExchangeRate-API for currency conversion:
```typescript
// services/currency.service.ts
const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest';
```

### Storage
Data is persisted using AsyncStorage:
- Trips data
- Currency rate cache (24-hour validity)
- User preferences

## Dependencies

### Core
- `expo` - Expo framework
- `react-native` - React Native
- `expo-router` - File-based routing

### State Management
- `zustand` - Lightweight state management

### Storage & Data
- `@react-native-async-storage/async-storage` - Local storage
- `axios` - HTTP client for API calls

### Media
- `expo-image-picker` - Image selection
- `expo-file-system` - File operations

### UI Components
- `@expo/vector-icons` - Icon library
- `@react-native-community/datetimepicker` - Date/time picker


