// Small tic-tac-toe grid logo for the top-left corner
function Logo() {
  return (
    <div className="logo" aria-label="Tic Tac Toe">
      <svg
        className="logo__svg"
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        {/* Grid lines */}
        <line x1="16" y1="4" x2="16" y2="44" stroke="currentColor" strokeWidth="2" />
        <line x1="32" y1="4" x2="32" y2="44" stroke="currentColor" strokeWidth="2" />
        <line x1="4" y1="16" x2="44" y2="16" stroke="currentColor" strokeWidth="2" />
        <line x1="4" y1="32" x2="44" y2="32" stroke="currentColor" strokeWidth="2" />

        {/* X in top-left */}
        <line x1="6" y1="6" x2="14" y2="14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="14" y1="6" x2="6" y2="14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        {/* O in top-middle */}
        <circle cx="24" cy="10" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />

        {/* O in mid-left */}
        <circle cx="10" cy="24" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />

        {/* X in bottom-middle */}
        <line x1="20" y1="36" x2="28" y2="44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="36" x2="20" y2="44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        {/* X in bottom-right */}
        <line x1="36" y1="36" x2="44" y2="44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="44" y1="36" x2="36" y2="44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export default Logo
