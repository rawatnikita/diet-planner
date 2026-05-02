# Vitality App

A production-ready React application for healthy meal planning and tracking.

## Architecture Overview

This is a modern React application built with:
- **React 18** with functional components and hooks
- **React Router** for navigation
- **TanStack Query (React Query)** for server state management
- **Tailwind CSS** for styling with a custom design system
- **Vite** for fast development and optimized builds

## Project Structure

```
src/
├── components/
│   ├── layout/          # App shell, navigation, page containers
│   ├── meals/           # Meal-related components (cards, selectors, etc.)
│   ├── ui/              # Reusable UI components (Button, Card, Badge, etc.)
│   └── weekly-plan/     # Weekly planning components
├── hooks/               # Custom React Query hooks
│   ├── useMeals.js
│   ├── useDailyPlan.js
│   └── useWeeklyPlan.js
├── pages/               # Page-level components
│   ├── DailyDietPlan.jsx
│   ├── MealDetail.jsx
│   └── AddToWeeklyPlan.jsx
├── services/            # API layer
│   ├── api.js          # API functions (currently mock data)
│   └── mockData.js     # Mock data for development
├── types/               # JSDoc type definitions
├── utils/               # Utility functions
│   ├── cn.js           # Tailwind class merging
│   └── formatters.js   # Date/number formatters
├── App.jsx
├── main.jsx
└── router.jsx
```

## API Contract

The frontend expects the following REST API endpoints. Currently using mock data, but ready to wire up to a real backend.

### Meals

```
GET /api/meals/:id
Response: {
  id: string,
  name: string,
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack',
  imageUrl: string,
  calories: number,
  prepTime: number,
  cookTime: number,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  macros: { protein: number, carbs: number, fats: number, fiber?: number },
  description: string,
  ingredients: [{ id: string, name: string, amount: string, icon?: string }],
  instructions: [{ step: number, title: string, description: string }],
  chefName?: string,
  chefAvatarUrl?: string,
  likes?: number,
  comments?: number
}

GET /api/meals?category=:category
Response: Meal[]
```

### Daily Plans

```
GET /api/daily-plans/:date  (YYYY-MM-DD)
Response: {
  date: string,
  meals: [{
    id: string,
    mealId: string,
    category: string,
    name: string,
    imageUrl: string,
    calories: number,
    prepTime: number
  }],
  totalCalories: number,
  targetCalories: number,
  percentageComplete: number,
  totalMacros: { protein: number, carbs: number, fats: number }
}

POST /api/daily-plans/:date
Body: { mealId: string, category: string }
Response: DailyPlan

PUT /api/daily-plans/:date/:mealId
Body: { action: 'remove' }
Response: DailyPlan
```

### Weekly Plans

```
GET /api/weekly-plan
Response: {
  monday: string[],      // Array of meal IDs
  tuesday: string[],
  wednesday: string[],
  thursday: string[],
  friday: string[],
  saturday: string[],
  sunday: string[]
}

POST /api/weekly-plan/:day
Body: { mealId: string }
Response: WeeklyPlan
```

## Design System

The app follows a "Vitality Editorial" design philosophy:

- **Colors**: Aquatic teal primary (#036573), Saffron secondary (#FFC64F), light blue surfaces
- **Typography**: Plus Jakarta Sans exclusively
- **No-Line Rule**: No 1px borders; use tonal shifts and negative space for separation
- **Elevation**: Achieved through surface container tiers, not shadows
- **Components**: Full-rounded buttons, 3rem corner radius for hero images, glassmorphism for floating elements

See `/design_specs/DESIGN.md` for complete design system documentation.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | DailyDietPlan | Home screen with date selector and meal cards |
| `/meal/:mealId` | MealDetail (reel) | Instagram-style meal detail view |
| `/meal/:mealId/compact` | MealDetail (default) | Alternative compact layout |
| `/add-to-plan/:mealId` | AddToWeeklyPlan | Multi-day meal selection |
| `/explore` | - | Placeholder for explore page |
| `/stats` | - | Placeholder for stats page |
| `/profile` | - | Placeholder for profile page |

## Hook Usage

```jsx
// Fetch a meal
const { data: meal, isLoading, error } = useMeal(mealId);

// Fetch all meals
const { data: meals } = useMeals({ category: 'breakfast' });

// Fetch daily plan
const { data: plan } = useDailyPlan('2024-05-01');

// Mutations automatically invalidate and refetch
const addMutation = useAddMealToDailyPlan();
await addMutation.mutateAsync({ date, mealId, category });
```

## Backend Integration

To connect to a real backend:

1. Update `src/services/api.js` to use actual `fetch` calls instead of mock data
2. Set the API base URL in environment variables (`.env`):
   ```
   VITE_API_BASE_URL=https://api.yourdomain.com
   ```
3. The hooks (`useMeals.js`, `useDailyPlan.js`, `useWeeklyPlan.js`) will automatically work with the new API

All API functions are async and follow the same return shapes as the mock data.
