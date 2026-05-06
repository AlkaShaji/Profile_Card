import React from 'react'
import Intro from "../components/Intro"
import Intro2 from '../components/Intro2'
import Buttonintro from '../components/Buttonintro'

function Intropage() {
  return (
    <div>
      <Intro/>
      <Intro2 name="Alka"/> 
      <Buttonintro/>
    </div>
  )
}

export default Intropage
