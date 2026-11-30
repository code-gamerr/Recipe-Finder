import React, { useCallback, useState, useMemo } from "react";
import RecipeCard from "./RecipeCard";
import { fetchRecipes, searchRecipesByIngredient } from "../services/api";
import useFetch from "../hooks/useFetch";
import { Leaf } from "lucide-react";

// Common non-vegetarian ingredients to filter
const nonVegKeywords = ["chicken", "beef", "pork", "lamb", "fish", "shrimp", "prawn", "seafood", "meat", "bacon", "ham", "sausage", "turkey", "duck", "goat"];

const isVegetarianRecipe = (meal) => {
  if (!meal) return false;
  // Check category
  const category = meal.strCategory?.toLowerCase() || "";
  if (category.includes("vegetarian")) return true;
  if (category.includes("vegan")) return true;
  if (category.includes("chicken") || category.includes("beef") || category.includes("pork") || category.includes("seafood") || category.includes("lamb")) return false;

  // Check ingredients if full details available
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.toLowerCase() || "";
    if (ingredient) ingredients.push(ingredient);
  }

  // Check if any ingredient contains non-veg keywords
  return !ingredients.some(ing =>
    nonVegKeywords.some(keyword => ing.includes(keyword))
  );
};

const RecipeGrid = ({ query }) => {
  const [showVegetarianOnly, setShowVegetarianOnly] = useState(false);

  const fetchFunction = useCallback(
    () => (query ? searchRecipesByIngredient(query) : fetchRecipes()),
    [query],
  );

  const { data, error, loading } = useFetch(fetchFunction);

  // Filter data based on vegetarian preference
  const filteredData = useMemo(() => {
    if (!data) return [];
    if (!showVegetarianOnly) return data;
    return data.filter(isVegetarianRecipe);
  }, [data, showVegetarianOnly]);

  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 font-serif tracking-tight">
            Discover Recipes
          </h1>
          {query && (
            <p className="text-gray-500 mt-2 text-lg">
              Searching for "
              <span className="font-semibold text-orange-600">{query}</span>"
            </p>
          )}
        </div>
        <div className="min-h-[40vh] flex flex-col items-center justify-center">
          <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mb-3"></div>
          <p className="text-gray-500 font-medium">Loading recipes...</p>
        </div>
      </section>
    );
  }

  // showing error message
  if (error) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 font-serif tracking-tight">
            Discover Recipes
          </h1>
        </div>
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="text-center p-6 bg-red-50 rounded-xl border border-red-100">
            <p className="text-red-600 font-semibold">Error loading recipes</p>
            <p className="text-red-400 text-sm mt-1">{error.message}</p>
          </div>
        </div>
      </section>
    );
  }

  // showing the grid
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 font-serif tracking-tight">
          Discover Recipes
        </h1>
        {query && (
          <p className="text-gray-500 mt-2 text-lg">
            Searching for "
            <span className="font-semibold text-orange-600">{query}</span>"
          </p>
        )}
      </div>

      {/* Filter Toggle */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => setShowVegetarianOnly(!showVegetarianOnly)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            showVegetarianOnly
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <Leaf size={16} className={showVegetarianOnly ? "fill-green-500" : ""} />
          {showVegetarianOnly ? "Vegetarian Only ✓" : "Filter: Vegetarian"}
        </button>
        <span className="text-sm text-gray-500">
          {filteredData.length} recipe{filteredData.length !== 1 ? "s" : ""} found
        </span>
      </div>

      {/* Grid or Empty State */}
      {filteredData && filteredData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredData.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400 text-lg font-medium">
            {showVegetarianOnly ? "No vegetarian recipes found." : "No recipes found."}
          </p>
          {showVegetarianOnly && (
            <button
              onClick={() => setShowVegetarianOnly(false)}
              className="mt-2 text-sm text-orange-500 hover:text-orange-600 font-medium"
            >
              Clear filter
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default RecipeGrid;
