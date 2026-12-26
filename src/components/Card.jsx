function Card({ title, description, color, children }) {
  return (
    <div
      className="info-card"
      style={{ backgroundColor: color }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}

export default Card;