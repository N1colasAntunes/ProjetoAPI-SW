import {Routes, Route, Link} from 'react-router-dom'
import Home from './pages/Home'
import Characters from './pages/Characters'
import Films from './pages/Films'
import Planets from './pages/Planets'
import Starships from './pages/Starships'
import './App.css'

function App(){
  return(
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/characters">Personagens</Link>
        <Link to="/films">Filmes</Link>
        <Link to="/planets">Planetas</Link>
        <Link to="/starships">Naves</Link>
      </nav>

      <hr/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/characters" element={<Characters/>}/>
        <Route path="/films" element={<Films/>}/>
        <Route path="/planets" element={<Planets/>}/>
        <Route path="/starships" element={<Starships/>}/>
      </Routes>
    </div>
  )
}

export default App