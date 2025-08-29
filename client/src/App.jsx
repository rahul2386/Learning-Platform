import { Route, Routes } from 'react-router-dom'
import './App.css'
// import Login from './pages/Login'
import Home from './pages/student/Home'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />}/>
        <h1>hii</h1>
      </Routes>
    </>
  )
}

export default App
