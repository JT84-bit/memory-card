import '../styles/Scoreboard.css';
import { v4 as uuidv4 } from 'uuid';

function countDucks(hit) {
  const duckResult = [];

  for (let i = 0; i < hit; i++) {
    duckResult.push(<div className="duck correct" key={uuidv4()}></div>);
  }

  for (let i = 0; i < 12 - hit; i++) {
    duckResult.push(<div className="duck" key={uuidv4()}></div>);
  }

  return duckResult;
}

function Scoreboard({ correct, record }) {
  return (
    <div className="scoreBoard">
      <div className="hits">
        <div className="hitsText">HIT</div>
        <div className="hitsContainer">{countDucks(correct)}</div>
      </div>
      <div className="record">
        <div className="recordText">RECORD</div>
        <div className="recordContainer">{countDucks(record)}</div>
      </div>
    </div>
  );
}

export default Scoreboard;
