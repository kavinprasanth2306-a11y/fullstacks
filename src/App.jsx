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
          background-color: #f8fafc;
          color: #111827;
          font-family: system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 32px 20px;
        }
        #root {
          width: 100%;
          border-inline: none;
          text-align: left;
        }
        .page {
          max-width: 720px;
          margin: 0 auto;
          text-align: left;
        }
        .card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 20px 24px;
          margin-bottom: 16px;
        }
        h1 {
          color: #111827;
          font-size: clamp(26px, 4vw, 36px);
          line-height: 1.25;
          margin: 0 0 10px;
        }
        h2, h3 {
          color: #111827;
          line-height: 1.3;
          margin: 0 0 8px;
        }
        p {
          margin: 0 0 8px;
          line-height: 1.5;
        }
        a {
          color: #2563eb;
          font-weight: 600;
        }
        ul {
          padding-left: 20px;
          margin: 8px 0 0;
          text-align: left;
          line-height: 1.7;
        }
        .btn {
          background: #111827;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          padding: 8px 14px;
          cursor: pointer;
          font-size: 14px;
          margin-top: 6px;
        }
        .note {
          color: #4b5563;
          font-size: 15px;
        }
      `}</style>

      <div className="page">
        <header className="card">
          <h1>HI i am KAVINPRASANTH KM</h1>
          <p>Aspiring Full-Stack Developer &amp; Tech Enthusiast</p>
          <p>
            See my portfolio site:{' '}
            <a href="https://kavinprasanth.in" target="_blank" rel="noreferrer">
              click this link (kavinprasanth.in)
            </a>
          </p>
          <p className="note">
            Note: The link does not work in KU-WL — use mobile network to see my portfolio site.
          </p>
        </header>

        <section className="card">
          <h2>About Me</h2>
          <p>
            I build web applications using React, JavaScript, HTML, and CSS, and I enjoy learning
            new full-stack tools and solving real-world problems.
          </p>
        </section>

        <section className="card">
          <h2>Skills</h2>
          <ul>
            <li>HTML5 &amp; CSS3</li>
            <li>JavaScript (ES6+)</li>
            <li>React &amp; Vite</li>
            <li>Git &amp; GitHub</li>
          </ul>
        </section>

        <section className="card">
          <h2>Projects</h2>
          <ul>
            <li>
              <strong>Personal Portfolio</strong> —{' '}
              <a href="https://kavinprasanth.in" target="_blank" rel="noreferrer">
                kavinprasanth.in
              </a>
            </li>
            <li>
              <strong>React Fullstack App</strong> — Built with Vite and React
            </li>
          </ul>
        </section>

        <section className="card">
          <h2>Quick Interaction</h2>
          <p>Say hi by clicking the button:</p>
          <button type="button" className="btn" onClick={() => setCount((c) => c + 1)}>
            Likes: {count}
          </button>
        </section>

        <footer className="note" style={{ textAlign: 'center', marginTop: 12 }}>
          © {new Date().getFullYear()} Kavinprasanth KM
        </footer>
      </div>
    </>
  )
}

export default App
