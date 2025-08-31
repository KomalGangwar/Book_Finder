import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookGrid from "./components/BookGrid";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 20)); // top 20 results
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const addToFavorites = (book) => {
    if (!favorites.find((b) => b.key === book.key)) {
      setFavorites([...favorites, book]);
    }
  };

  return (
    <div className="container">
      <Header />
      <SearchBar query={query} setQuery={setQuery} searchBooks={searchBooks} />
      {loading && <p className="loading">Loading books...</p>}
      <BookGrid books={books} addToFavorites={addToFavorites} />
      {favorites.length > 0 && <Favorites favorites={favorites} />}
    </div>
  );
}

export default App;
