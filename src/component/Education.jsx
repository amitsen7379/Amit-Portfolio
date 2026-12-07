import React from 'react';
import './Education.css';
const education=[
 {id:1,degree:'B.A. — Bachelor of Arts (Appearing)',school:'Shree Bajrang Singh Mahavidyalaya',period:'2025 – 2027',description:'Focused on humanities, social sciences and liberal arts.'},
 {id:2,degree:'Full Stack Software Developer Certificate',school:'Hanumant Technology Pvt. Ltd.',period:'2026',description:'Training in full-stack web development, JavaScript, React and modern web technologies.'},
 {id:3,degree:'Diploma in Financial Accounting',school:'IITE Computer Institute',period:'2025',description:'Coursework covering computer fundamentals and Tally.'}
];
export function Education(){return <section id="education" className="education-section section-padding"><div className="section-shell"><div className="section-heading"><span className="eyebrow">MY BACKGROUND</span><h2 className="section-title">Education journey</h2><p className="section-subtitle">The learning experiences that continue to shape my work.</p></div><div className="education-list">{education.map((item,index)=><article className="education-card glass-card" key={item.id}><div className="education-index">0{index+1}</div><div className="education-content"><span className="education-period">{item.period}</span><h3>{item.degree}</h3><h4>{item.school}</h4><p>{item.description}</p></div></article>)}</div></div></section>}
