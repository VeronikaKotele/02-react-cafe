import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Alert from './components/Alert'
import Button from './components/Button'
import UserMenu from './components/UserMenu'

interface Values {
  x: number;
  y: number;
}

function App() {
  const [clicks, setClicks] = useState<number>(0);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("I'm a button!", event);
    setClicks(clicks + 1);
  };

  const [values, setValues] = useState<Values>({ x: 0, y: 0 });
  const updateX = () => {
    // ✅ Оновлюємо лише x, зберігаючи y
    setValues({
      ...values,
      x: values.x + 1,
    });

    // ❌ Стан у React — тільки для читання. 
    // Якщо змінити його напряму, React не 
    // помітить змін та не оновить інтерфейс. 
    // Не можна змінювати об'єкт напряму!
    // Це мутація, так не можна
    // values.x += 1; 
  };
  const updateY = () => {
    setValues({
      ...values,
      y: values.y + 1,
    });
  };

  return (
    <>
    <Alert type="success" />
    <Alert type="error" />
    <Button variant="primary" text="Login" />
    <Button variant="secondary" text="Follow" />
    <UserMenu name="John Doe" />
    <UserMenu name="Jane Smith" />
    <button onClick={handleClick}>Current: {clicks}</button>
    <p>x: {values.x}, y: {values.y}</p>
    <button onClick={updateX}>Update x</button>
    <button onClick={updateY}>Update y</button>
    </>
  )
}

export default App
