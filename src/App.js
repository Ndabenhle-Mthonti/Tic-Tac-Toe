import { useReducer, useEffect, useState } from 'react'
import {
  gameReducer,
  initialState,
  getComputerMove,
} from './gameReducer.js'
import Board from './components/Board.js'
import Status from './components/Status.js'
import Logo from './components/Logo.js'
import PlayerCard from './components/PlayerCard.js'
import './App.css'

// Main app — wires up state, dispatch, and all child components
function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const [darkMode, setDarkMode] = useState(false)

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

  // Highlight the current player's card (or the winner's card)
  const activeMark =
    state.winner && state.winner !== 'Draw' ? state.winner : state.currentPlayer

  const playerOName = state.vsComputer ? 'Computer' : 'Player O'

  return (
    <div className={`app ${darkMode ? 'app--dark' : ''}`}>
      <header className="app__header">
        <Logo />
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? (
            // Sun icon
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            // Moon icon
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z" />
            </svg>
          )}
        </button>
      </header>

      <main className="app__main">
        <PlayerCard
          name="Player X"
          mark="X"
          score={state.scores.X}
          isActive={activeMark === 'X' && !state.winner}
          avatarColor="#9ec9d9"
        />

        <div className="game">
          <Status winner={state.winner} currentPlayer={state.currentPlayer} />

          <Board
            board={state.board}
            onSquareClick={handleSquareClick}
            winner={state.winner}
            vsComputer={state.vsComputer}
            currentPlayer={state.currentPlayer}
          />

          <p className="draws">Draws: {state.scores.Draws}</p>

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

        <PlayerCard
          name={playerOName}
          mark="O"
          score={state.scores.O}
          isActive={activeMark === 'O' && !state.winner}
          avatarColor="#e8a87c"
        />
      </main>
    </div>
  )
}

export default App
