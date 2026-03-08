import React, { useState, useEffect } from 'react';
import ProfileHeader from './components/ProfileHeader';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import { projectsData } from './data/projects';
import './index.css';

function App() {
  const [activeProjectId, setActiveProjectId] = useState(null);
  
  // Initialize theme from localStorage or default to dark
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  const activeProject = activeProjectId ? projectsData[activeProjectId] : null;

  return (
    <>
      <ProfileHeader theme={theme} toggleTheme={toggleTheme} />
      <div className="container">
        <ProjectDetails project={activeProject} />
        <ProjectList
          projects={projectsData}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />
      </div>
    </>
  );
}

export default App;
