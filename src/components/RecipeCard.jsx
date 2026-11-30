import { Heart, ChevronDown, ChevronUp } from "lucide-react";
import { useFavoritesContext } from "../context/FavoritesContext";
import { useExpandedRecipesContext } from "../context/ExpandedRecipesContext";
import { fetchRecipeById } from "../services/api";
import { useState, useEffect } from "react";

const RecipeCard = ({ meal }) => {
  const { isFavorites, addFavorite, removeFavorite } = useFavoritesContext();
  const { isExpanded, toggleExpanded } = useExpandedRecipesContext();
  const [fullDetails, setFullDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const expanded = isExpanded(meal.idMeal);

  // Fetch full details when expanded
  useEffect(() => {
    if (expanded && !fullDetails) {
      let mounted = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoadingDetails(true);
      
      fetchRecipeById(meal.idMeal).then((data) => {
        if (mounted) {
          setFullDetails(data);
          setLoadingDetails(false);
        }
      });
      
      return () => {
        mounted = false;
      };
    }
  }, [expanded, fullDetails, meal.idMeal]);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    isFavorites(meal.idMeal) ? removeFavorite(meal.idMeal) : addFavorite(meal);
  };

  const handleToggleDetails = (e) => {
    e.stopPropagation();
    toggleExpanded(meal.idMeal);
  };

  // Extract ingredients from full details
  const getIngredients = () => {
    if (!fullDetails) return [];
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (fullDetails[`strIngredient${i}`]) {
        ingredients.push(`${fullDetails[`strIngredient${i}`]} ${fullDetails[`strMeasure${i}`] || ""}`);
      }
    }
    return ingredients;
  };

  // Parse instructions
  const getInstructions = () => {
    if (!fullDetails?.strInstructions) return [];
    return fullDetails.strInstructions
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s.length > 5);
  };

  const ingredients = getIngredients();
  const instructions = getInstructions();

  return (
    <div className="rounded-xl shadow-sm hover:shadow-md transition duration-200 bg-white border border-gray-100">
      {/* Card Header with Image */}
      <div className="relative h-48 rounded-t-xl overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        {/* Favorite Button */}
        <button
          className={`absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-red-50 active:scale-90 ${isFavorites(meal.idMeal) ? "text-red-500" : "text-gray-500"}`}
          onClick={handleFavoriteClick}
        >
          <Heart
            size={18}
            className={isFavorites(meal.idMeal) ? "fill-red-500" : ""}
          />
        </button>

        {/* Category Tag */}
        <span className="absolute bottom-2 left-2 text-xs px-2 py-0.5 bg-orange-500 text-white rounded-full font-medium">
          {meal.strCategory || "Recipe"}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-800 leading-snug mb-1 line-clamp-2">
          {meal.strMeal}
        </h3>
        <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
          🌍 {meal.strArea || "Various"}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleToggleDetails}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-all duration-200"
          >
            {expanded ? (
              <>
                <ChevronUp size={16} /> Hide Details
              </>
            ) : (
              <>
                <ChevronDown size={16} /> Show Details
              </>
            )}
          </button>
          <button
            onClick={handleFavoriteClick}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isFavorites(meal.idMeal)
                ? "bg-red-100 text-red-600 hover:bg-red-200"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Favorite {isFavorites(meal.idMeal) && "❤️"}
          </button>
        </div>

        {/* Expanded Details Section */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
            {loadingDetails ? (
              <div className="flex justify-center py-4">
                <div className="w-6 h-6 border-2 border-orange-300 border-t-orange-500 rounded-full animate-spin"></div>
              </div>
            ) : fullDetails ? (
              <div className="space-y-4">
                {/* Ingredients */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Ingredients:</h4>
                  <ul className="space-y-1">
                    {ingredients.slice(0, 6).map((ing, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                    {ingredients.length > 6 && (
                      <li className="text-xs text-gray-400 italic">...and {ingredients.length - 6} more</li>
                    )}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Instructions:</h4>
                  <ol className="space-y-2">
                    {instructions.slice(0, 3).map((step, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex gap-2">
                        <span className="shrink-0 w-4 h-4 rounded-full bg-orange-100 text-orange-600 text-[10px] font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-2">{step}</span>
                      </li>
                    ))}
                    {instructions.length > 3 && (
                      <li className="text-xs text-gray-400 italic">...and {instructions.length - 3} more steps</li>
                    )}
                  </ol>
                </div>

                {/* YouTube Link if available */}
                {fullDetails.strYoutube && (
                  <a
                    href={fullDetails.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-orange-500 hover:text-orange-600 font-medium"
                  >
                    Watch on YouTube →
                  </a>
                )}
              </div>
            ) : (
              <p className="text-xs text-gray-500 text-center">Failed to load details</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
