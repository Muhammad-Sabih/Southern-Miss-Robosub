import React from 'react'

export default function Home(){
  return (
    <section id="home" className="hero" role="region" aria-label="Home">
      <div className="overlay">
        <div className="container">
          <h2></h2>
          <p></p>
          <div className="metrics" aria-hidden>
            <div className="metric"><strong>6+</strong><span>Years</span></div>
            <div className="metric"><strong>4</strong><span>Vehicles</span></div>
            <div className="metric"><strong>50k+</strong><span>Lines of Code</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
