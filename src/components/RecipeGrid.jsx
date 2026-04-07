import React, { useState } from 'react';
import { fetchHealthyRecipeTutorial } from '../services/youtubeService';

const staticRecipes = [
  { id: 1, title: 'Avocado Toast with Poached Egg', calories: '320 kcal', time: '15 min', tag: 'Breakfast' },
  { id: 2, title: 'Grilled Salmon Quinoa Bowl', calories: '540 kcal', time: '25 min', tag: 'Lunch' }
];

const RecipeGrid = () => {
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState('');
  const [smartRecipe, setSmartRecipe] = useState(null);

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    const result = await fetchHealthyRecipeTutorial(ingredients.split(','));
    setSmartRecipe(result);
    setLoading(false);
  };

  return (
    <section className="recipes-section animate-slide" id="recipes" style={{ animationDelay: '0.4s' }}>
      <div className="section-header">
        <h2 className="section-title">Empty Fridge Generator</h2>
      </div>
      
      <div className="glass-panel query-box" style={{ marginBottom: "3rem", display: "flex", gap: "1rem", padding: "2rem", alignItems: 'center', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="What's in your fridge? (e.g., chicken, broccoli, rice)" 
          style={{ flex: 1, minWidth: '250px', padding: "1rem", fontSize: '1rem', borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(255,255,255,0.8)", color: "var(--text-color)" }}
          aria-label="Input ingredients from fridge"
        />
        <button className="btn-primary btn-large" onClick={handleGenerate} disabled={loading || !ingredients} style={{ whiteSpace: 'nowrap' }}>
          {loading ? "Generating..." : "Find AI Recipe"}
        </button>
      </div>

      {smartRecipe && (
        <div className="glass-panel recipe-card animate-fade" style={{ marginBottom: "3rem", borderLeft: "6px solid var(--primary-color)" }}>
           <div className="recipe-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
             <div>
               <span className="recipe-tag">AI Generated Tutorial</span>
               <h3 className="recipe-title" style={{ fontSize: '1.5rem', marginTop: "0.5rem" }}>{smartRecipe.title}</h3>
               <p className="text-muted">Curated Provider: {smartRecipe.channel}</p>
             </div>
             <a href={`https://youtube.com/watch?v=${smartRecipe.videoId}`} target="_blank" rel="noreferrer" className="btn-primary" style={{ display: "inline-block", marginTop: "1rem", background: "linear-gradient(135deg, #ef4444, #b91c1c)" }}>
               ▶ Watch Tutorial
             </a>
           </div>
        </div>
      )}

      <h3 style={{ marginBottom: "1.5rem", color: "var(--text-muted)" }}>Trending Options</h3>
      <div className="recipes-grid">
        {staticRecipes.map((recipe, index) => (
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
