import TournamentForm from '../TournamentForm';

export default function TournamentFormExample() {
  return (
    <div className="p-6">
      <TournamentForm onSubmit={(data) => console.log('Form submitted:', data)} />
    </div>
  );
}