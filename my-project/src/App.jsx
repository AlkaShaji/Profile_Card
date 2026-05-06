import React from 'react'
import './App.css'
import Profilecard from './components/profilecard/Profilecard'
import ProfilePage from './pages/Profilepg'


function App(){

  return (
     <div className="h-screen flex items-center justify-center 
    bg-gradient-to-br from-whit via-red-200 to-red-300">
      
      <ProfilePage />
    </div>
  )
}

export default App