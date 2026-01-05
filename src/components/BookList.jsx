import BookCard from "./BookCard.jsx";

export default function BookList({ books }) {
  const colors = ["bg-yellow-100", "bg-blue-100", "bg-purple-100"];

  return (
    <div className="flex flex-wrap justify-center">
      {books.map((book, index) => (
        <BookCard
          key={index}
          title={book.title}
          author={book.author}
          description={book.description}
          color={colors[index % colors.length]} // cycle colors
        />
      ))}
    </div>
  );
}
