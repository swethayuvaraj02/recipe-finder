import { useState, useCallback } from "react";

// This hook handles everything related to talking to the Spoonacular API.
// Components never call fetch() directly — they just use what this hook gives them.
export function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchRecipes = useCallback(async (query) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    const apiKey = import.meta.env.VITE_SPOONACULAR_API_KEY;

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(
          query
        )}&number=12&addRecipeInformation=true&apiKey=${apiKey}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Failed to fetch recipes");
      }

      setRecipes(data.results || []);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { recipes, isLoading, error, hasSearched, searchRecipes };
}
