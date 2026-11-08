
import './App.css'
import Layout from './pages/Layout'
import Home from './pages/Home'
import DeckBuilder from './pages/DeckBuilder'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


function App() {
  return <BrowserRouter>
    <Routes>
        <Route path='/' element = {<Layout />} >
          <Route index element = {<Home />} />
        </Route>

        <Route path='/buildDeck' element = {<Layout />} >
          <Route index element = {<DeckBuilder />} />
        </Route> 
    </Routes>
  </BrowserRouter>
}

export default App
