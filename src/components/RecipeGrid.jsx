import { RecipeCard } from "./RecipeCard";

export function RecipeGrid({ recipes, onSelectRecipe }) {
  if (recipes.length === 0) return null;

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onClick={onSelectRecipe} />
      ))}
    </div>
  );
}
