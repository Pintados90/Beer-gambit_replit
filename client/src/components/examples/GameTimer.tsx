import GameTimer from '../GameTimer';

export default function GameTimerExample() {
  return (
    <div className="p-6">
      <GameTimer onTimeUp={(player) => console.log(`${player} ran out of time!`)} />
    </div>
  );
}