import React, { useState } from 'react';
import { analyzeFoodImage } from '../services/geminiService';
import { findHealthyAlternatives } from '../services/mapsService';

const Lunch = () => {
  const [photoData, setPhotoData] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [locationData, setLocationData] = useState(null);
  const [isLocating, setIsLocating] = useState(false);

  const handleUpload = async () => {
    setIsUploading(true);
    // Simulating user picking a photo then calculating via Gemini
    setTimeout(async () => {
      const data = await analyzeFoodImage("dummy_base64_payload");
      setPhotoData(data);
      setIsUploading(false);
    }, 1200);
  };

  const handleLocationSearch = async () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        // Ping our mock services using real-world navigator coordinates
        const data = await findHealthyAlternatives(position.coords.latitude, position.coords.longitude);
        setLocationData(data);
        setIsLocating(false);
      }, (error) => {
        console.error("Geolocation error:", error);
        setIsLocating(false);
        alert("Failed to access location limits. Ensure you grant permission.");
      });
    } else {
      setIsLocating(false);
      alert("Geolocation is not supported by your browser");
    }
  };

  return (
    <section className="lunch-section animate-slide">
      <div className="section-header">
        <h2 className="section-title">Contextual Lunch AI</h2>
      </div>
      <div className="lunch-grid">
        
        <div className="glass-panel text-center">
          <h3>Snap & Score</h3>
          <p className="text-muted" style={{ marginBottom: "2rem" }}>Upload a photo of your lunch to instantly calculate macros and health scores using Gemini Vision AI.</p>
          
          {!photoData ? (
            <button className="btn-primary" onClick={handleUpload} disabled={isUploading} aria-label="Upload lunch photo">
              {isUploading ? "Analyzing with Gemini..." : "Upload Photo"}
            </button>
          ) : (
            <div className="result-card animate-fade" style={{ textAlign: 'left', background: "var(--glass-bg)", padding: "1.5rem", borderRadius: "12px", border: "1px solid var(--glass-border)" }}>
              <h4 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Health Score: <span style={{ color: "var(--primary-color)", fontSize: "1.8rem" }}>{photoData.healthScore}</span></h4>
              <p style={{ marginBottom: "1rem" }}>{photoData.analysis}</p>
              <ul style={{ listStyle: "disc", marginLeft: "1.5rem", color: "var(--text-color)" }}>
                {photoData.foodItems.map((item, idx) => (
                  <li key={idx}><strong>{item.name}</strong> (~{item.estimatedCalories} kcal)</li>
                ))}
              </ul>
              <button className="btn-secondary" style={{ marginTop: "1.5rem", width: '100%' }} onClick={() => setPhotoData(null)}>Scan Another Item</button>
            </div>
          )}
        </div>

        <div className="glass-panel text-center">
          <h3>Smart Swap Map</h3>
          <p className="text-muted" style={{ marginBottom: "2rem" }}>Share your location to find verified healthy lunch options tightly bound to your nutritional limits.</p>
          
          {!locationData ? (
             <button className="btn-secondary" onClick={handleLocationSearch} disabled={isLocating} aria-label="Search nearby healthy food">
             {isLocating ? "Fetching Coordinates..." : "Ping Local Heatmap"}
           </button>
          ): (
            <div className="result-card animate-fade" style={{ textAlign: 'left', background: "var(--glass-bg)", padding: "1.5rem", borderRadius: "12px", borderLeft: "4px solid var(--secondary-color)" }}>
              <h4 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>🎯 Nearby Match Located</h4>
              <p style={{ color: "var(--secondary-color)", fontWeight: "bold", fontSize: "1.4rem" }}>{locationData.recommendation.restaurant}</p>
              <p style={{ margin: "1rem 0" }}><strong>Suggestion:</strong> {locationData.recommendation.item}</p>
              <p className="text-muted" style={{ fontSize: "0.95rem" }}>💡 {locationData.recommendation.reason}</p>
              <button className="btn-secondary" style={{ marginTop: "1.5rem", width: '100%' }} onClick={() => setLocationData(null)}>Clear Search</button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default Lunch;
