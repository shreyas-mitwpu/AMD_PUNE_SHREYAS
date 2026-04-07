import React from 'react';

const recipes = [
  { id: 1, title: 'Avocado Toast with Poached Egg', calories: '320 kcal', time: '15 min', tag: 'Breakfast' },
  { id: 2, title: 'Grilled Salmon Quinoa Bowl', calories: '540 kcal', time: '25 min', tag: 'Lunch' },
  { id: 3, title: 'Berry Protein Smoothie', calories: '210 kcal', time: '5 min', tag: 'Snack' }
];

const RecipeGrid = () => {
  return (
    <section className="recipes-section animate-slide" id="recipes" style={{ animationDelay: '0.4s' }}>
      <div className="section-header">
        <h2 className="section-title">Trending Recipes</h2>
        <button className="btn-secondary" aria-label="View all trending recipes">View All</button>
      </div>
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <div key={recipe.id} className="glass-panel recipe-card animate-fade" style={{ animationDelay: `${0.2 * index}s` }}>
            <div className="recipe-image-placeholder"></div>
            <div className="recipe-info">
              <span className="recipe-tag">{recipe.tag}</span>
              <h3 className="recipe-title">{recipe.title}</h3>
              <div className="recipe-meta">
                <span>🔥 {recipe.calories}</span>
                <span>⏱ {recipe.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecipeGrid;
