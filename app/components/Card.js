import LikeButton from "./LikeButton";

export default function Card({ name, blurb, rating, emoji, image }) {
  return (
    <article className="music-card">
      <div className="music-card-img-wrap">
        <img src={image} alt={name} />
      </div>
      <div className="music-card-body">
        <h2>{name} {emoji}</h2>
        <p className="music-card-text">{blurb}</p>
        <p className="music-stars-row">{'⭐'.repeat(rating)}</p>
        <div className="music-card-action">
          <LikeButton />
        </div>
      </div>
    </article>
  );
}
