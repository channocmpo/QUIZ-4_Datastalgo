import React, { useState, useEffect } from 'react';
import ProjectTable from '../components/ProjectTable';
import '../styles/HomeScreen.css';

const HomeScreen = ({ onSelectProject = () => { }, onCreateProject = () => { }, userRole = 'admin', onUserRoleChange = () => { }, onViewUsers = () => { } }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching projects from API
    const mockProjects = [
      {
        id: 1,
        name: 'E-Commerce Platform',
        description: 'Build a complete e-commerce platform with payment integration',
        status: 'In Progress',
        startDate: '2025-01-15',
        endDate: '2025-06-30',
        assignedTo: ['John Doe', 'Jane Smith'],
        manager: 'Alice Johnson',
        budget: '$50,000',
        progress: 65,
        details: 'This project involves building a full-stack e-commerce solution with React frontend and Node.js backend.'
      },
      {
        id: 2,
        name: 'Mobile App Redesign',
        description: 'Redesign the existing mobile app UI/UX',
        status: 'Planning',
        startDate: '2025-02-01',
        endDate: '2025-04-30',
        assignedTo: ['Mike Wilson'],
        manager: 'Bob Martinez',
        budget: '$25,000',
        progress: 20,
        details: 'Complete UI/UX redesign focusing on user experience improvements and modern design patterns.'
      },
      {
        id: 3,
        name: 'Cloud Migration',
        description: 'Migrate existing infrastructure to cloud',
        status: 'On Hold',
        startDate: '2025-03-01',
        endDate: '2025-08-31',
        assignedTo: ['Sarah Davis', 'Tom Brown'],
        manager: 'Charlie Wilson',
        budget: '$75,000',
        progress: 40,
        details: 'Migration of on-premise servers to AWS cloud infrastructure with minimal downtime.'
      },
      {
        id: 4,
        name: 'Analytics Dashboard',
        description: 'Create real-time analytics dashboard',
        status: 'In Progress',
        startDate: '2025-01-20',
        endDate: '2025-05-15',
        assignedTo: ['Emma White'],
        manager: 'Diana Chen',
        budget: '$35,000',
        progress: 80,
        details: 'Build a comprehensive real-time analytics dashboard with data visualization and reporting features.'
      },
      {
        id: 5,
        name: 'API Development',
        description: 'Develop RESTful APIs for third-party integrations',
        status: 'Completed',
        startDate: '2024-12-01',
        endDate: '2025-01-31',
        assignedTo: ['Frank Miller'],
        manager: 'Eva Rodriguez',
        budget: '$40,000',
        progress: 100,
        details: 'Development of RESTful APIs with comprehensive documentation and authentication mechanisms.'
      }
    ];

    // Filter projects based on user role
    let filteredProjects = mockProjects;
    if (userRole === 'manager') {
      // Manager sees projects they manage
      filteredProjects = mockProjects.slice(0, 3);
    } else if (userRole === 'user') {
      // User sees projects assigned to them
      filteredProjects = mockProjects.slice(1, 4);
    }
    // Admin sees all projects

    setProjects(filteredProjects);
    setLoading(false);
  }, [userRole]);

  const getTitle = () => {
    if (userRole === 'admin') return 'All Projects';
    if (userRole === 'manager') return 'Projects Managing';
    return 'Projects Assigned to Me';
  };

  const handleRoleChange = (role) => {
    onUserRoleChange(role);
  };

  if (loading) {
    return <div className="loading">Loading projects...</div>;
  }

  return (
    <div className="home-screen">
      <div className="header">
        <h1>{getTitle()}</h1>
        <div className="header-actions">
          {userRole === 'admin' && (
            <>
              <button
                onClick={onCreateProject}
                className="create-project-btn"
                title="Create a new project"
              >
                + New Project
              </button>
              <button
                onClick={onViewUsers}
                className="manage-users-btn"
                title="Manage users"
              >
                👥 Manage Users
              </button>
            </>
          )}
          <div className="role-selector">
            <label htmlFor="role">View as: </label>
            <select id="role" value={userRole} onChange={(e) => handleRoleChange(e.target.value)}>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="user">Team Member</option>
            </select>
          </div>
        </div>
      </div>

      <div className="projects-container">
        <p className="projects-count">Total Projects: {projects.length}</p>
        <ProjectTable projects={projects} userRole={userRole} onSelectProject={onSelectProject} />
      </div>
    </div>
  );
};

export default HomeScreen;
