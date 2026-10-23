import React from 'react';
import content from '../data/content.json';

export default function Projects() {
  const { projectsSection } = content;

  return (
    <section id="projects" className="section projects">
      <div className="heading">
        <p className="eyebrow">{projectsSection.eyebrow}</p>
        <h2>{projectsSection.title}</h2>
      </div>
      <div className="project-grid">
        {projectsSection.projects.map((proj, idx) =>
          proj.featured ? (
            <div className="bigproj" key={idx}>
              <img src={proj.image} alt={proj.title} />
              <div>
                <b>{proj.title}</b>
                <span>{proj.location}</span>
              </div>
            </div>
          ) : (
            <div className="proj" key={idx}>
              <img src={proj.image} alt={proj.title} />
              <b>{proj.title}</b>
              <span>{proj.location}</span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
