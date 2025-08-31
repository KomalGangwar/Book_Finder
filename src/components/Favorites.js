function Favorites({ favorites }) {
  return (
    <div className="favorites">
      <h2>⭐ My Favorites</h2>
      <div className="grid">
        {favorites.map((book) => (
          <div key={book.key} className="fav-card">
            <p className="fav-title">{book.title}</p>
            <p className="fav-author">{book.author_name?.[0]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
