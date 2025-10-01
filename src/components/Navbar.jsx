import React from 'react'

export default function Navbar(){
  const scroll = (id,e) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'})
  }

  return (
    <header className="nav" role="banner">
      <div className="container">
        <div className="brand">
          <img src="/public/logo.svg" alt="USM RoboSub logo" />
          <h1>USM RoboSub</h1>
        </div>
        <nav className="links" aria-label="Main navigation">
          <a href="#home" onClick={(e)=>scroll('home',e)}>Home</a>
          <a href="#about" onClick={(e)=>scroll('about',e)}>About</a>
          <a href="#team" onClick={(e)=>scroll('team',e)}>Team</a>
          <a href="#sponsors" onClick={(e)=>scroll('sponsors',e)}>Sponsors</a>
          <a href="#contact" onClick={(e)=>scroll('contact',e)}>Contact</a>
        </nav>
      </div>
    </header>
)
}
