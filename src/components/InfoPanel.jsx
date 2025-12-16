import './InfoPanel.css'

function InfoPanel({ item, totalTeachers }) {
  if (!item) {
    return (
      <div className="info-panel">
        <div className="info-content">
          <h2>Teacher Vision Constellation</h2>
          <p className="info-subtitle">
            Hover over nodes to explore teacher aspirations and responses
          </p>
          <div className="legend">
            <div className="legend-item">
              <div className="legend-dot aspiration"></div>
              <span>Aspirations (sized by teacher count)</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot teacher"></div>
              <span>Teachers</span>
            </div>
          </div>
          <div className="stats">
            <div className="stat">
              <div className="stat-value">{totalTeachers}</div>
              <div className="stat-label">Teachers</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (item.type === 'aspiration') {
    return (
      <div className="info-panel active">
        <div className="info-content">
          <div className="info-header">
            <h2>{item.label}</h2>
            <span className="badge">{item.count} {item.count === 1 ? 'teacher' : 'teachers'}</span>
          </div>
          <p className="info-description">
            {getAspirationDescription(item.name)}
          </p>
          <div className="percentage">
            {Math.round((item.count / totalTeachers) * 100)}% of teachers selected this aspiration
          </div>
        </div>
      </div>
    )
  }

  if (item.type === 'teacher') {
    return (
      <div className="info-panel active">
        <div className="info-content">
          <div className="info-header">
            <h2>{item.name}</h2>
            <span className="badge">{item.years} {item.years === 1 ? 'year' : 'years'}</span>
          </div>

          <div className="info-section">
            <h3>Selected Aspirations</h3>
            <div className="aspirations-list">
              {item.selections.map((sel, i) => (
                <span key={i} className="aspiration-tag">
                  {sel.charAt(0).toUpperCase() + sel.slice(1)}
                </span>
              ))}
            </div>
          </div>

          {item.hope && (
            <div className="info-section">
              <h3>Hope for Students</h3>
              <blockquote>{item.hope}</blockquote>
            </div>
          )}

          {item.moment && (
            <div className="info-section">
              <h3>A Moment When It Felt Right</h3>
              <blockquote>{item.moment}</blockquote>
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}

function getAspirationDescription(name) {
  const descriptions = {
    capable: 'Helping students feel capable and confident in their abilities',
    curiosity: 'Fostering natural curiosity and wonder about the world',
    arguing: 'Encouraging respectful debate and evidence-based reasoning',
    voice: 'Empowering students to find and use their unique voice',
    messiness: 'Embracing the messy, non-linear nature of learning',
    wonder: 'Cultivating a sense of wonder and awe about science',
    questions: 'Teaching students to ask meaningful questions'
  }
  return descriptions[name] || 'An important aspiration for science education'
}

export default InfoPanel
