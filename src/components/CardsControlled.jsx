import { useRef, useState } from 'react';
import initialCards from '../data/cards';
import CardList from './CardList';

function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = initialCards.filter((card) => {
    const searchText = query.toLowerCase();

    return (
      card.title.toLowerCase().includes(searchText) ||
      card.description.toLowerCase().includes(searchText)
    );
  });

  function handleClear() {
    setQuery('');
    inputRef.current.focus();
  }

  return (
    <section className="filter-section">
      <h2>Карточки с контролируемым input</h2>

      <div className="filter-controls">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск карточек..."
        />

        <button onClick={handleClear}>
          Очистить
        </button>
      </div>

      <CardList cards={filteredCards} />
    </section>
  );
}

export default CardsControlled;