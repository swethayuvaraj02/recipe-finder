import { useState } from "react";
import { useRecipes } from "./hooks/useRecipes";
import { SearchBar } from "./components/SearchBar";
import { RecipeGrid } from "./components/RecipeGrid";
import { RecipeModal } from "./components/RecipeModal";
import "./App.css";

function App() {
  const { recipes, isLoading, error, hasSearched, searchRecipes } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <div className="app">
      <header className="header">
        <p className="eyebrow">FIND SOMETHING TO COOK</p>
        <h1 className="logo-text">Recipe Finder</h1>
        <SearchBar onSearch={searchRecipes} isLoading={isLoading} />
      </header>

      <main className="main">
        {error && <div className="error-banner">{error}</div>}

        {!hasSearched && !isLoading && (
          <p className="empty-state">Search above to discover recipes 🍳</p>
        )}

        {hasSearched && !isLoading && recipes.length === 0 && !error && (
          <p className="empty-state">No recipes found. Try a different search.</p>
        )}

        {isLoading && <p className="empty-state">Looking through the cookbook...</p>}

        <RecipeGrid recipes={recipes} onSelectRecipe={setSelectedRecipe} />
      </main>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}

      <footer className="footer-note">Powered by Spoonacular API · Built with React + Vite</footer>
    </div>
  );
}

export default App;
