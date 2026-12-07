import React from 'react';
import { Navbar } from './component/Navbar';
import { Home } from './component/Home';
import { Skills } from './component/Skills';
import { Education } from './component/Education';
import { Projects } from './component/Projects';
import { Contact } from './component/Contact';
import './index.css';

export default function App() {
  return <div className="app-wrapper">
    <Navbar />
    <main>
      <Home />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </main>
    <footer className="app-footer">Designed & built by <span>Amit Kumar</span> · © {new Date().getFullYear()}</footer>
  </div>;
}
