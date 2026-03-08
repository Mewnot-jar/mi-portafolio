import React from 'react';

const ProjectList = ({ projects, activeProjectId, onSelectProject }) => {
    return (
        <div className="box right-panel">
            <h2>Mis Proyectos</h2>
            <div className="project-list">
                {Object.entries(projects).map(([id, project]) => (
                    <div 
                        key={id} 
                        className={`project-item ${activeProjectId === id ? 'active' : ''}`}
                        onClick={() => onSelectProject(id)}
                    >
                        <h3>{project.title}</h3>
                        <p>{project.description.slice(0, 60)}...</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectList;
