import { Home, Video } from './Pages'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './Components/Nav/Nav'

function App() {
  return (
    <>
      <Nav />
      <Router>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/:id' element={<Video />}/>
        </Routes>
      </Router>
      <footer><p className="footerText">All Rights Reserved {new Date().getFullYear().toString()} &copy;</p></footer>
    </>
  )
}

export default App
