import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RecipeGrid from '../RecipeGrid';
import * as api from '../../services/api';
import { FavoritesProvider } from '../../context/FavoritesContext';
import { ExpandedRecipesProvider } from '../../context/ExpandedRecipesContext';

vi.mock('../../services/api');

const mockRecipes = [
  {
    idMeal: '1',
    strMeal: 'Chicken Curry',
    strMealThumb: 'https://example.com/chicken.jpg',
    strCategory: 'Chicken',
    strArea: 'Indian',
    strIngredient1: 'Chicken',
    strIngredient2: 'Curry Powder',
  },
  {
    idMeal: '2',
    strMeal: 'Vegetable Pasta',
    strMealThumb: 'https://example.com/pasta.jpg',
    strCategory: 'Vegetarian',
    strArea: 'Italian',
    strIngredient1: 'Pasta',
    strIngredient2: 'Tomato',
  },
];

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <FavoritesProvider>
        <ExpandedRecipesProvider>
          {component}
        </ExpandedRecipesProvider>
      </FavoritesProvider>
    </BrowserRouter>
  );
};

describe('RecipeGrid', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', async () => {
    api.fetchRecipes.mockImplementation(() => new Promise(() => {}));
    
    renderWithProviders(<RecipeGrid query="" />);
    
    expect(screen.getByText(/loading recipes/i)).toBeInTheDocument();
  });

  it('renders recipes when data loads successfully', async () => {
    api.fetchRecipes.mockResolvedValue(mockRecipes);
    
    renderWithProviders(<RecipeGrid query="" />);
    
    await waitFor(() => {
      expect(screen.getByText('Chicken Curry')).toBeInTheDocument();
      expect(screen.getByText('Vegetable Pasta')).toBeInTheDocument();
    });
    
    expect(screen.getByText(/2 recipes found/i)).toBeInTheDocument();
  });

  it('searches by ingredient when query is provided', async () => {
    api.searchRecipesByIngredient.mockResolvedValue(mockRecipes);
    
    renderWithProviders(<RecipeGrid query="chicken" />);
    
    await waitFor(() => {
      expect(api.searchRecipesByIngredient).toHaveBeenCalledWith('chicken');
    });
    
    await waitFor(() => {
      expect(screen.getByText(/searching for/i)).toBeInTheDocument();
      expect(screen.getByText('chicken')).toBeInTheDocument();
    });
  });

  it('displays error message when API fails', async () => {
    const errorMessage = 'Failed to fetch recipes';
    api.fetchRecipes.mockRejectedValue(new Error(errorMessage));
    
    renderWithProviders(<RecipeGrid query="" />);
    
    await waitFor(() => {
      expect(screen.getByText(/error loading recipes/i)).toBeInTheDocument();
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('shows empty state when no recipes are found', async () => {
    api.fetchRecipes.mockResolvedValue([]);
    
    renderWithProviders(<RecipeGrid query="" />);
    
    await waitFor(() => {
      expect(screen.getByText(/no recipes found/i)).toBeInTheDocument();
    });
  });

  it('handles null response from API', async () => {
    api.searchRecipesByIngredient.mockResolvedValue(null);
    
    renderWithProviders(<RecipeGrid query="unknown" />);
    
    await waitFor(() => {
      expect(screen.getByText(/no recipes found/i)).toBeInTheDocument();
    });
  });
});
