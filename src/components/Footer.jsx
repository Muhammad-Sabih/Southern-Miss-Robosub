import React from 'react'

export default function Footer(){
  return (
    <footer id="contact" aria-label="Contact">
      <div className="container">
        <div>
          <h3 style={{color:'#fff'}}>USM RoboSub</h3>
          <p style={{color:'#ddd'}}>University of Southern Mississippi</p>
          <p style={{color:'#ddd'}}>Email: <a href="mailto:usmrobosub@usm.edu">usmrobosub@usm.edu</a></p>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{marginBottom:8}}>
            <strong style={{color:'#fff'}}>Follow</strong>
            <div style={{marginTop:6}}>
              <a href="#" style={{color:'#fff', marginRight:8}}>GitHub</a>
              <a href="#" style={{color:'#fff', marginRight:8}}>Instagram</a>
              <a href="#" style={{color:'#fff'}}>YouTube</a>
            </div>
          </div>
          <small style={{color:'#999'}}>© 2025 USM RoboSub</small>
        </div>
      </div>
    </footer>
  )
}
