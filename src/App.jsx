import React from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import './index.css'
import Home from './pages/Home'
import ClaassPage from './pages/ClaassPage'
import Header from './components/Header'

const App = () => {
  return (
    <div className='wrap'>
      <Header />  
      <main className='main'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/class' element={<ClaassPage />}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
