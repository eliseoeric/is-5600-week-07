import React from 'react'

export default function Search({ filter }) {
  const [search, setSearch] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    filter(search.trim())
  }

  const handleClear = () => {
    setSearch('')
    filter('')
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor="tag-search">Search by tag</label>
      <div className="search-row">
        <input
          id="tag-search"
          placeholder="Try red, marble, or texture"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          autoComplete="off"
        />
        <button className="btn" type="submit">Search</button>
        <button className="btn btn-ghost" type="button" onClick={handleClear}>Clear</button>
      </div>
      <span className="hint">Filter the catalog by a print tag.</span>
    </form>
  )
}
