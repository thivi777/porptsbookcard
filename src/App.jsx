import { useState, useEffect } from "react";
import BookList from "./components/BookList.jsx";
import "./index.css";


export default function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks([
      {
        title: "The Secret",
        author: "Rhonda Byrne",
        description: "A book about the law of attraction and positive thinking."
      },
      {
        title: "The Power of Your Subconscious Mind",
        author: "Joseph Murphy",
        description: "Learn how to tap into your subconscious to improve your life."
      },
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        description: "A young wizard discovers his magical abilities and attends Hogwarts."
      }
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Book List
      </h1>
      <BookList books={books} />
    </div>
  );
}
