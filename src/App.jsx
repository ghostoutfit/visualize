import { useState, useEffect } from 'react'
import LandingPage from './components/LandingPage'
import Constellation from './components/Constellation'
import { fetchSheetData } from './utils/dataFetcher'
import './App.css'

function App() {
  const [sheetUrl, setSheetUrl] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Check for sheet URL in query parameters
    const params = new URLSearchParams(window.location.search)
    const urlParam = params.get('sheet')
    if (urlParam) {
      setSheetUrl(urlParam)
      loadData(urlParam)
    }
  }, [])

  const loadData = async (url) => {
    setLoading(true)
    setError(null)
    try {
      const parsedData = await fetchSheetData(url)
      setData(parsedData)

      // Update URL with query parameter for sharing
      const newUrl = new URL(window.location)
      newUrl.searchParams.set('sheet', url)
      window.history.pushState({}, '', newUrl)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (url) => {
    setSheetUrl(url)
    loadData(url)
  }

  const handleReset = () => {
    setData(null)
    setSheetUrl('')
    setError(null)
    window.history.pushState({}, '', window.location.pathname)
  }

  return (
    <div className="app">
      {!data ? (
        <LandingPage
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />
      ) : (
        <Constellation
          data={data}
          onReset={handleReset}
          sheetUrl={sheetUrl}
        />
      )}
    </div>
  )
}

export default App
