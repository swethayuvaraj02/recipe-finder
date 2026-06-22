// Removes HTML tags from Spoonacular's summary/instructions text
// (the API returns text like "<b>Pasta</b> is great" — we just want "Pasta is great")
function stripHtml(html) {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "");
}

export function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    // Clicking the dark overlay closes the modal; clicking inside it doesn't
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <img src={recipe.image} alt={recipe.title} className="modal-image" />

        <div className="modal-body">
          <h2 className="modal-title">{recipe.title}</h2>

          <div className="card-tags">
            <span className="tag">{recipe.readyInMinutes} MIN</span>
            <span className="tag">{recipe.servings} SERVINGS</span>
          </div>

          {recipe.summary && (
            <p className="modal-summary">{stripHtml(recipe.summary).slice(0, 220)}...</p>
          )}

          <h3 className="section-label">Ingredients</h3>
          <ul className="ingredient-list">
            {recipe.extendedIngredients?.map((ing) => (
              <li key={ing.id}>{ing.original}</li>
            ))}
          </ul>

          <h3 className="section-label">Instructions</h3>
          {recipe.instructions ? (
            <p className="instructions-text">{stripHtml(recipe.instructions)}</p>
          ) : (
            <p className="instructions-text">No instructions provided for this recipe.</p>
          )}
        </div>
      </div>
    </div>
  );
}
