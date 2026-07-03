import Square from './Square.js'

// Renders the 3x3 grid by mapping over the board array.
// Each square calls onSquareClick with its index when clicked.
function Board({ board, onSquareClick, winner, vsComputer, currentPlayer }) {
  // A square can be played when it is empty, the game is not over,
  // and (in vs-computer mode) it is the human player's turn (X).
  const isHumanTurn = !vsComputer || currentPlayer === 'X'
  const gameInProgress = winner === null

  return (
    <div className="board">
      {board.map((cellValue, index) => {
        const isAvailable =
          cellValue === null && gameInProgress && isHumanTurn

        return (
          <Square
            key={index}
            value={cellValue}
            isAvailable={isAvailable}
            onClick={() => onSquareClick(index)}
          />
        )
      })}
    </div>
  )
}

export default Board
