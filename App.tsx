import React, { useState } from 'react';
import { ChatWidget } from './components/ChatWidget';
import { HeroSection } from './components/HeroSection';
import { Dashboard } from './components/Dashboard';
import { UserProfile, SentimentData } from './types';

function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [sentimentHistory, setSentimentHistory] = useState<SentimentData[]>([
    { timestamp: '1', score: 50, label: 'neutral' },
    { timestamp: '2', score: 60, label: 'excited' },
    { timestamp: '3', score: 55, label: 'neutral' },
    { timestamp: '4', score: 40, label: 'confused' },
    { timestamp: '5', score: 75, label: 'excited' },
  ]);

  const handleStart = () => {
    setIsLoggingIn(true);
    
    // Simulate network request delay for realism
    setTimeout(() => {
      const mockUser: UserProfile = {
        name: "Priya Sharma",
        email: "priya@example.com",
        skinType: "Combination",
        concerns: ["Acne Marks", "Dullness"],
        budgetRange: "₹500 - ₹1500"
      };
      setUser(mockUser);
      setIsLoggingIn(false);
      setView('dashboard');
    }, 1500);
  };

  const handleSentimentUpdate = (label: string) => {
    // Convert label to rough score for visualization
    let score = 50;
    switch(label) {
      case 'excited': score = 90; break;
      case 'happy': score = 80; break;
      case 'neutral': score = 50; break;
      case 'confused': score = 40; break;
      case 'anxious': score = 30; break;
      case 'frustrated': score = 20; break;
    }

    setSentimentHistory(prev => [
      ...prev.slice(-6), // Keep last 7
      { timestamp: Date.now().toString(), score, label }
    ]);
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-glow-50 font-sans text-glow-600 relative">
      
      {/* Navigation Bar (Simple) */}
      <nav className="absolute top-0 w-full px-6 py-4 flex justify-between items-center z-20">
        <div className="text-2xl font-serif font-bold text-glow-600 tracking-tight cursor-pointer" onClick={() => setView('landing')}>
          GlowBot.
        </div>
        {user && view === 'landing' && (
           <button onClick={() => setView('dashboard')} className="text-sm font-medium hover:text-glow-400">
             Go to Dashboard
           </button>
        )}
      </nav>

      {/* Login Overlay */}
      {isLoggingIn && (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center flex-col animate-fade-in">
          <div className="w-16 h-16 border-4 border-glow-200 border-t-glow-600 rounded-full animate-spin mb-4"></div>
          <p className="font-serif text-lg text-glow-600">Connecting to Google...</p>
        </div>
      )}

      {/* Main View Router */}
      <main className="pt-20 pb-10 px-4 min-h-screen flex flex-col">
        {view === 'landing' ? (
          <HeroSection onStart={handleStart} />
        ) : (
          user && <Dashboard user={user} sentimentHistory={sentimentHistory} onLogout={handleLogout} />
        )}
      </main>

      {/* Global Chat Widget */}
      <ChatWidget user={user} onSentimentUpdate={handleSentimentUpdate} />

      {/* Footer */}
      <footer className="w-full text-center py-6 text-xs text-gray-400 border-t border-glow-100">
        <p>© 2024 GlowBot Beauty Advisor. Designed for Indian Skincare.</p>
      </footer>
    </div>
  );
}

export default App;