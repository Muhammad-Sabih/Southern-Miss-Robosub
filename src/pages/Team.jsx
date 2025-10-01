import React from 'react'
import teamData from '../data/team.json'

export default function Team(){
  return (
    <section id="team" className="section" aria-label="Team">
      <div className="container">
        <h3>Team Members</h3>
        <div className="team-grid" style={{marginTop:12}}>
          {teamData.map((m,idx)=>(
            <div className="member card" key={idx}>
              <img src={m.photo} alt={m.name} />
              <h4>{m.name}</h4>
              <p style={{fontWeight:700}}>{m.role}</p>
              <p style={{color:'var(--muted)'}}>{m.major}</p>
              <p style={{marginTop:8}}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
