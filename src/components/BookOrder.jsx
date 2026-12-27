import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

const initialBooks = [
  {
    id: 1,
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    price: 900,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
  {
    id: 2,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    price: 400,
    qty: 0,
    type: 'ebook',
  },
  {
    id: 3,
    title: 'Атомные привычки',
    author: 'Джеймс Клир',
    price: 650,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
];

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);

  const [delivery, setDelivery] = useState({
    method: 'pickup',
    point: 'Пункт выдачи №1',
    address: '',
    giftWrap: false,
  });

  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  function handleBookChange(id, patch) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id
          ? { ...book, ...patch }
          : book
      )
    );

    setSent(false);
  }

  function handleDeliveryChange(patch) {
    setDelivery((currentDelivery) => ({
      ...currentDelivery,
      ...patch,
    }));

    setSent(false);
  }

  function handleGiftChange(patch) {
    if (patch.isGift !== undefined) {
      setIsGift(patch.isGift);
    }

    if (patch.giftNote !== undefined) {
      setGiftNote(patch.giftNote);
    }

    setSent(false);
  }

  const booksCount = books.reduce(
    (sum, book) => sum + book.qty,
    0
  );

  const total = books.reduce((sum, book) => {
    const coverPrice =
      book.type === 'paper' && book.cover === 'hard'
        ? 200
        : 0;

    return sum + book.qty * (book.price + coverPrice);
  }, 0) + (delivery.giftWrap ? 100 : 0);

  const order = {
    books,
    delivery,
    isGift,
    giftNote: isGift ? giftNote : '',
  };

  function handleSubmit() {
    setSent(true);
  }

  function handleReset() {
    setBooks(
      initialBooks.map((book) => ({ ...book }))
    );

    setDelivery({
      method: 'pickup',
      point: 'Пункт выдачи №1',
      address: '',
      giftWrap: false,
    });

    setIsGift(false);
    setGiftNote('');
    setSent(false);
  }

  return (
    <section className="book-order">
      <h2>Заказ книг</h2>

      <div className="book-list">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onChange={(patch) =>
              handleBookChange(book.id, patch)
            }
          />
        ))}
      </div>

      <DeliveryOptions
        delivery={delivery}
        onChange={handleDeliveryChange}
      />

      <GiftSection
        isGift={isGift}
        giftNote={giftNote}
        onChange={handleGiftChange}
      />

      <OrderSummary
        booksCount={booksCount}
        total={total}
      />

      <div className="order-buttons">
        <button
          onClick={handleSubmit}
          disabled={booksCount === 0}
        >
          Оформить заказ
        </button>

        <button onClick={handleReset}>
          Сбросить
        </button>
      </div>

      {sent && (
        <div className="order-result">
          <h3>Заказ оформлен!</h3>
          <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}

export default BookOrder;