import React from 'react'
import sponsors from '../data/sponsors.json'

export default function Sponsors(){
  return (
    <section id="sponsors" className="section" aria-label="Sponsors">
      <div className="container">
        <h3>Our Sponsors</h3>
        <div className="sponsors" style={{marginTop:12}}>
          {sponsors.map((s,idx)=>(
            <div className="sponsor card" key={idx}>
              <img src={s.logo} alt={s.name} style={{maxHeight:44}} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
