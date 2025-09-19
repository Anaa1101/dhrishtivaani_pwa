import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/App.jsx'
import './index.css'

// Register service worker for PWA functionality
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/service-worker.js');
      console.log('SW registered: ', registration);
      
      // Handle service worker updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              // New content is available, notify user
              console.log('New content is available; please refresh.');
            } else {
              // Content is cached for offline use
              console.log('Content is cached for offline use.');
            }
          }
        });
      });
    } catch (error) {
      console.log('SW registration failed: ', error);
    }
  });
}

// Handle app updates
let refreshing;
navigator.serviceWorker?.addEventListener('controllerchange', () => {
  if (refreshing) return;
  window.location.reload();
  refreshing = true;
});

// Network status monitoring
function updateNetworkStatus() {
  const isOnline = navigator.onLine;
  console.log(`Network status: ${isOnline ? 'online' : 'offline'}`);
  
  // Add visual indicator for offline status
  const existingIndicator = document.querySelector('.offline-indicator');
  
  if (!isOnline && !existingIndicator) {
    const indicator = document.createElement('div');
    indicator.className = 'offline-indicator';
    indicator.textContent = '📡 Offline Mode';
    document.body.appendChild(indicator);
  } else if (isOnline && existingIndicator) {
    existingIndicator.remove();
  }
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus(); // Initial check

// Initialize app
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Performance monitoring
if (window.performance) {
  window.addEventListener('load', () => {
    const navigation = performance.getEntriesByType('navigation')[0];
    console.log(`Page load time: ${navigation.loadEventEnd - navigation.fetchStart}ms`);
  });
}

// Accessibility enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Add skip link for keyboard navigation
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'skip-link';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #000;
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 1000;
    border-radius: 4px;
  `;
  
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  document.body.insertBefore(skipLink, document.body.firstChild);
});

// Voice command global handler
window.addEventListener('keydown', (event) => {
  // Space bar for voice commands
  if (event.code === 'Space' && event.ctrlKey) {
    event.preventDefault();
    console.log('Voice command shortcut activated');
    // Trigger voice input
    const micButton = document.querySelector('.floating-mic-btn');
    if (micButton) {
      micButton.click();
    }
  }
});

// Text-to-speech functionality
window.speechSynthesis.onvoiceschanged = () => {
  const voices = window.speechSynthesis.getVoices();
  console.log('Available voices:', voices.length);
};

// Global error handling
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  event.preventDefault();
});