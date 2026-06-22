export function RecipeCard({ recipe, onClick }) {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe)}>
      <div className="card-image-wrap">
        <img src={recipe.image} alt={recipe.title} className="card-image" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{recipe.title}</h3>
        <div className="card-tags">
          <span className="tag">{recipe.readyInMinutes} MIN</span>
          <span className="tag">{recipe.servings} SERVINGS</span>
        </div>
      </div>
    </div>
  );
}
