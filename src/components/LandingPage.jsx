import { useState } from 'react'
import './LandingPage.css'

function LandingPage({ onSubmit, loading, error }) {
  const [url, setUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (url.trim()) {
      onSubmit(url.trim())
    }
  }

  const convertToCSVUrl = (url) => {
    // Convert Google Sheets URL to CSV export URL
    // Format: https://docs.google.com/spreadsheets/d/{id}/edit...
    // To: https://docs.google.com/spreadsheets/d/{id}/export?format=csv
    const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/)
    if (match) {
      return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv`
    }
    return url
  }

  const handlePaste = (e) => {
    const pastedUrl = e.target.value
    setUrl(convertToCSVUrl(pastedUrl))
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="title">Teacher Vision Constellation</h1>
        <p className="subtitle">
          Visualize teacher aspirations and hopes for science education
        </p>

        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <input
              type="text"
              value={url}
              onChange={handlePaste}
              placeholder="Paste your public Google Sheet URL here..."
              className="url-input"
              disabled={loading}
            />
            <button type="submit" className="submit-button" disabled={loading || !url}>
              {loading ? 'Loading...' : 'Visualize'}
            </button>
          </div>
          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="instructions">
          <h3>How to use:</h3>
          <ol>
            <li>Make sure your Google Sheet is publicly accessible</li>
            <li>Copy the sheet URL from your browser</li>
            <li>Paste it above and click Visualize</li>
          </ol>
          <details className="format-details">
            <summary>Expected sheet format</summary>
            <ul>
              <li><strong>Name:</strong> Teacher name</li>
              <li><strong>Years:</strong> Years teaching</li>
              <li><strong>Selection1, Selection2, Selection3:</strong> Aspiration codes</li>
              <li><strong>Hope:</strong> What do you hope students carry with them?</li>
              <li><strong>Moment:</strong> Describe a moment when it felt right</li>
            </ul>
            <p>Valid aspiration codes: capable, curiosity, arguing, voice, messiness, wonder, questions</p>
          </details>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
