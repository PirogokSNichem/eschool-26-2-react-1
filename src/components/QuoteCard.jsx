function QuoteCard({ quote }) {
  return (
    <article className="quote-card">
      <blockquote className="quote-card__text">
        «{quote.quote}»
      </blockquote>

      <p className="quote-card__author">
        — {quote.author}
      </p>
    </article>
  );
}

export default QuoteCard;