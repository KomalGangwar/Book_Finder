function SearchBar({ query, setQuery, searchBooks }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by title, author, or ISBN..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && searchBooks()}
      />
      <button onClick={searchBooks}>Search</button>
    </div>
  );
}

export default SearchBar;
