function BookCard({ book, onChange }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>Автор: {book.author}</p>

      <p>Цена: {book.price} руб.</p>

      <div className="book-quantity">
        <span>Количество:</span>

        <button
          onClick={() =>
            onChange({ qty: Math.max(0, book.qty - 1) })
          }
        >
          −
        </button>

        <span>{book.qty}</span>

        <button
          onClick={() =>
            onChange({ qty: book.qty + 1 })
          }
        >
          +
        </button>
      </div>

      <div>
        <label>
          Тип книги:

          <select
            value={book.type}
            onChange={(event) =>
              onChange({ type: event.target.value })
            }
          >
            <option value="paper">Бумажная</option>
            <option value="ebook">Электронная</option>
          </select>
        </label>
      </div>

      {book.type === 'paper' && (
        <div>
          <label>
            Обложка:

            <select
              value={book.cover}
              onChange={(event) =>
                onChange({ cover: event.target.value })
              }
            >
              <option value="soft">Мягкая</option>
              <option value="hard">Твёрдая (+200 руб.)</option>
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

export default BookCard;