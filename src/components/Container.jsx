import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import Card from './Card';
import './components.css';

const names = [
  'Андрей1',
  'Андрей2',
  'Андрей3',
  'Артём',
  'Андрей4',
  'Андрей5',
  'Андрей6',
  'Андрей0',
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

      <section className="cards-section">
        <h2>Информационные карточки</h2>

        <div className="cards-row">
          <Card
            title="React"
            description="Библиотека JavaScript для создания пользовательских интерфейсов."
            color="#dbeafe"
          >
            <span>React</span>
          </Card>

          <Card
            title="JavaScript"
            description="Язык программирования для веб-разработки."
            color="#fef3c7"
          >
            <span>JavaScript</span>
          </Card>

          <Card
            title="HTML"
            description="Язык разметки веб-страниц."
            color="#fee2e2"
          />

          <Card
            title="CSS"
            description="Язык стилей для оформления веб-страниц."
            color="#dcfce7"
          >
            <span>CSS</span>
          </Card>

          <Card
            title="Vite"
            description="Инструмент для разработки современных веб-приложений."
            color="#ede9fe"
          >
            <span>Vite</span>
          </Card>

          <Card
            title="Git"
            description="Система контроля версий."
            color="#fce7f3"
          >
            <span>Git</span>
          </Card>
        </div>
      </section>
    </main>
  );
}

export default Container;