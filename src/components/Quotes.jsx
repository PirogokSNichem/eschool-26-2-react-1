import { useEffect, useRef, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [requestId, setRequestId] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const isInitialRequest = useRef(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchQuote = async () => {
      setStatus('loading');
      setErrorMessage('');

      let url;

      if (isInitialRequest.current) {
        url = '/api/quoteoftheday';
      } else {
        const categoryParam = category
          ? `?categories=${encodeURIComponent(category)}`
          : '';

        url = `/api/randomquotes${categoryParam}`;
      }

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error('Цитата не найдена.');
        }

        isInitialRequest.current = false;

        setQuote(data[0]);
        setStatus('ready');
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        isInitialRequest.current = false;

        setErrorMessage(error.message || 'Не удалось загрузить цитату.');
        setStatus('error');
      }
    };

    fetchQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  const handleCategoryChange = (newCategory) => {
    isInitialRequest.current = false;
    setCategory(newCategory);
  };

  const handleRandomQuote = () => {
    isInitialRequest.current = false;
    setCategory('');
    setRequestId((prevId) => prevId + 1);
  };

  return (
    <section className="quotes">
      <h2 className="quotes__title">Цитаты</h2>

      <div className="quotes__controls">
        <CategorySelect
          value={category}
          onChange={handleCategoryChange}
        />

        <button
          type="button"
          className="quotes__button"
          onClick={handleRandomQuote}
        >
          Получить случайную цитату
        </button>
      </div>

      {status === 'loading' && (
        <p>Загрузка...</p>
      )}

      {status === 'error' && (
        <p role="alert">{errorMessage}</p>
      )}

      {status === 'ready' && quote && (
        <QuoteCard quote={quote} />
      )}
    </section>
  );
}

export default Quotes;