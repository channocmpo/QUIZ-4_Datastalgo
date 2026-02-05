import React, { useState, useEffect } from 'react';
import TaskTable from '../components/TaskTable';
import '../styles/DetailScreen.css';

const DetailScreen = ({ projectId = 1, projectName = '', onBack = () => { }, userRole = 'admin', onCreateTask = () => { } }) => {
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching project and tasks from API
    const mockProjects = {
      1: {
        id: 1,
        name: 'E-Commerce Platform',
        description: 'Build a complete e-commerce platform with payment integration',
        status: 'In Progress',
        hoursConsumed: 320,
        startDate: '2025-01-15',
        endDate: '2025-06-30',
        manager: 'Alice Johnson',
        budget: '$50,000',
        progress: 65,
        details: 'This project involves building a full-stack e-commerce solution with React frontend and Node.js backend.'
      },
      2: {
        id: 2,
        name: 'Mobile App Redesign',
        description: 'Redesign the existing mobile app UI/UX',
        status: 'Planning',
        hoursConsumed: 80,
        startDate: '2025-02-01',
        endDate: '2025-04-30',
        manager: 'Bob Martinez',
        budget: '$25,000',
        progress: 20,
        details: 'Complete UI/UX redesign focusing on user experience improvements and modern design patterns.'
      }
    };

    const mockTasks = {
      1: [
        {
          id: 101,
          name: 'Database Schema Design',
          description: 'Design and create database schema for product catalog and orders',
          status: 'Completed',
          hoursConsumed: 40,
          userAssigned: 'John Doe',
          startDate: '2025-01-15',
          endDate: '2025-01-28'
        },
        {
          id: 102,
          name: 'Frontend Authentication',
          description: 'Implement JWT-based authentication on the frontend',
          status: 'In Progress',
          hoursConsumed: 60,
          userAssigned: 'Jane Smith',
          startDate: '2025-01-20',
          endDate: '2025-02-15'
        },
        {
          id: 103,
          name: 'Payment Integration',
          description: 'Integrate Stripe payment gateway',
          status: 'In Progress',
          hoursConsumed: 45,
          userAssigned: 'John Doe',
          startDate: '2025-02-01',
          endDate: '2025-02-28'
        },
        {
          id: 104,
          name: 'Product Search Feature',
          description: 'Implement advanced product search with filters',
          status: 'Planning',
          hoursConsumed: 0,
          userAssigned: 'Jane Smith',
          startDate: '2025-02-15',
          endDate: '2025-03-15'
        },
        {
          id: 105,
          name: 'API Documentation',
          description: 'Create comprehensive API documentation using Swagger',
          status: 'Planning',
          hoursConsumed: 0,
          userAssigned: 'Mike Wilson',
          startDate: '2025-03-01',
          endDate: '2025-03-20'
        }
      ],
      2: [
        {
          id: 201,
          name: 'Wireframe Creation',
          description: 'Create wireframes for mobile app',
          status: 'Completed',
          hoursConsumed: 30,
          userAssigned: 'Mike Wilson',
          startDate: '2025-02-01',
          endDate: '2025-02-10'
        },
        {
          id: 202,
          name: 'Design System Development',
          description: 'Develop design system and component library',
          status: 'In Progress',
          hoursConsumed: 50,
          userAssigned: 'Mike Wilson',
          startDate: '2025-02-10',
          endDate: '2025-03-05'
        }
      ]
    };

    // Simulate API delay
    setTimeout(() => {
      setProject(mockProjects[projectId]);
      setTasks(mockTasks[projectId] || []);
      setLoading(false);
    }, 500);
  }, [projectId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#4CAF50';
      case 'In Progress':
        return '#2196F3';
      case 'Planning':
        return '#FF9800';
      case 'On Hold':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  const getProgressPercentage = () => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    return Math.round((completedTasks / tasks.length) * 100);
  };

  const getTotalHours = () => {
    return tasks.reduce((sum, task) => sum + task.hoursConsumed, 0);
  };

  if (loading) {
    return <div className="detail-screen loading">Loading...</div>;
  }

  if (!project) {
    return <div className="detail-screen error">Project not found</div>;
  }

  return (
    <div className="detail-screen">
      <div className="detail-header">
        <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
        <h1>{project.name}</h1>
      </div>

      <div className="detail-container">
        {/* Project Information Section */}
        <div className="project-info-section">
          <h2>Project Information</h2>
          <div className="project-cards">
            <div className="info-card full-width">
              <label>Project Name</label>
              <p className="info-value">{project.name}</p>
            </div>

            <div className="info-card full-width">
              <label>Description</label>
              <p className="info-value description-text">{project.description}</p>
            </div>

            <div className="info-card">
              <label>Status</label>
              <span className="status-badge" style={{ backgroundColor: getStatusColor(project.status) }}>
                {project.status}
              </span>
            </div>

            <div className="info-card">
              <label>Hours Consumed</label>
              <p className="info-value">{getTotalHours()} hours</p>
            </div>

            <div className="info-card">
              <label>Start Date</label>
              <p className="info-value">{new Date(project.startDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}</p>
            </div>

            <div className="info-card">
              <label>End Date</label>
              <p className="info-value">{new Date(project.endDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}</p>
            </div>

            <div className="info-card">
              <label>Project Manager</label>
              <p className="info-value">{project.manager}</p>
            </div>

            <div className="info-card">
              <label>Budget</label>
              <p className="info-value">{project.budget}</p>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="progress-overview">
            <h3>Project Progress</h3>
            <div className="progress-info">
              <div className="progress-stat">
                <span className="stat-label">Overall Progress</span>
                <span className="stat-value">{getProgressPercentage()}%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${getProgressPercentage()}%`,
                      backgroundColor: getProgressPercentage() >= 75 ? '#4CAF50' : getProgressPercentage() >= 50 ? '#2196F3' : '#FF9800'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="tasks-section">
          <div className="tasks-header">
            <h2>Project Tasks ({tasks.length})</h2>
            {(userRole === 'admin' || userRole === 'manager') && (
              <button
                onClick={onCreateTask}
                className="create-task-btn"
                title="Create a new task"
              >
                + Create Task
              </button>
            )}
          </div>
          {tasks.length > 0 ? (
            <TaskTable tasks={tasks} getStatusColor={getStatusColor} />
          ) : (
            <div className="no-tasks">No tasks assigned to this project yet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailScreen;
