// All 8 winning lines on a 3x3 board (rows, columns, diagonals)
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

// Starting state for a new game session
export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  scores: { X: 0, O: 0, Draws: 0 },
  vsComputer: false,
}

// Checks the board for a winner or a full-board draw.
// Returns "X", "O", "Draw", or null if the game is still going.
export function calculateWinner(board) {
  for (const line of WINNING_LINES) {
    const [first, second, third] = line
    if (
      board[first] &&
      board[first] === board[second] &&
      board[first] === board[third]
    ) {
      return board[first]
    }
  }

  const isBoardFull = board.every((cell) => cell !== null)
  if (isBoardFull) {
    return 'Draw'
  }

  return null
}

// Picks a random empty cell index for the computer (easy mode).
// Returns null if no empty cells remain.
export function getComputerMove(board) {
  const emptyIndices = board
    .map((cell, index) => (cell === null ? index : null))
    .filter((index) => index !== null)

  if (emptyIndices.length === 0) {
    return null
  }

  const randomIndex = Math.floor(Math.random() * emptyIndices.length)
  return emptyIndices[randomIndex]
}

// Switches between X and O
function getNextPlayer(currentPlayer) {
  return currentPlayer === 'X' ? 'O' : 'X'
}

// Main reducer — all game state changes go through here
export function gameReducer(state, action) {
  switch (action.type) {
    // MAKE_MOVE: place the current player's mark on an empty cell,
    // check for win/draw, update scores if the round ends, switch turns
    case 'MAKE_MOVE': {
      const cellIndex = action.payload

      // Ignore invalid moves (filled cell or game already over)
      if (state.board[cellIndex] !== null || state.winner !== null) {
        return state
      }

      const newBoard = [...state.board]
      newBoard[cellIndex] = state.currentPlayer

      const result = calculateWinner(newBoard)

      if (result) {
        const newScores = { ...state.scores }
        if (result === 'Draw') {
          newScores.Draws += 1
        } else {
          newScores[result] += 1
        }

        return {
          ...state,
          board: newBoard,
          winner: result,
          scores: newScores,
        }
      }

      return {
        ...state,
        board: newBoard,
        currentPlayer: getNextPlayer(state.currentPlayer),
      }
    }

    // RESTART: clear the board for a new round but keep the scoreboard
    case 'RESTART':
      return {
        ...state,
        board: Array(9).fill(null),
        currentPlayer: 'X',
        winner: null,
      }

    // RESET_SCORES: set all win/draw counters back to zero
    case 'RESET_SCORES':
      return {
        ...state,
        scores: { X: 0, O: 0, Draws: 0 },
      }

    // TOGGLE_VS_COMPUTER: switch between 2-player and vs-computer mode
    case 'TOGGLE_VS_COMPUTER':
      return {
        ...state,
        vsComputer: !state.vsComputer,
        board: Array(9).fill(null),
        currentPlayer: 'X',
        winner: null,
      }

    default:
      return state
  }
}
