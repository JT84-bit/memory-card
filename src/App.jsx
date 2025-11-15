import { useState, useEffect } from 'react';
import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import Endscreen from './components/Endscreen';
import Header from './components/Header';
import { initializeCards } from './utils/initializeCards';
import './App.css';

function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameState, setGameState] = useState('play');
  const [images, setImages] = useState([]);

  // Lista 12 klassikkopeliä
  const gameNames = [
    'metroid',
    'duck hunt',
    'mario bros.',
    'mega man',
    'the legend of zelda',
    'ducktales',
    'castlevania',
    'teenage mutant ninja turtles',
    'tetris',
    'battletoads',
    'ninja gaiden',
    'ice hockey'
  ];

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/games');
        const imagesFromApi = await res.json();
        setCards(initializeCards(imagesFromApi));
      } catch (err) {
        console.error(err);
      }
    };
  
    fetchImages();
  }, []);

  const onCardClick = (id) => {
    if (clickedCards.includes(id)) {
      setGameState('gameover');
      if (currentScore > bestScore) setBestScore(currentScore);
    } else {
      setClickedCards([...clickedCards, id]);
      setCurrentScore(prev => prev + 1);
      shuffleCards();
    }
  };

  const shuffleCards = () => {
    setCards(prev => [...prev].sort(() => Math.random() - 0.5));
  };

  const restartGame = () => {
    setClickedCards([]);
    setCurrentScore(0);
    setGameState('play');
  };

  return (
    <div className="screen">
      <Header />
      {gameState === 'play' ? (
        <>
          <Board cards={cards} onCardClick={onCardClick} />
          <Scoreboard correct={currentScore} record={bestScore} />
        </>
      ) : (
        <Endscreen onRestart={restartGame} score={currentScore} />
      )}
    </div>
  );
}

export default App;
