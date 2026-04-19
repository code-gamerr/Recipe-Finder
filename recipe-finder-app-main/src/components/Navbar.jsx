import { Moon, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavoritesContext } from "../context/FavoritesContext";

const Navbar = () => {
  const { favorites } = useFavoritesContext();

  return (
    <nav className="w-full shadow-sm bg-white/50 backdrop-blur-md sticky z-50 top-0 border-b border-b-black/15">
      <div className="flex justify-between items-center mx-auto max-w-6xl px-4 h-20">
        <a href="/" className="text-2xl font-extrabold text-red-600 font-serif">
          RecipeFinder
        </a>
        <div className="flex gap-2 items-center">
          <Link
            to={"/"}
            className="font-medium rounded-xl px-4 py-2 text-neutral-500 cursor-pointer text-sm transition-colors hover:text-red-500 bg-amber-100"
          >
            Home
          </Link>
          <Link
            to={"/favorites"}
            className="font-medium rounded-xl px-4 py-2 text-neutral-500 cursor-pointer text-sm transition-colors hover:text-red-500 flex items-center gap-1"
          >
            <Heart size={16} />
            Favorites
            {favorites.length > 0 && (
              <span className="ml-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {favorites.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
