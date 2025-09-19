import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { chatMessages, textbookContent } from '../data/mockData.js';
import '../styles/Reader.css';

function Reader() {
  const { chapterId } = useParams();
  const [currentPanel, setCurrentPanel] = useState('ai');
  const [messages, setMessages] = useState(chatMessages);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleVoiceInput = () => {
    setIsRecording(true);
    
    // Simulate voice input processing
    setTimeout(() => {
      setIsRecording(false);
      
      // Add simulated student message
      const studentMessage = {
        id: Date.now(),
        sender: 'student',
        message: "Can you explain this concept in more detail?",
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, studentMessage]);
      
      // Add simulated tutor response
      setTimeout(() => {
        const tutorResponse = {
          id: Date.now() + 1,
          sender: 'tutor',
          message: "Of course! Let me break this down step by step. This concept builds on the previous chapter where we discussed basic principles. The key point to understand is...",
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, tutorResponse]);
      }, 1500);
    }, 2000);
  };

  const currentContent = textbookContent[chapterId] || textbookContent[1];

  return (
    <div className="reader">
      <div className="reader-header">
        <Link to="/chapters/science" className="back-btn" onClick={() => {
          try { localStorage.setItem('lastChapterRoute', `/reader/${chapterId || 1}`) } catch {}
        }}>
          ← Back to Chapters
        </Link>
        <h1 className="chapter-title">{currentContent.title}</h1>
        
      </div>

      <div className="reader-tabs" role="tablist" aria-label="Reader mode">
          <button
            role="tab"
            aria-selected={currentPanel === 'ai'}
            className={`rtab ${currentPanel === 'ai' ? 'active' : ''}`}
            onClick={() => setCurrentPanel('ai')}
          >
            Audio
          </button>
          <button
            role="tab"
            aria-selected={currentPanel === 'textbook'}
            className={`rtab ${currentPanel === 'textbook' ? 'active' : ''}`}
            onClick={() => setCurrentPanel('textbook')}
          >
            Text
          </button>
      </div>

      <div className="reader-container">
        {/* AI Conversation Panel */}
        <div className={`panel ai-panel ${currentPanel === 'ai' ? 'active' : 'hidden'}`}>
          <div className="panel-header"><h2>AI Conversation</h2></div>
          <h2 className="visually-hidden">AI Conversation</h2>
          
          <div className="chat-container">
            <div className="messages">
              {messages.map(message => (
                <div 
                  key={message.id} 
                  className={`message ${message.sender === 'tutor' ? 'tutor-message' : 'student-message'}`}
                >
                  <div className="message-content">
                    {message.message}
                  </div>
                  <div className="message-time">
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="chat-input">
            <span className="input-hint">Voice input is available from the header mic.</span>
          </div>
        </div>

        {/* NCERT Textbook Panel */}
        <div className={`panel textbook-panel ${currentPanel === 'textbook' ? 'active' : 'hidden'}`}>
          <div className="panel-header"><h2>NCERT Textbook</h2></div>
          
          <div className="textbook-content">
            <div className="content-text">
              {currentContent.content.split('\n').map((paragraph, index) => (
                paragraph.trim() && (
                  <p key={index} className="content-paragraph">
                    {paragraph.trim()}
                  </p>
                )
              ))}
            </div>
          </div>

          <div className="textbook-controls">
            <button 
              className="nav-btn prev-btn"
              onClick={() => console.log('Previous chapter')}
            >
              ◀ Previous
            </button>
            <div className="reading-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '65%'}}></div>
              </div>
              <span className="progress-text">65% Complete</span>
            </div>
            <button 
              className="nav-btn next-btn"
              onClick={() => console.log('Next chapter')}
            >
              Next ▶
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Panel Indicator */}
      <div className="panel-indicator">
        <button 
          className={`indicator-dot ${currentPanel === 'ai' ? 'active' : ''}`}
          onClick={() => setCurrentPanel('ai')}
          aria-label="AI Conversation"
        >
        </button>
        <button 
          className={`indicator-dot ${currentPanel === 'textbook' ? 'active' : ''}`}
          onClick={() => setCurrentPanel('textbook')}
          aria-label="Textbook"
        >
        </button>
      </div>
    </div>
  );
}

export default Reader;