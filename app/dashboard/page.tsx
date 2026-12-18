"use client";

import { booksData } from "@/data/booksData";
import { Book } from "@/types/book";
import { useState } from "react";
import BookModal from "@/components/BookModal";
import BookCard from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import "@/styles/dashboard.css";

export default function BookStore() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const handleCardClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleOverlayClick = () => {
    setSelectedBook(null);
  };

  return (
    <div className={`dashboard-page ${selectedBook ? "show" : ""}`}>
      <Navbar />
      <main className="dashboard-main">
        <header className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">YOUR NEXT GOOD READ</p>
            <h1>Explore the library</h1>
            <p className="dashboard-description">
              Find a story to settle into.
            </p>
          </div>
          <span className="dashboard-book-count">
            {booksData.length} books
          </span>
        </header>

        <section className="dashboard-books" aria-label="Book collection">
          {booksData.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              handleCardClick={handleCardClick}
            />
          ))}
        </section>
      </main>
      <div
        className="overlay"
        onClick={handleOverlayClick}
        aria-hidden="true"
      ></div>
      <BookModal selectedBook={selectedBook} />
    </div>
  );
}
