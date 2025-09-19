import { Link } from 'react-router-dom';
import { userData, progressSummary } from '../data/mockData.js';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      <div className="welcome-banner">
        <h1>Welcome back, {userData.name}!</h1>
        <p>Ready to continue learning?</p>
      </div>

      <div className="main-cards">
        <div className="continue-learning-card">
          <h2>Continue Learning</h2>
          <div className="last-subject">
            <p className="subject-name">{userData.lastOpenedSubject}</p>
            <p className="chapter-name">{userData.lastOpenedChapter}</p>
          </div>
          <div className="progress-indicator">
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '65%'}}></div>
            </div>
            <span className="progress-text">65% Complete</span>
          </div>
          <Link to="/reader/3" className="continue-btn">
            Continue Reading
          </Link>
        </div>

        <div className="ask-question-card">
          <h2>Ask Any Question</h2>
          <p>Get instant help from our AI tutor</p>
          <Link to="/reader/3" className="ask-btn">
            🎤 Ask AI Tutor
          </Link>
        </div>
      </div>

      <div className="progress-summary">
        <h2>Your Progress Summary</h2>
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-number">{progressSummary.chaptersCompleted}</div>
            <div className="summary-label">Chapters Completed</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">{progressSummary.overallProgress}%</div>
            <div className="summary-label">Overall Progress</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">{progressSummary.activeSubjects}</div>
            <div className="summary-label">Active Subjects</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">{progressSummary.averageScore}%</div>
            <div className="summary-label">Average Score</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/subjects" className="quick-action">
          <span className="action-icon">📚</span>
          <span>Browse Subjects</span>
        </Link>
        <Link to="/reader/1" className="quick-action">
          <span className="action-icon">🎧</span>
          <span>Audio Lessons</span>
        </Link>
      </div>
    </div>
  );
}

export default Home;