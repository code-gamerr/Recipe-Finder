import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  fetchRecipes,
  searchRecipesByIngredient,
  fetchRecipeById,
  fetchByCategory,
} from '../api';

globalThis.fetch = vi.fn();

describe('API service', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchRecipes', () => {
    it('fetches multiple random recipes', async () => {
      const mockMeal = { idMeal: '1', strMeal: 'Test Recipe' };
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: [mockMeal] }),
      });

      const result = await fetchRecipes(2);

      expect(fetch).toHaveBeenCalledTimes(2);
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual(mockMeal);
    });

    it('filters out null results from random recipes', async () => {
      fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ meals: [{ idMeal: '1', strMeal: 'Recipe 1' }] }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ meals: null }),
        });

      const result = await fetchRecipes(2);

      expect(result).toHaveLength(1);
      expect(result[0].idMeal).toBe('1');
    });
  });

  describe('searchRecipesByIngredient', () => {
    it('searches recipes by ingredient successfully', async () => {
      const mockMeals = [
        { idMeal: '1', strMeal: 'Chicken Curry' },
        { idMeal: '2', strMeal: 'Chicken Soup' },
      ];
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: mockMeals }),
      });

      const result = await searchRecipesByIngredient('chicken');

      expect(fetch).toHaveBeenCalledWith(
        'https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken'
      );
      expect(result).toEqual(mockMeals);
    });

    it('returns empty array when no recipes found', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: null }),
      });

      const result = await searchRecipesByIngredient('unknownIngredient');

      expect(result).toEqual([]);
    });

    it('returns null when API request fails', async () => {
      fetch.mockResolvedValue({
        ok: false,
        status: 404,
      });

      const result = await searchRecipesByIngredient('chicken');

      expect(result).toBeNull();
    });

    it('handles network errors gracefully', async () => {
      fetch.mockRejectedValue(new Error('Network error'));

      const result = await searchRecipesByIngredient('chicken');

      expect(result).toBeNull();
    });
  });

  describe('fetchRecipeById', () => {
    it('fetches recipe details by ID', async () => {
      const mockMeal = { idMeal: '52772', strMeal: 'Teriyaki Chicken' };
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: [mockMeal] }),
      });

      const result = await fetchRecipeById('52772');

      expect(fetch).toHaveBeenCalledWith(
        'https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772'
      );
      expect(result).toEqual(mockMeal);
    });

    it('returns null when recipe not found', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: null }),
      });

      const result = await fetchRecipeById('invalid');

      expect(result).toBeNull();
    });

    it('handles API errors', async () => {
      fetch.mockResolvedValue({
        ok: false,
        status: 500,
      });

      const result = await fetchRecipeById('123');

      expect(result).toBeNull();
    });
  });

  describe('fetchByCategory', () => {
    it('fetches recipes by category', async () => {
      const mockMeals = [{ idMeal: '1', strMeal: 'Dessert 1' }];
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: mockMeals }),
      });

      const result = await fetchByCategory('Dessert');

      expect(fetch).toHaveBeenCalledWith(
        'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert'
      );
      expect(result).toEqual(mockMeals);
    });

    it('returns empty array when category has no recipes', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ meals: null }),
      });

      const result = await fetchByCategory('InvalidCategory');

      expect(result).toEqual([]);
    });

    it('handles errors during category fetch', async () => {
      fetch.mockRejectedValue(new Error('Server error'));

      const result = await fetchByCategory('Dessert');

      expect(result).toBeNull();
    });
  });
});
