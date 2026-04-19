<img width="1897" height="1078" alt="recipe-finder" src="https://github.com/user-attachments/assets/6a3b9240-02a1-46b7-abd4-85c8299e4f7d" />


# Recipe Finder App

A full-featured recipe discovery app built with React — search recipes by ingredients, view detailed instructions with inline toggles, filter vegetarian options, and save your favorites.

🔗 **Live Demo:** [maaz-afzal.github.io/recipe-finder-app](https://maaz-afzal.github.io/recipe-finder-app/)

---

## ✨ Features

- **Search by Ingredient** — Enter an ingredient (e.g., chicken, tomato, rice) and find recipes containing it
- **Inline Recipe Details** — Toggle "Show Details" on each card to see ingredients and instructions without leaving the page
- **Favorites with Count** — Save recipes to favorites with live count displayed in the navbar; persists via localStorage
- **Vegetarian Filter** — One-click filter to show only vegetarian recipes
- **Expand/Collapse State** — Track which recipe cards are expanded across the app
- **Custom Hooks** — `useFetch` for data fetching, reusable logic separation
- **Context API** — Global state management for favorites and expanded recipes

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React 19 + Vite | Frontend framework |
| Tailwind CSS 4 | Styling |
| React Router v7 | Client-side routing |
| Context API | Global favorites & expanded recipe state |
| TheMealDB API | Recipe data (ingredient-based search) |
| localStorage | Favorites persistence |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Navigation with favorites count
│   ├── SearchBar.jsx      # Ingredient input search
│   ├── RecipeCard.jsx     # Recipe card with toggle details
│   └── RecipeGrid.jsx     # Grid display with vegetarian filter
├── pages/
│   ├── Home.jsx           # Main search page
│   ├── RecipeDetail.jsx   # Full recipe detail page (legacy)
│   └── Favorites.jsx      # Saved favorites page
├── hooks/
│   └── useFetch.js        # Data fetching hook
├── services/
│   └── api.js             # TheMealDB API functions
├── context/
│   ├── FavoritesContext.jsx         # Favorites state management
│   └── ExpandedRecipesContext.jsx   # Expanded card tracking
└── App.jsx
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/maaz-afzal/recipe-finder-app.git

# Install dependencies
cd recipe-finder-app
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

---

## 🎯 Learning Outcomes Demonstrated

| Feature | Implementation |
|---------|----------------|
| **Toggle per item** | Each `RecipeCard` has independent "Show Details"/"Hide Details" toggle using `ExpandedRecipesContext` |
| **API query params** | Ingredient search using `filter.php?i={ingredient}` endpoint |
| **Nested data display** | Dynamic ingredient list extraction from nested `strIngredient1-20` properties |
| **State persistence** | Favorites saved to localStorage with `useState` initializer function |
| **Derived state** | Vegetarian filtering via `useMemo` with keyword-based detection |

---

## 🧠 React Concepts Used

- `useState` + `useEffect` — state management and side effects
- `useCallback` — memoized fetch functions to prevent infinite loops
- `useMemo` — optimized filtering for vegetarian recipes
- `useContext` — global state without prop drilling (favorites & expanded recipes)
- `createContext` + `Provider` pattern — reusable state containers
- Custom Hooks — `useFetch` for data fetching abstraction

---

## 📡 API Reference

| Endpoint | Description |
|----------|-------------|
| `filter.php?i={ingredient}` | Search recipes by main ingredient |
| `lookup.php?i={id}` | Get full recipe details by ID |
| `random.php` | Get random recipe (for initial load) |

---

## 👨‍💻 Author

**Maaz Afzal** — [GitHub](https://github.com/maaz-afzal) · [LinkedIn](https://linkedin.com/in/maazafzalkhan)
