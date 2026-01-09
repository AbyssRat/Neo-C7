import { Nav } from 'react-bootstrap'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Header from './Layout/Header.jsx'
import Footer from './Layout/Footer.jsx'
import Main from './Layout/Main.jsx'
import NavBar from './Layout/NavBar.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <NavBar />
        <Main />
        <Footer />
      </BrowserRouter>


    </>
  )
}

export default App
