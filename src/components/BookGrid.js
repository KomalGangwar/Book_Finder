import BookCard from "./BookCard";

function BookGrid({ books, addToFavorites }) {
  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book.key} book={book} addToFavorites={addToFavorites} />
      ))}
    </div>
  );
}

export default BookGrid;
