import { useState, useCallback } from "react";
import { Chess, Square } from "chess.js";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Chess piece Unicode symbols
const pieceSymbols: Record<string, string> = {
  'wk': '♔', 'wq': '♕', 'wr': '♖', 'wb': '♗', 'wn': '♘', 'wp': '♙',
  'bk': '♚', 'bq': '♛', 'br': '♜', 'bb': '♝', 'bn': '♞', 'bp': '♟'
};

interface ChessPieceProps {
  piece: string;
  square: Square;
  onMove: (from: Square, to: Square) => void;
}

function ChessPiece({ piece, square, onMove }: ChessPieceProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'piece',
    item: { from: square, piece },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`cursor-pointer text-4xl select-none transition-opacity ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      data-testid={`piece-${square}`}
    >
      {pieceSymbols[piece]}
    </div>
  );
}

interface ChessSquareProps {
  square: Square;
  piece: string | null;
  isLight: boolean;
  onMove: (from: Square, to: Square) => void;
}

function ChessSquare({ square, piece, isLight, onMove }: ChessSquareProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'piece',
    drop: (item: { from: Square; piece: string }) => {
      console.log(`Moving piece from ${item.from} to ${square}`);
      onMove(item.from, square);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`
        w-16 h-16 flex items-center justify-center relative
        ${isLight ? 'bg-amber-100 dark:bg-amber-200' : 'bg-amber-800 dark:bg-amber-900'}
        ${isOver ? 'ring-2 ring-primary' : ''}
        transition-all
      `}
      data-testid={`square-${square}`}
    >
      {piece && (
        <ChessPiece
          piece={piece}
          square={square}
          onMove={onMove}
        />
      )}
    </div>
  );
}

interface ChessBoardProps {
  onMove?: (from: Square, to: Square, moveResult: any) => void;
}

export default function ChessBoard({ onMove }: ChessBoardProps) {
  const [game, setGame] = useState(new Chess());
  const [moveHistory, setMoveHistory] = useState<string[]>([]);

  const handleMove = useCallback((from: Square, to: Square) => {
    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({ from, to, promotion: 'q' });
      
      if (move) {
        setGame(gameCopy);
        const newHistory = [...moveHistory, move.san];
        setMoveHistory(newHistory);
        onMove?.(from, to, move);
        
        console.log(`Move: ${move.san}, FEN: ${gameCopy.fen()}`);
        
        if (gameCopy.isCheckmate()) {
          console.log('Checkmate!');
        } else if (gameCopy.isCheck()) {
          console.log('Check!');
        } else if (gameCopy.isDraw()) {
          console.log('Draw!');
        }
      }
    } catch (error) {
      console.log('Invalid move attempted:', from, 'to', to);
    }
  }, [game, moveHistory, onMove]);

  const resetBoard = () => {
    setGame(new Chess());
    setMoveHistory([]);
    console.log('Board reset');
  };

  const board = game.board();

  return (
    <DndProvider backend={HTML5Backend}>
      <Card className="w-fit">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Chess Board
            <button
              onClick={resetBoard}
              data-testid="button-reset-board"
              className="text-sm bg-secondary text-secondary-foreground px-3 py-1 rounded hover-elevate"
            >
              Reset
            </button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-8 border-2 border-gray-600">
            {board.map((row, rowIndex) =>
              row.map((square, colIndex) => {
                const squareIndex = rowIndex * 8 + colIndex;
                const squareName = String.fromCharCode(97 + colIndex) + (8 - rowIndex) as Square;
                const isLight = (rowIndex + colIndex) % 2 === 1;
                const piece = square ? `${square.color}${square.type}` : null;

                return (
                  <ChessSquare
                    key={squareIndex}
                    square={squareName}
                    piece={piece}
                    isLight={isLight}
                    onMove={handleMove}
                  />
                );
              })
            )}
          </div>
          
          {/* Move history */}
          {moveHistory.length > 0 && (
            <div className="max-h-32 overflow-y-auto">
              <h4 className="text-sm font-medium mb-2">Move History:</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                {moveHistory.map((move, index) => (
                  <span key={index} className="inline-block mr-2">
                    {Math.floor(index / 2) + 1}{index % 2 === 0 ? '.' : '...'} {move}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Game status */}
          <div className="text-sm">
            <span className="font-medium">Turn:</span>{' '}
            <span className={game.turn() === 'w' ? 'text-gray-600' : 'text-gray-900'}>
              {game.turn() === 'w' ? 'White' : 'Black'}
            </span>
            {game.isCheck() && (
              <span className="ml-2 text-destructive font-medium">Check!</span>
            )}
            {game.isCheckmate() && (
              <span className="ml-2 text-destructive font-bold">Checkmate!</span>
            )}
            {game.isDraw() && (
              <span className="ml-2 text-yellow-600 font-medium">Draw!</span>
            )}
          </div>
        </CardContent>
      </Card>
    </DndProvider>
  );
}