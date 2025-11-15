import Card from './Card';
import '../styles/Board.css';

function Board({ cards, onCardClick }) {
  return (
    <div className="board">
      {cards.map((card) => (
        <Card
          key={card.id}
          id={card.id}
          image={card.image}
          onClick={() => onCardClick(card.id)}
        />
      ))}
    </div>
  );
}

export default Board;
