// Renders one clickable cell in the 3x3 grid.
// Shows X or O when filled; empty cells highlight on hover only when playable.
function Square({ value, isAvailable, onClick }) {
  const isFilled = value !== null

  let squareClass = 'square'
  if (isFilled) {
    squareClass += ' square--filled'
  } else if (isAvailable) {
    squareClass += ' square--available'
  } else {
    squareClass += ' square--unavailable'
  }

  return (
    <button
      className={squareClass}
      onClick={onClick}
      disabled={isFilled}
      aria-label={value ? `Cell ${value}` : 'Empty cell'}
    >
      {value}
    </button>
  )
}

export default Square
