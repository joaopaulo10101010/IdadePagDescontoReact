import './App.css'
import { Routes, Route} from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import Ex1Desconto from './pages/Ex1Desconto.jsx'
import Ex2FormaPagamento from './pages/Ex2FormaPagamento.jsx'
import Ex3IdadeClassificacao from './pages/Ex3IdadeClassificacao.jsx'


function App() {

  return (
    <>
      <Nav/>
        <div className='container'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/ex1' element={<Ex1Desconto/>}/>
            <Route path='/ex2' element={<Ex2FormaPagamento/>}/>
            <Route path='/ex3' element={<Ex3IdadeClassificacao/>}/>
          </Routes>
          <div className='footer'>React + Vite * Pagamentos e Idade</div>
        </div>
      
    </>
  )
}

export default App
