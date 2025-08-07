import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Page1 from './pages/page1'
import Header from './components/Header'
import Page2 from './pages/page2'
import Page3 from './pages/page3'
import gsap from 'gsap'
function App() {
  
 

  return (
  
    <div className='overflow-x-hidden'>
      <Header  />
      <Page1 />
      <Page2 />
      <Page3/>
  </div>
  )
}

export default App
