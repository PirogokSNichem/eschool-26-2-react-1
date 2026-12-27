function Card({ title, description, color, children }) {
  return (
    <article
      className="info-card"
      style={{ backgroundColor: color || '#ffffff' }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </article>
  );
}

export default Card;