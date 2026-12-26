import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import './components.css';

const names = [
  'Александр',
  'Михаил',
  'Дмитрий',
  'Артём',
  'Максим',
  'Иван',
  'Егор',
  'Даниил',
];

function Container() {
  const [name, setName] = useState(() => {
    const randomIndex = Math.floor(Math.random() * names.length);
    return names[randomIndex];
  });

  const [hasChanged, setHasChanged] = useState(false);

  function handleNameChange() {
    const availableNames = names.filter(
      (item) => item !== name
    );

    const randomIndex = Math.floor(
      Math.random() * availableNames.length
    );

    setName(availableNames[randomIndex]);
    setHasChanged(true);
  }

  return (
    <main className="container">
      <section className="greeting-section">
        <h2>Приветствие</h2>

        <Greeting
          name={name}
          hasChanged={hasChanged}
        />

        <NameChangeButton
          onNameChange={handleNameChange}
        />
      </section>
    </main>
  );
}

export default Container;