import React, { useState, useRef, useEffect } from 'react';

const AIChat = () => {
  const scrollRef = useRef(null);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I'm your Lumina Bites Nutrition Concierge. Ask me about your macros, recipe ideas, or localized food tracking! 🍃" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    
    // Simulate API Network Latency for Gemini Response
    setTimeout(() => {
      setIsTyping(false);
      setMessages([...newMessages, { role: 'ai', text: "I've analyzed your request using our proprietary Gemini matrix mapping. To fulfill a high-protein veg lunch under ₹150, I recommend purchasing a 200g Paneer block locally and doing a quick sauté. It perfectly bridges your 20g deficit!" }]);
    }, 2000);
  };

  return (
    <section className="animate-slide" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Lumina Chat Link</h2>
      </div>
      
      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '1rem' }}>
          {messages.map((msg, i) => (
             <div key={i} className="animate-fade" style={{ 
                 alignSelf: msg.role === 'ai' ? 'flex-start' : 'flex-end', 
                 background: msg.role === 'ai' ? 'var(--glass-bg)' : 'var(--primary-color)', 
                 color: msg.role === 'ai' ? 'var(--text-color)' : '#fff', 
                 padding: '1rem 1.5rem', 
                 borderRadius: '16px', 
                 borderBottomLeftRadius: msg.role === 'ai' ? '0' : '16px',
                 borderBottomRightRadius: msg.role === 'user' ? '0' : '16px',
                 maxWidth: '75%', 
                 boxShadow: 'var(--glass-shadow)',
                 border: msg.role === 'ai' ? '1px solid var(--glass-border)' : 'none',
                 lineHeight: 1.5
               }}>
               {msg.text}
             </div>
          ))}
          {isTyping && (
             <div className="animate-fade" style={{ alignSelf: 'flex-start', background: 'var(--glass-bg)', padding: '1rem 1.5rem', borderRadius: '16px', borderBottomLeftRadius: '0', border: '1px solid var(--glass-border)' }}>
               <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>Lumina is typing...</span>
             </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="E.g. What is a high-protein veg lunch under ₹150?"
            style={{ flex: 1, padding: '1.25rem 1.5rem', borderRadius: '999px', border: '2px solid var(--glass-border)', background: 'var(--bg-color)', color: 'var(--text-color)', fontSize: '1rem' }}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isTyping}
          />
          <button className="btn-primary" style={{ borderRadius: '999px', padding: '0 2.5rem', fontSize: '1.1rem' }} onClick={handleSend} disabled={isTyping}>Send Message</button>
        </div>
      </div>
    </section>
  );
};

export default AIChat;
