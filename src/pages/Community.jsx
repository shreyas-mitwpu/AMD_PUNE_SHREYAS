import React from 'react';

const Community = () => {
  const posts = [
    { user: "Priya M.", action: "Completed the 'Hydration Hero' Challenge!", time: "2 hours ago", likes: 14, avatar: "P" },
    { user: "Rahul S.", action: "Logged a 450kcal high-protein Paneer bowl via the Food Log AI. 🔥", time: "5 hours ago", likes: 8, avatar: "R" },
    { user: "Sneha V.", action: "Generated a healthy vegan Meal Plan for the week.", time: "1 day ago", likes: 21, avatar: "S" }
  ];

  return (
    <section className="animate-slide">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Community Hub</h2>
        <button className="btn-primary btn-large">Find Partners 🤝</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
         <div style={{ flex: 2 }}>
            <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Accountability Feed</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {posts.map((post, i) => (
                <div key={i} className="glass-panel animate-fade" style={{ padding: '2rem', animationDelay: `${i * 0.15}s` }}>
                   <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <div className="avatar" style={{ width: '45px', height: '45px', fontSize: '1.2rem', background: 'var(--text-muted)' }}>{post.avatar}</div>
                      <div>
                         <strong style={{ display: 'block', fontSize: '1.1rem' }}>{post.user}</strong>
                         <span className="text-muted" style={{ fontSize: '0.85rem' }}>{post.time}</span>
                      </div>
                   </div>
                   <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: 1.6 }}>{post.action}</p>
                   <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                      <button className="icon-btn" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>❤️ {post.likes}</button>
                      <button className="icon-btn" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>💬 Comment</button>
                   </div>
                </div>
              ))}
            </div>
         </div>

         <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Weekly Leaderboard</h3>
            <div className="glass-panel" style={{ padding: '1.5rem', border: '2px solid var(--glass-border)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                 <strong style={{ fontSize: '1.1rem' }}>🥇 1. Anita K.</strong>
                 <span style={{ color: 'var(--primary-color)', fontWeight: 800, fontSize: '1.2rem' }}>4,200 XP</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 0', borderBottom: '1px solid var(--glass-border)', background: 'rgba(101, 163, 13, 0.05)', borderRadius: '8px' }}>
                 <strong style={{ fontSize: '1.1rem', color: 'var(--primary-color)' }}>🥈 2. You</strong>
                 <span style={{ color: 'var(--secondary-color)', fontWeight: 800, fontSize: '1.2rem' }}>3,850 XP</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 0' }}>
                 <strong style={{ fontSize: '1.1rem' }}>🥉 3. Vikram T.</strong>
                 <span style={{ color: 'var(--text-muted)', fontWeight: 800, fontSize: '1.2rem' }}>3,100 XP</span>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
};

export default Community;
