import '../styles/Endscreen.css';

export default function Endscreen({ onRestart, score }) {
  return (
    <div className="endGame">
      <div className="dog"></div>
      <div className="gzBox">
        <div>GAME OVER!</div>
        <div>SCORE: {score}</div>
        <button className="restartButton" onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  );
}
