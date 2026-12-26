function Greeting({ name, hasChanged }) {
  return (
    <div>
      {hasChanged
        ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
        : `Привет, ${name}!`}
    </div>
  );
}

export default Greeting;