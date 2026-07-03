import { useReducer, useEffect } from 'react'
import {
  gameReducer,
  initialState,
  getComputerMove,
} from './gameReducer.js'
import Board from './components/Board.js'
import Status from './components/Status.js'
import Scoreboard from './components/Scoreboard.js'
import './App.css'

// Main app — wires up state, dispatch, and all child components
function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  // When vs-computer mode is on and it's O's turn, let the computer play
  // after a short delay so the move feels natural
  useEffect(() => {
    if (!state.vsComputer) return
    if (state.winner !== null) return
    if (state.currentPlayer !== 'O') return

    const timer = setTimeout(() => {
      const moveIndex = getComputerMove(state.board)
      if (moveIndex !== null) {
        dispatch({ type: 'MAKE_MOVE', payload: moveIndex })
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [state.vsComputer, state.currentPlayer, state.winner, state.board])

  // Human clicks a square — dispatch MAKE_MOVE with the cell index
  function handleSquareClick(index) {
    // In vs-computer mode, only X (the human) can click
    if (state.vsComputer && state.currentPlayer === 'O') {
      return
    }

    dispatch({ type: 'MAKE_MOVE', payload: index })
  }

  return (
    <div className="app">
      <h1 className="app__title">Tic Tac Toe</h1>

      <div className="app__layout">
        <Scoreboard scores={state.scores} />

        <div className="game">
          <Status winner={state.winner} currentPlayer={state.currentPlayer} />

          <Board
            board={state.board}
            onSquareClick={handleSquareClick}
            winner={state.winner}
            vsComputer={state.vsComputer}
            currentPlayer={state.currentPlayer}
          />

          <label className="toggle">
            <input
              type="checkbox"
              checked={state.vsComputer}
              onChange={() => dispatch({ type: 'TOGGLE_VS_COMPUTER' })}
            />
            Play vs Computer
          </label>

          <div className="controls">
            <button
              className="btn"
              onClick={() => dispatch({ type: 'RESTART' })}
            >
              Restart Game
            </button>
            <button
              className="btn btn--secondary"
              onClick={() => dispatch({ type: 'RESET_SCORES' })}
            >
              Reset Scores
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
