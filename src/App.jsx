import React from 'react'
import Home from './components/Home/Home'
import Main from './components/Main/Main'
import { BrowserRouter, Routes, Route } from "react-router-dom";


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element = {<Home/>} />
      <Route path='/main' element = {<Main/>} />
      
    </Routes>
    </BrowserRouter>
  )
}

export default App
