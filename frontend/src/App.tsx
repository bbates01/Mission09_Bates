import './App.css'
import teamData from './CollegeBasketballTeams.json';

function TeamCard({ team }: { team: typeof teamData.teams[0] }) {
  return (
    <div className="team-card">
      <h2>{team.school}</h2>
      <p>Mascot: {team.name}</p>
      <p>Location: {team.city}, {team.state}</p>
    </div>
  );
}

function TeamCards({ teams }: { teams: typeof teamData.teams }) {
  return (
    <div className="team-grid">
      {teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </div>
  );
}

function Welcome() {
  return (
    <>
      <h1>Welcome to the only* site for comprehensive NCAA Basketball information!</h1>
      <h3>* hosted on localhost</h3>
    </>
  )
}

function App() {
  return (
    <>
      <Welcome />
      <TeamCards teams={teamData.teams}/>
    </>
  )
}

export default App
