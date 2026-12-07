import React from 'react';
import './Skills.css';
const groups=[
 {title:'Frontend',items:[['HTML5','Markup'],['CSS3','Styling'],['JavaScript','Programming'],['React.js','UI library'],['Tailwind CSS','Utility CSS']]},
 {title:'Backend & Database',items:[['Node.js','Runtime'],['Express.js','Backend framework'],['MongoDB','NoSQL database'],['REST APIs','API development']]},
 {title:'Tools & Workflow',items:[['Git','Version control'],['GitHub','Code hosting'],['Postman','API testing']]}
];
export function Skills(){return <section id="skills" className="skills-section section-padding"><div className="section-shell"><div className="section-heading"><span className="eyebrow">WHAT I WORK WITH</span><h2 className="section-title">Skills & technology</h2><p className="section-subtitle">A practical toolkit for building and shipping full-stack web applications.</p></div><div className="skill-groups">{groups.map(group=><article className="skill-group glass-card" key={group.title}><h3>{group.title}</h3><div className="skill-list">{group.items.map(([name,detail])=><div className="skill-item" key={name}><span className="skill-mark">✦</span><div><strong>{name}</strong><small>{detail}</small></div></div>)}</div></article>)}</div></div></section>}
