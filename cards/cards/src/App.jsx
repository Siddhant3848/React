import { useState,useEffect } from 'react'
import Navbar from './components/navbar'

function App() {
  const [cards, setCards] = useState([])

  const fetchData = async () =>{
  let a = await fetch("https://jsonplaceholder.typicode.com/posts")
 
    let data = await a.json()
    setCards(data)
    console.log(data)
  }

  useEffect(() =>{

    fetchData()
  },[])

  return (
    <>
    <Navbar/>
    <div className="container">
      {cards.map((card) => (
    <div className="card" key={card.id}>
    <h1>{card.title}</h1>
    <p>{card.body}</p>
    </div>
      ))}

    </div>
    </>
  )
}

export default App
