function Card({ title, subtitle, text, image }) {
  return (
    <article className="destination-card">
      {image && (
        <img src={image} alt={title} className="card-image" />
      )}
      <div className="card-content">
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
        <p>{text}</p>
      </div>
    </article>
  );
}

export default Card;
