// 1. Імпортуємо функцію useState
import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Alert from './components/Alert'
import Button from './components/Button'
import UserMenu from './components/UserMenu'

function App() {
  // 2. Оголошуємо стан clicks
  const [clicks, setClicks] = useState(0);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("I'm a button!", event);
    setClicks(clicks + 1);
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
    </>
  )
}

export default App
