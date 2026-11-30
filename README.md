# Recipe Finder

[![CI](https://github.com/code-gamerr/Recipe-Finder/actions/workflows/ci.yml/badge.svg)](https://github.com/code-gamerr/Recipe-Finder/actions/workflows/ci.yml)
[![Deploy](https://github.com/code-gamerr/Recipe-Finder/actions/workflows/deploy.yml/badge.svg)](https://github.com/code-gamerr/Recipe-Finder/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, full-featured recipe discovery app built with React 19, Vite 8, and Tailwind CSS 4. Search recipes by ingredients, view detailed instructions, filter vegetarian options, and save your favorites.

🔗 **[Live Demo](https://code-gamerr.github.io/Recipe-Finder/)**

![Recipe Finder Screenshot](https://github.com/user-attachments/assets/6a3b9240-02a1-46b7-abd4-85c8299e4f7d)

## ✨ Features

- 🔍 **Search by Ingredient** — Find recipes containing any ingredient (chicken, tomato, rice, etc.)
- 📖 **Inline Recipe Details** — Toggle "Show Details" on each card to see ingredients and instructions
- ❤️ **Favorites System** — Save recipes to favorites with live count in navbar, persisted via localStorage
- 🌱 **Vegetarian Filter** — One-click filter to show only vegetarian recipes
- 📱 **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Modern** — Built with Vite for lightning-fast HMR and optimized builds
- 🎨 **Beautiful UI** — Tailwind CSS 4 with smooth animations and transitions

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework with latest features |
| Vite 8 | Build tool and dev server |
| Tailwind CSS 4 | Utility-first styling |
| React Router v7 | Client-side routing |
| Vitest | Unit testing framework |
| Testing Library | React component testing |
| TheMealDB API | Free recipe data source |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/code-gamerr/Recipe-Finder.git
cd Recipe-Finder

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests once
npm run test:watch   # Run tests in watch mode
npm run lint         # Lint code with ESLint
```

## 🧪 Testing

The project includes comprehensive tests using Vitest and Testing Library:

- **SearchBar tests** — User input, form submission, validation
- **RecipeGrid tests** — Loading states, error handling, recipe rendering
- **API tests** — All endpoints with mocked fetch, error scenarios

```bash
npm test
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation with favorites count
│   ├── SearchBar.jsx           # Ingredient search input
│   ├── RecipeCard.jsx          # Recipe card with toggle details
│   ├── RecipeGrid.jsx          # Grid display with filters
│   └── __tests__/              # Component tests
├── pages/
│   ├── Home.jsx                # Main search page
│   ├── RecipeDetail.jsx        # Full recipe detail page
│   └── Favorites.jsx           # Saved favorites page
├── hooks/
│   └── useFetch.js             # Reusable data fetching hook
├── services/
│   ├── api.js                  # TheMealDB API functions
│   └── __tests__/              # API tests
├── context/
│   ├── FavoritesContext.jsx    # Favorites state management
│   └── ExpandedRecipesContext.jsx  # Expanded cards tracking
└── test/
    └── setup.js                # Test configuration
```

## 🔌 API

This app uses [TheMealDB](https://www.themealdb.com/) free API (no key required):

| Endpoint | Description |
|----------|-------------|
| `/random.php` | Get random recipes |
| `/filter.php?i={ingredient}` | Search by ingredient |
| `/lookup.php?i={id}` | Get recipe details by ID |
| `/filter.php?c={category}` | Filter by category |

## 🎯 Key Features Explained

### Context API State Management

Two context providers manage global state:
- `FavoritesContext` — Handles favorite recipes with localStorage persistence
- `ExpandedRecipesContext` — Tracks which recipe cards are expanded

### Custom Hooks

- `useFetch` — Abstracts API fetching with loading/error states and automatic re-fetching

### Vegetarian Detection

Recipes are classified as vegetarian based on:
1. Category (Vegetarian, Vegan)
2. Ingredient analysis (excludes meat, poultry, seafood)

## 🚀 Deployment

The app is automatically deployed to GitHub Pages via GitHub Actions when changes are pushed to `main`.

### Manual Deployment

```bash
npm run build
# Deploy the dist/ folder to your hosting provider
```

## 🔒 Security

- ✅ No critical or high npm vulnerabilities
- ✅ Gitleaks scanning in CI to prevent secret leaks
- ✅ npm audit runs on every CI build
- ✅ Dependencies kept up to date

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Recipe data provided by [TheMealDB](https://www.themealdb.com/)
- Icons by [Lucide](https://lucide.dev/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

## 📧 Contact

Project Link: [https://github.com/code-gamerr/Recipe-Finder](https://github.com/code-gamerr/Recipe-Finder)
