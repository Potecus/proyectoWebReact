import { useState } from "react";

// Importa useState para guardar datos que pueden cambiar.

/* Esta es la función que muestra el tablero. */
function Board({ xIsNext, squares, onPlay }) {
  // Se ejecuta cuando hacemos clic en un casillero.
  function handleClick(i) {
    // Si ya ganó alguien o el casillero está ocupado, no hace nada.
    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    // Hace una copia del tablero.
    const nextSquares = squares.slice();

    // Coloca una X o una O según el turno.
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    // Envía el tablero actualizado.
    onPlay(nextSquares);
  }

  // Representa un solo casillero.
  function Square({ value, onSquareClick }) {
    return (
      // Botón donde aparece la X o la O.
      <button className="square" onClick={onSquareClick}>
        {value}
      </button>
    );
  }

  // Guarda quién ganó.
  const winner = calculateWinner(squares);

  // Texto que se mostrará arriba del tablero.
  let status;

  // Si hay ganador, lo muestra.
  if (winner) {
    status = "Ganador: " + winner;
  } else {
    // Si no, muestra de quién es el turno.
    status = "Siguiente jugador: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      {/* Muestra el estado del juego. */}
      <div className="status">{status}</div>

      {/* Primera fila */}
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>

      {/* Segunda fila */}
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>

      {/* Tercera fila */}
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

// Función principal del juego.
export default function Game() {
  // Guarda todas las jugadas.
  const [history, setHistory] = useState([Array(9).fill(null)]);

  // Guarda en qué jugada estamos.
  const [currentMove, setCurrentMove] = useState(0);

  // Decide si juega X o O.
  const xIsNext = currentMove % 2 === 0;

  // Obtiene el tablero actual.
  const currentSquares = history[currentMove];

  // Se ejecuta después de cada jugada.
  function handlePlay(nextSquares) {
    // Guarda la nueva jugada en el historial.
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

    setHistory(nextHistory);

    // Avanza a la última jugada.
    setCurrentMove(nextHistory.length - 1);
  }

  // Permite volver a una jugada anterior.
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Crea un botón por cada jugada.
  const moves = history.map((squares, move) => {
    let description;

    if (move > 0) {
      description = "Ir hacia la jugada #" + move;
    } else {
      description = "Ir al inicio del juego";
    }

    return (
      <li key={move}>
        {/* Vuelve a la jugada elegida. */}
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      {/* Tablero */}
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>

      {/* Lista de jugadas */}
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

// Busca si hay un ganador.
function calculateWinner(squares) {
  // Todas las formas posibles de ganar.
  const lines = [
    [0, 1, 2], // Fila 1
    [3, 4, 5], // Fila 2
    [6, 7, 8], // Fila 3
    [0, 3, 6], // Columna 1
    [1, 4, 7], // Columna 2
    [2, 5, 8], // Columna 3
    [0, 4, 8], // Diagonal
    [2, 4, 6], // Diagonal
  ];

  // Recorre todas las combinaciones.
  for (let i = 0; i < lines.length; i++) {
    // Obtiene tres posiciones.
    const [a, b, c] = lines[i];

    // Si las tres tienen la misma letra, hay un ganador.
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  // Si nadie ganó, devuelve null.
  return null;
}
