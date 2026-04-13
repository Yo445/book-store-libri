"use client";

import { booksData } from "@/data/booksData";
import { Book } from "@/types/book";
import { useState, useEffect } from "react";
import BookModal from "@/components/BookModal";
import BookCard from "@/components/BookCard";
import "@/styles/dashboard.css";

export default function BookStore() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    // Simulating the window 'load' event
    const handleLoad = () => setIsLoading(false);

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  const handleCardClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleOverlayClick = () => {
    setSelectedBook(null);
  };

  return (
    <div className={`container flex ${selectedBook ? "show" : ""}`}>
      <div className={`subcontainer ${isLoading ? "loading" : ""}`}>
        {/* Overlay */}
        <div className="overlay" onClick={handleOverlayClick}></div>

        {/* Modal */}
        <BookModal selectedBook={selectedBook} />

        {/* Book Cards */}
        {booksData.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            handleCardClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  );
}
