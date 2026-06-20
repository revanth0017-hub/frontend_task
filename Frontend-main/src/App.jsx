import React, { useEffect, useMemo, useState } from 'react'

const App = () => {
  const [product, setproduct] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load products')
        }
        return response.json()
      })
      .then((data) => {
        setproduct(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Unable to load products right now.')
        setLoading(false)
      })
  }, [])

  const categories = useMemo(() => {
    return ['all', ...new Set(product.map((item) => item.category))]
  }, [product])

  const filteredProducts = useMemo(() => {
    return product.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory
      const matchesSearch =
        searchTerm.trim() === '' ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [product, selectedCategory, searchTerm])

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <div>
            <p>Shop</p>
            <strong>Product Store</strong>
          </div>
        </div>

        <div className="search-area">
          <label className="search-box">
            <span className="sr-only">Search products</span>
            <input
              type="text"
              placeholder="Search products or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>

          <label className="filter-box">
            <span className="sr-only">Filter by category</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All categories' : category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">Online Store</p>
          <h1>Simple product catalog</h1>
          <p className="hero-copy">
            Search, filter, and browse products in a clean Amazon-style layout.
          </p>
        </div>
      </section>

      {loading && <p className="status">Loading products...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="results-bar">
            <p>
              Showing <strong>{filteredProducts.length}</strong> products
            </p>
            <p className="results-note">Use search and category filter to narrow results</p>
          </div>

          <main className="grid">
            {filteredProducts.map((items) => {
              return (
                <article className="card" key={items.id}>
                  <div className="image-wrap">
                    <img src={items.image} alt={items.title} />
                  </div>
                  <div className="card-body">
                    <p className="category">{items.category}</p>
                    <h3>{items.title}</h3>
                    <p className="description">{items.description}</p>
                    <div className="footer-row">
                      <span className="price">${items.price}</span>
                      <button type="button">View</button>
                    </div>
                  </div>
                </article>
              )
            })}
          </main>
        </>
      )}
    </div>
  )
}

export default App
