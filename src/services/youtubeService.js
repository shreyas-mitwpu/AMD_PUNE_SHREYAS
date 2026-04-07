/**
 * Lumina Bites - Empty Fridge Recipe Generator
 * Uses YouTube Data API to pull quick, relevant recipe shorts based on available ingredients.
 */

const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3/search";

export const fetchHealthyRecipeTutorial = async (ingredients) => {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY; // Ensure this is added to .env
  
  try {
    const query = `Healthy recipe using ${ingredients.join(", ")}`;
    console.log(`Querying YouTube Data API for: ${query}`);
    
    if (!apiKey) {
      console.warn("VITE_YOUTUBE_API_KEY missing - returning simulated data");
      return {
        title: `Healthy ${ingredients[0]} Masterclass`,
        videoId: "dQw4w9WgXcQ",
        thumbnail: "https://via.placeholder.com/150",
        channel: "Culinary AI"
      };
    }

    const response = await fetch(
      `${YOUTUBE_API_URL}?part=snippet&maxResults=1&q=${encodeURIComponent(query)}&type=video&key=${apiKey}`
    );

    if (!response.ok) throw new Error("YouTube API search failed");

    const data = await response.json();
    const video = data.items[0];

    return {
      title: video.snippet.title,
      videoId: video.id.videoId,
      thumbnail: video.snippet.thumbnails.medium.url,
      channel: video.snippet.channelTitle
    };
  } catch (error) {
    console.error("Failed to fetch YouTube tutorial:", error);
    return null;
  }
};
