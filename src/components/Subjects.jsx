import { Link } from 'react-router-dom';
import { subjects } from '../data/mockData.js';
import '../styles/Subjects.css';

function Subjects() {
  return (
    <div className="subjects">
      <header className="subjects-header">
        <h1>Choose a Subject to Explore</h1>
        <p>Continue your learning journey</p>
      </header>

      <div className="subjects-grid">
        {subjects.map(subject => (
          <Link 
            key={subject.id} 
            to={`/chapters/${subject.id}`} 
            className="subject-card"
          >
            <div className="subject-icon">{subject.icon}</div>
            <div className="subject-info">
              <h2 className="subject-name">{subject.name}</h2>
              <div className="subject-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${subject.progress}%`}}
                  ></div>
                </div>
                <div className="progress-text">
                  <span className="progress-percent">{subject.progress}%</span>
                  <span className="chapters-text">
                    {subject.completedChapters} of {subject.totalChapters} chapters completed
                  </span>
                </div>
              </div>
            </div>
            <div className="subject-arrow">→</div>
          </Link>
        ))}
      </div>

      <div className="subjects-footer">
        <Link to="/" className="back-home-btn">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Subjects;