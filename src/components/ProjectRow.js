import React from 'react';
import '../styles/ProjectRow.css';

const ProjectRow = ({ project, isExpanded, onToggle, statusColor, userRole, onSelectProject = () => {} }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getProgressBarColor = (progress) => {
    if (progress >= 75) return '#4CAF50';
    if (progress >= 50) return '#2196F3';
    if (progress >= 25) return '#FF9800';
    return '#F44336';
  };

  return (
    <>
      <tr className="project-row" onClick={onToggle}>
        <td className="expand-col">
          <button className={`expand-btn ${isExpanded ? 'expanded' : ''}`}>
            <span>▶</span>
          </button>
        </td>
        <td className="project-name">
          <div className="name-container">
            <strong>{project.name}</strong>
            <p className="description">{project.description}</p>
          </div>
        </td>
        <td>
          <span className="status-badge" style={{ backgroundColor: statusColor }}>
            {project.status}
          </span>
        </td>
        <td className="manager-name">{project.manager}</td>
        <td className="team-size">{project.assignedTo.length} members</td>
        <td className="progress-col">
          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${project.progress}%`,
                  backgroundColor: getProgressBarColor(project.progress)
                }}
              ></div>
            </div>
            <span className="progress-text">{project.progress}%</span>
          </div>
        </td>
        <td className="end-date">{formatDate(project.endDate)}</td>
      </tr>

      {isExpanded && (
        <tr className="accordion-row">
          <td colSpan="7">
            <div className="accordion-content">
              <div className="accordion-grid">
                <div className="accordion-section">
                  <h3>Project Details</h3>
                  <p><strong>Description:</strong> {project.details}</p>
                  <p><strong>Budget:</strong> {project.budget}</p>
                  <p><strong>Start Date:</strong> {formatDate(project.startDate)}</p>
                  <p><strong>End Date:</strong> {formatDate(project.endDate)}</p>
                </div>

                <div className="accordion-section">
                  <h3>Team Assignment</h3>
                  <p><strong>Project Manager:</strong> {project.manager}</p>
                  <p><strong>Team Members:</strong></p>
                  <ul className="team-list">
                    {project.assignedTo.map((member, index) => (
                      <li key={index}>{member}</li>
                    ))}
                  </ul>
                </div>

                <div className="accordion-section">
                  <h3>Project Status</h3>
                  <p><strong>Status:</strong> <span className="status-badge" style={{ backgroundColor: statusColor }}>{project.status}</span></p>
                  <p><strong>Progress:</strong> {project.progress}%</p>
                  <div className="progress-bar large">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${project.progress}%`,
                        backgroundColor: getProgressBarColor(project.progress)
                      }}
                    ></div>
                  </div>
                </div>

                {userRole === 'admin' && (
                  <div className="accordion-section admin-actions">
                    <h3>Actions</h3>
                    <div className="button-group">
                      <button className="btn btn-primary">Edit</button>
                      <button className="btn btn-secondary" onClick={onSelectProject}>View Details</button>
                      <button className="btn btn-warning">Manage Team</button>
                      <button className="btn btn-danger">Delete</button>
                    </div>
                  </div>
                )}

                {userRole === 'manager' && (
                  <div className="accordion-section manager-actions">
                    <h3>Actions</h3>
                    <div className="button-group">
                      <button className="btn btn-primary" onClick={onSelectProject}>View Project</button>
                      <button className="btn btn-secondary">Update Progress</button>
                      <button className="btn btn-warning">Add Team Member</button>
                    </div>
                  </div>
                )}

                {userRole === 'user' && (
                  <div className="accordion-section user-actions">
                    <h3>Actions</h3>
                    <div className="button-group">
                      <button className="btn btn-primary" onClick={onSelectProject}>View Project</button>
                      <button className="btn btn-secondary">Submit Update</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default ProjectRow;
