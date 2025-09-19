import { Link, useParams } from 'react-router-dom';
import { subjects, chapters } from '../data/mockData.js';
import '../styles/Chapters.css';

function Chapters() {
  const { subjectId } = useParams();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectChapters = chapters[subjectId] || [];

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { text: 'Completed', class: 'completed' },
      'in-progress': { text: 'In Progress', class: 'in-progress' },
      'not-started': { text: 'Not Started', class: 'not-started' }
    };
    return statusConfig[status] || statusConfig['not-started'];
  };

  return (
    <div className="chapters">
      <header className="chapters-header">
        <Link to="/subjects" className="back-btn">
          ← Back to Subjects
        </Link>
        <div className="subject-info">
          <h1>{subject?.name} Chapters</h1>
          <p>Progress: {subject?.progress}% • {subject?.completedChapters}/{subject?.totalChapters} completed</p>
        </div>
      </header>

      <div className="chapters-list">
        {subjectChapters.map(chapter => {
          const statusBadge = getStatusBadge(chapter.status);
          return (
            <div key={chapter.id} className="chapter-item">
              <div className="chapter-content">
                <div className="chapter-header">
                  <h3 className="chapter-title">
                    Chapter {chapter.id}: {chapter.title}
                  </h3>
                  <span className={`status-badge ${statusBadge.class}`}>
                    {statusBadge.text}
                  </span>
                </div>
                
                <div className="chapter-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${chapter.progress}%`}}
                    ></div>
                  </div>
                  <div className="progress-info">
                    <span className="progress-percent">{chapter.progress}%</span>
                    {chapter.score > 0 && (
                      <span className="score">Score: {chapter.score}%</span>
                    )}
                  </div>
                </div>
              </div>

              <Link 
                to={`/reader/${chapter.id}`} 
                className="play-btn"
                aria-label={`Start reading ${chapter.title}`}
                onClick={() => { try { localStorage.setItem('lastChapterRoute', `/reader/${chapter.id}`) } catch {} }}
              >
                ▶
              </Link>
            </div>
          );
        })}
      </div>

      <div className="chapters-footer">
        <div className="subject-summary">
          <h3>Subject Summary</h3>
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-number">{subject?.completedChapters}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">{subject?.progress}%</span>
              <span className="stat-label">Progress</span>
            </div>
            <div className="stat">
              <span className="stat-number">{subject?.totalChapters}</span>
              <span className="stat-label">Total Chapters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chapters;