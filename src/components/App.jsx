import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './Home.jsx';
import Subjects from './Subjects.jsx';
import Chapters from './Chapters.jsx';
import Reader from './Reader.jsx';
import Navbar from './Navbar.jsx';
import '../styles/App.css';

function App() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to install prompt: ${outcome}`);
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  const handleVoiceCommand = () => {
    console.log('Voice command activated');
    // Simulate voice recognition
    const commands = [
      'Continue learning',
      'Go to subjects', 
      'Ask question',
      'Next chapter'
    ];
    const randomCommand = commands[Math.floor(Math.random() * commands.length)];
    console.log(`Voice command: ${randomCommand}`);
  };

  return (
    <Router>
      <div className="app">
        <Navbar />
        {showInstallPrompt && (
          <div className="install-prompt">
            <div className="install-content">
              <span>Install Drishti-Vani for a better experience!</span>
              <button onClick={handleInstallClick} className="install-btn">
                Install
              </button>
              <button 
                onClick={() => setShowInstallPrompt(false)} 
                className="dismiss-btn"
              >
                ✕
              </button>
            </div>
          </div>
        )}
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/chapters/:subjectId" element={<Chapters />} />
            <Route path="/reader/:chapterId" element={<Reader />} />
          </Routes>
        </main>

        <button 
          className="floating-mic-btn" 
          onClick={handleVoiceCommand}
          aria-label="Voice commands"
        >
          🎤
        </button>
      </div>
    </Router>
  );
}

export default App;