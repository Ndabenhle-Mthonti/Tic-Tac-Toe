// Displays X wins, O wins, and draws from the reducer's scores object.
function Scoreboard({ scores }) {
  return (
    <div className="scoreboard">
      <h2 className="scoreboard__title">Scoreboard</h2>
      <p>X wins: {scores.X}</p>
      <p>O wins: {scores.O}</p>
      <p>Draws: {scores.Draws}</p>
    </div>
  )
}

export default Scoreboard
