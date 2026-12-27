function OrderSummary({ booksCount, total }) {
  return (
    <div className="order-summary">
      <h3>Итого</h3>

      <p>Количество книг: {booksCount}</p>

      <p>Общая стоимость: {total} руб.</p>
    </div>
  );
}

export default OrderSummary;