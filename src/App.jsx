import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <style>{`
        body {
          background-color: white;
          
        }
        h1, h2 {
          color: black;
        }
        a {
          color: black;
        }
      `}</style>
      <h1>HI i am KAVINPRASANTH KM </h1>
       <br></br>
       <h1>see my portfolio site </h1>
       <a href="https://kavinprasanth.in">click this link</a>
       <h2>the link does not workin KU-WL</h2>
       <h2>use mobile network to see my portfolio site</h2>
    </>
  )
}

export default App
