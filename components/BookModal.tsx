import { baseUrl } from "@/constants/baseurl";
import "@/styles/dashboard.css";
import { Book } from "@/types/book";

interface BookModalProps {
  selectedBook: Book | null;
}

const BookModal = ({ selectedBook }: BookModalProps) => {
  return (
    <div className="modal">
      {selectedBook && (
        <>
          <div className="book flex open">
            <img
              src={`${baseUrl}${selectedBook.image}`}
              className="front"
              alt={selectedBook.title}
            />
            <ul className="pages">
              <li className="page one"></li>
              <li className="page two"></li>
              <li className="page three"></li>
              <li className="page four"></li>
              <li className="page five"></li>
              <li className="page six"></li>
              <li className="page seven"></li>
            </ul>
            <div
              className="back"
              style={{
                backgroundImage: `url(${baseUrl}${selectedBook.image})`,
              }}
            ></div>
          </div>
          <div className="modal-content">
            <div className="content-left">
              <button className="cost">$ {selectedBook.price}</button>
            </div>
            <div className="content-right">
              <h3 className="modal-title">{selectedBook.title}</h3>
              <h6 className="modal-author">- {selectedBook.author}</h6>
              <div className="description">
                <p>{selectedBook.description}</p>
              </div>
              <div className="modal-genre">
                <h4>{selectedBook.genre}</h4>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BookModal;
