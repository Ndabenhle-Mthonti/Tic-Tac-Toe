// Shows whose turn it is, or a bold winner/draw message when the game ends.
function Status({ winner, currentPlayer }) {
  if (winner === 'Draw') {
    return <p className="status status--result">Draw!</p>
  }

  if (winner) {
    return <p className="status status--result">Winner: {winner}</p>
  }

  return <p className="status">Next Player: {currentPlayer}</p>
}

export default Status
