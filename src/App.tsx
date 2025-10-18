import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

type Listing = {
  id: string
  title: string
  price: string
  location: string
  imageLink: string
  link: string
  description: string
  scrapedAt: string
}

type ApiResponse = {
  success: boolean
  count: number
  listings: Listing[]
  timestamp: string
}

function App() {
  const [listings, setListings] = useState<Listing[] | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)

  const apiUrl = useMemo(() => {
    return (
      import.meta.env.VITE_API_URL ||
      'https://3jkytgq483.execute-api.us-east-1.amazonaws.com/dev/hot-tubs'
    )
  }, [])

  const fetchListings = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(apiUrl, {
        headers: {
          // Some APIs require Authorization; this matches your sample request
          Authorization: 'test',
        },
      })
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }
      const data: ApiResponse = await response.json()
      if (!data.success) {
        throw new Error('API returned unsuccessful response')
      }
      setListings(data.listings)
      setLastUpdated(data.timestamp || new Date().toISOString())
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
      setListings(null)
    } finally {
      setLoading(false)
    }
  }, [apiUrl])

  useEffect(() => {
    fetchListings()
  }, [fetchListings])

  return (
    <div className="container">
      <header className="header">
        <h1>Free Hot Tubs</h1>
        <div className="header-actions">
          <button className="refresh-button" onClick={fetchListings} disabled={loading}>
            {loading ? 'Loading…' : 'Refresh'}
          </button>
          {lastUpdated && (
            <span className="timestamp">Updated {new Date(lastUpdated).toLocaleString()}</span>
          )}
        </div>
      </header>

      {error && (
        <div className="error">
          <span>Failed to load listings: {error}</span>
          <button onClick={fetchListings} className="retry-button">Try again</button>
        </div>
      )}

      {!error && loading && (
        <div className="loading">Loading listings…</div>
      )}

      {!error && !loading && listings && listings.length === 0 && (
        <div className="empty">No listings found.</div>
      )}

      {!error && !loading && listings && listings.length > 0 && (
        <ul className="grid">
          {listings.map((item) => (
            <li key={item.id} className="card">
              <a href={item.link} target="_blank" rel="noreferrer" className="image-link">
                {/* Image might be missing or blocked; let it fail gracefully */}
                <img src={item.imageLink} alt={item.title} className="image" />
              </a>
              <div className="card-body">
                <div className="title-row">
                  <a href={item.link} target="_blank" rel="noreferrer" className="title">
                    {item.title}
                  </a>
                  <span className="price">{item.price}</span>
                </div>
                <div className="meta">
                  <span className="location">{item.location}</span>
                  <span className="date">{new Date(item.scrapedAt).toLocaleString()}</span>
                </div>
                <p className="description">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
