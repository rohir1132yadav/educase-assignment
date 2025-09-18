import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Landing from './components/landing'
import LoginPage from './components/loginPage'
import Signup from './components/signup'
import Profile from './components/profile'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="flex gap-6 p-4 text-sm bg-gray-100 shadow-md rounded-lg">
  <Link 
    to="/" 
    className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
  >
    Landing
  </Link>
  <Link 
    to="/login" 
    className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
  >
    Login
  </Link>
  <Link 
    to="/signup" 
    className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
  >
    Signup
  </Link>
  <Link 
    to="/profile" 
    className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
  >
    Profile
  </Link>
</nav>


      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App
