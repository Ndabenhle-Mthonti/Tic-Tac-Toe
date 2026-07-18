// Simple cartoon avatar used next to each player's score card
function Avatar({ player, color }) {
  return (
    <div className="avatar" style={{ backgroundColor: color }} aria-hidden="true">
      {player === 'X' ? (
        // Player X — short hair, blue tones
        <svg viewBox="0 0 80 80" className="avatar__face">
          <circle cx="40" cy="36" r="18" fill="#f5c9a8" />
          <ellipse cx="40" cy="22" rx="18" ry="10" fill="#3b82a0" />
          <path d="M22 28 Q40 18 58 28" fill="#3b82a0" />
          <circle cx="33" cy="36" r="2.2" fill="#222" />
          <circle cx="47" cy="36" r="2.2" fill="#222" />
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#c47a5a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : (
        // Player O — glasses, warmer tones
        <svg viewBox="0 0 80 80" className="avatar__face">
          <circle cx="40" cy="36" r="18" fill="#f0b894" />
          <ellipse cx="40" cy="20" rx="17" ry="9" fill="#5c4033" />
          <circle cx="33" cy="36" r="2.2" fill="#222" />
          <circle cx="47" cy="36" r="2.2" fill="#222" />
          <circle cx="33" cy="36" r="6" fill="none" stroke="#222" strokeWidth="1.8" />
          <circle cx="47" cy="36" r="6" fill="none" stroke="#222" strokeWidth="1.8" />
          <line x1="39" y1="36" x2="41" y2="36" stroke="#222" strokeWidth="1.8" />
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#c47a5a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  )
}

// Shows one player's avatar, name, mark, and win count.
// The active player's score box turns yellow.
function PlayerCard({ name, mark, score, isActive, avatarColor }) {
  return (
    <div className={`player-card ${isActive ? 'player-card--active' : ''}`}>
      <Avatar player={mark} color={avatarColor} />
      <div className="player-card__info">
        <p className="player-card__name">
          {name} ({mark.toLowerCase()})
        </p>
        <p className="player-card__score">{score}</p>
      </div>
    </div>
  )
}

export default PlayerCard
