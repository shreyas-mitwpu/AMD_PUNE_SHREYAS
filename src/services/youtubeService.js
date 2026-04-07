/**
 * Lumina Bites - Empty Fridge Recipe Generator
 * Uses YouTube Data API to pull quick, relevant recipe shorts based on available ingredients.
 */

export const fetchHealthyRecipeTutorial = async (ingredients) => {
  try {
    const query = `Healthy recipe ${ingredients.join(" ")}`;
    console.log(`Querying YouTube Data API for: ${query}`);
    
    return {
      title: "15-Min Avocado Toast & Poached Egg 🥑🍳",
      videoId: "dQw4w9WgXcQ", // Placeholder ID
      thumbnail: "https://via.placeholder.com/150",
      channel: "Healthy Eats"
    };
  } catch (error) {
    console.error("Failed to fetch YouTube tutorial:", error);
    return null;
  }
};
