import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [matches, setMatches] = useState([])

  useEffect(() => {
    axios.get('/api/match')
      .then((res) => {
        setMatches(res.data)
      })
      .catch((err) => {
        console.error(err)
      })
  }, [])

  return (
    <div>
      <h1>Welcome to First Full Stack App</h1>

      <p>Total Matches: {matches.length}</p>

      {
        matches.map((item, index) => (
          <div key={index} style={{border:'1px solid white', margin:'10px', padding:'10px'}}>
            <p><b>Team:</b> {item.team}</p>
            <p><b>Opponent:</b> {item.opponent}</p>
            <p><b>Date:</b> {item.date}</p>
            <p><b>Time:</b> {item.time}</p>
          </div>
        ))
      }
    </div>
  )
}

export default App