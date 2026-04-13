import { baseUrl } from "@/constants/baseurl";
import { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
  handleCardClick: (book: Book) => void;
}

export default function BookCard({ book, handleCardClick }: BookCardProps) {
  return (
    <div
      key={book.id}
      className="img-container"
      onClick={() => handleCardClick(book)}
    >
      <div className="img-subcontainer">
        <img
          src={`${baseUrl}${book.image}`}
          className="book-img"
          id={book.id.toString()}
          alt={book.title}
        />
      </div>
      <div className="content flex">
        <h3 className="title">{book.title}</h3>
        <div className="wrapper flex">
          <p className="default">- by </p>
          <p className="author">{book.author}</p>
        </div>
        <p className="genre">{book.genre}</p>
      </div>
    </div>
  );
}
