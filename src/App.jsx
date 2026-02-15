import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './components/Greeting'
import Message from './components/Message'
import Button from './components/Button'

function App() {
  const onButtonClick = () => {
    console.log("Clicked!");
  }
  return (
    <>
      <Greeting name={"Привіт, Іван!"}/>
      <Message text={"Hello"}/>
      <Button onClick={onButtonClick}/>
    </>
  )
}

export default App
