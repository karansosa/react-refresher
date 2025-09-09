import { useState } from 'react'
import './App.css'
import Home from './Screens/Home' 
import { Routes, Route } from 'react-router-dom'
import CounterApp from './Screens/CounterApp'
import MessageCounterApp from './Screens/MessageCounterApp'
import AllUsers from './Screens/AllUsers'




function App() {

  return (
    <> 
     <div className="flex flex-col min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<CounterApp />} />
        <Route path="/message" element={<MessageCounterApp />} />
        <Route path="/users" element={<AllUsers />} />
      </Routes>
     </div>

    </>
  )
}

export default App
