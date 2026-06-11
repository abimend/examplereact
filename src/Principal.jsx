import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import './estilo.css'
function Pag0(props) {
  return (
    <div className='uno'>
      <h1>Bienvenidos a la Pag0</h1>
    </div>
    
  );
}

function Pag1(props) {
  return (
    <div className='dos'>
      <h1>Bienvenidos a la Pag1</h1>
    </div>
  );
}

function Pag2(props) {
  return (
    <div className='tres'>
        <h2>Pagina 2 Activa</h2>
    </div>
  );
}

function Principal(props) {
  return (
    <div>
      <h3>MENU</h3>
      <ul>
       <li><Link to="/">Pag0</Link></li>
       <li><Link to="/Pag1">Pag1</Link></li>
       <li><Link to="/Pag2">Pag2</Link></li>
      </ul>
      <Routes>
        <Route path='/' element={<Pag0 />}></Route>
        <Route path='/Pag1' element={<Pag1 />}></Route>
        <Route path='/Pag2' element={<Pag2 />}></Route>
      </Routes>
    </div>
  );
}
export default Principal;