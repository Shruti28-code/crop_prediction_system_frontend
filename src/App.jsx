import React from 'react'
import LandingPage from './pages/LandingPage'
import Predict from './pages/Predict'
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/predict" element={<Predict />} />
      </Routes>
    </>
  )
}

export default App