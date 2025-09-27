import ChessBoard from '../ChessBoard';

export default function ChessBoardExample() {
  return (
    <div className="p-6">
      <ChessBoard onMove={(from, to, move) => console.log('Move made:', from, 'to', to, move)} />
    </div>
  );
}