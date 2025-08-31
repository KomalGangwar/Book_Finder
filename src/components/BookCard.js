import { motion } from "framer-motion";

function BookCard({ book, addToFavorites }) {
  return (
    <motion.div
      key={book.key}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="card">
        <img
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/150"
          }
          alt={book.title}
          className="book-cover"
        />
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">{book.author_name?.[0]}</p>
        <p className="book-year">{book.first_publish_year}</p>
        <button className="fav-btn" onClick={() => addToFavorites(book)}>
          ⭐ Add to Favorites
        </button>
      </div>
    </motion.div>
  );
}

export default BookCard;
