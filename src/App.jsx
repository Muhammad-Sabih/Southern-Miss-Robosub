import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Team from './pages/Team'
import Sponsors from './pages/Sponsors'
import Contact from './pages/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Team />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
