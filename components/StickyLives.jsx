export default function StickyLives({ lives, streak }) {
  return (
    <div className="lives-block" aria-label={`${lives} sticky note lives remaining`}>
      <div className="lives-icons">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={index < lives ? 'life-note life-note-active' : 'life-note'}
            aria-hidden="true"
          >
            🗒️
          </span>
        ))}
      </div>
      <div className="lives-caption">Streak bonus: {streak}/5</div>
    </div>
  );
}
