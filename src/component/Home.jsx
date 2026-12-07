import React from 'react';
import heroImage from '../assets/hero.jpeg';
import './Home.css';

export function Home() {
  return <section id="home" className="hero-section">
    <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
    <div className="hero-inner section-shell">
      <div className="hero-copy">
        <div className="availability"><span /> OPEN TO OPPORTUNITIES</div>
        <p className="hero-kicker">HELLO, I'M</p>
        <h1 className="hero-title">Amit <span className="gradient-text">Kumar.</span></h1>
        <h2 className="hero-role">Full Stack <span>Developer</span></h2>
        <p className="hero-description">I build responsive, user-focused web applications with React, Node.js, Express and MongoDB. I enjoy turning ideas into clean, practical digital experiences.</p>
        <div className="hero-actions"><a className="button-primary" href="#projects">Explore projects <span>↗</span></a>
          <a className="button-secondary" href="/Amit_Kumar_Resume.pdf" download>Download resume <span>↓</span></a></div>
        <div className="hero-socials"><a href="https://github.com/amitsen7379" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.instagram.com/amit.x3043" target="_blank" rel="noreferrer">Instagram ↗</a>
        <a href="https://www.facebook.com/share/1VkLeJm8kL/" target="_blank" rel="noreferrer">Facebook ↗</a>
        </div>
      </div>
      <div className="hero-visual"><div className="visual-ring ring-a" />
      <div className="visual-ring ring-b" /><div className="hero-image-frame">
        <img src={heroImage} alt="Abstract developer portfolio artwork" /></div>
        <div className="floating-chip chip-top">&lt; clean code /&gt;</div>
        <div className="floating-chip chip-bottom"><span>✦</span> Building for the web</div></div>
    </div>
    <a className="scroll-cue" href="#skills">SCROLL TO EXPLORE <span>↓</span></a>
  </section>
}
