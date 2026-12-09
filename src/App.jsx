import { useState } from 'react'
import './App.css'

function App() {
  const [likes, setLikes] = useState(0)

  return (
    <div>
      <style>{`
        body {
          background-color: #f4f4f4;
          color: #222222;
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
        }
        #root {
          width: 100%;
          border: none;
          text-align: left;
        }
        .box {
          background-color: white;
          border: 1px solid #dddddd;
          padding: 16px;
          margin-bottom: 16px;
          max-width: 650px;
        }
        h1 {
          font-size: 28px;
          line-height: 1.3;
          color: black;
        }
        h2 {
          font-size: 20px;
          color: black;
        }
        a {
          color: blue;
        }
        button {
          background-color: black;
          color: white;
          padding: 8px 14px;
          border: none;
          cursor: pointer;
        }
      `}</style>

      <div className="box">
        <h1>HI i am KAVINPRASANTH KM</h1>
        <p>I am learning Web Development.</p>
        <p>
          See my portfolio site:{' '}
          <a href="https://kavinprasanth.in">click this link</a>
        </p>
        <p>The link does not work in KU-WL.</p>
        <p>Use mobile network to see my portfolio site.</p>
      </div>

      <div className="box">
        <h2>About Me</h2>
        <p>
          Hi! I am Kavinprasanth. I am building websites using HTML, CSS,
          JavaScript, and React.
        </p>
      </div>

      <div className="box">
        <h2>My Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Git &amp; GitHub</li>
        </ul>
      </div>

      <div className="box">
        <h2>My Projects</h2>
        <ul>
          <li>
            Portfolio Website -{' '}
            <a href="https://kavinprasanth.in">kavinprasanth.in</a>
          </li>
          <li>My First React App</li>
        </ul>
      </div>

      <div className="box">
        <h2>Say Hi</h2>
        <p>Click the button below:</p>
        <button type="button" onClick={() => setLikes(likes + 1)}>
          Likes: {likes}
        </button>
      </div>

      <p>Made by Kavinprasanth KM</p>
    </div>
  )
}

export default App
