import React from 'react';

const ProjectDetails = ({ project }) => {
    return (
        <div className="box left-panel" id="project-details">
            {!project ? (
                <div className="placeholder-text">
                    <h2>Explora mis proyectos</h2>
                    <p>Haz clic en un proyecto de la lista de la derecha para ver sus detalles aquí.</p>
                </div>
            ) : (
                <div className="details-content">
                    <h1>{project.title}</h1>
                    <div className="tags">
                        {project.tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>
                    <p className="description">{project.description}</p>
                    <a href={project.link} className="btn-link" target="_blank" rel="noopener noreferrer">
                        Ver Proyecto
                    </a>
                </div>
            )}
        </div>
    );
};

export default ProjectDetails;
