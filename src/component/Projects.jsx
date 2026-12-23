import React from 'react';
import Project1Img from '../assets/Project1.png';
import Project2Img from '../assets/Project2.png';
import Project3Img from '../assets/Project3.png';
import Project4Img from '../assets/Project4.png';
import './Projects.css';

const projects = [
    { id: 1, title: 'Expense Tracker', description: 'A smart expense tracking application to manage daily income and expenses, monitor transactions and review financial activity.', tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas'], image: Project1Img, github: 'https://github.com/amitsen7379/Expense-Tracker-Frontend' },
    { id: 2, title: 'Job Portal', description: 'A full-stack job portal concept where job seekers can explore opportunities and recruiters can post jobs and manage applications.', tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas'], image: Project2Img, github: 'https://github.com/amitsen7379/Job-Portal-Frontend.git' },
    { id: 3, title: 'E-Commerce Website', description: 'A full-stack commerce platform for browsing products, managing carts, placing orders and seller-side product management.', tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas'], image: Project4Img, github: 'https://github.com/amitsen7379/E-Commerce-Frontend.git' },
    { id: 4, title: 'Chat Room App', description: 'A full-stack Real-Time Chat Room Application built with the MERN stack and Socket.IO that supports instant one-on-one messaging and dynamic group chat rooms.', tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO'], image: Project3Img, github: 'https://github.com/amitsen7379/Chat-Room-Frontend.git' }
];
export function Projects() {
    return <section id="projects" className="projects-section section-padding">
        <div className="section-shell">
            <div className="section-heading">
                <span className="eyebrow">SELECTED WORK</span>
                <h2 className="section-title">Featured projects</h2>
                <p className="section-subtitle">A few applications that reflect my interest in solving real-world problems with code.</p>
            </div>
            <div className="projects-grid">{projects.map(project =>
                <article className="project-card glass-card" key={project.id}>
                    <div className="project-image-wrap">
                        <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
                        <span className="project-number">0{project.id}</span>
                    </div>
                    <div className="project-body">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div className="project-tags">{project.tech.map(tag =>
                            <span key={tag}>{tag}</span>)}
                        </div>
                        <div className="project-actions">{project.github ?
                            <a href={project.github} target="_blank" rel="noreferrer">View source code
                                <span>↗</span>
                            </a> : <span className="project-pending">Repository link to be added</span>}
                        </div>
                    </div>
                </article>)}
            </div>
        </div>
    </section>
}
