// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Alert from './components/Alert'
import Button from './components/Button'
import UserMenu from './components/UserMenu'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
    <Alert type="success" />
    <Alert type="error" />
    <Button variant="primary" text="Login" />
    <Button variant="secondary" text="Follow" />
    <UserMenu name="John Doe" />
    <UserMenu name="Jane Smith" />
    </>
  )
}

export default App
