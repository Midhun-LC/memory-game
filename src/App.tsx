import { useState, useEffect } from 'react';
import './App.css';

const Card = (props: {
  value: number;
  onClick: () => void;
  className: string;
}) => {
  const { value, onClick, className } = props;

  if (value === 99) {
    return <div className={`card doneCard`} />;
  }

  return (
    <div className={`card ${className}`} onClick={onClick}>
      {value}
    </div>
  );
};
function App() {
  const [cards, setCards] = useState(() => {
    return new Array(10);
  });

  const [prevIndex, setPreviousIndex] = useState<number>();

  useEffect(() => {
    setCards([1, 3, 2, 4, 5, 5, 3, 2, 4, 1].sort(() => Math.random() - 0.5));
  }, []);

  const onCardClick = (card: number, index: number) => {
    console.log(card, index);

    if (index === prevIndex) {
      return;
    }
    if (prevIndex !== undefined && cards[prevIndex] === card) {
      // mark both entries as done
      const newCards = [...cards];
      newCards[index] = 99;
      newCards[prevIndex] = 99;
      setCards(newCards);
      setPreviousIndex(undefined);
    } else if (prevIndex !== undefined && cards[prevIndex] !== card) {
      setPreviousIndex(undefined);
    } else {
      setPreviousIndex(index);
    }
  };

  return (
    <div className="cardsContainer">
      {cards.map((card, index) => (
        <Card
          className={prevIndex === index ? 'selected' : ''}
          value={card}
          onClick={() => onCardClick(card, index)}
          key={`${card}-${index}`}
        />
      ))}
    </div>
  );
}

export default App;
