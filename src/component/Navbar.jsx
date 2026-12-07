import React, { useState } from 'react';
import './Navbar.css';

const links = [ ['Home','home'], ['Skills','skills'], ['Education','education'], ['Projects','projects'], ['Contact','contact'] ];
export function Navbar(){
  const [isOpen,setIsOpen] = useState(false);
  return <header className="site-header">
    <nav className="nav-inner section-shell" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={()=>setIsOpen(false)} aria-label="Amit Kumar home">AMIT<span>.</span></a>
      <button className="nav-toggle" type="button" aria-label={isOpen?'Close menu':'Open menu'} aria-expanded={isOpen} aria-controls="primary-navigation" onClick={()=>setIsOpen(v=>!v)}>{isOpen?'×':'☰'}</button>
      <div id="primary-navigation" className={`nav-links ${isOpen?'is-open':''}`}>
        {links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setIsOpen(false)}>{label}</a>)}
      </div>
    </nav>
  </header>;
}
