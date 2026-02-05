import React, { useState } from 'react';
import '../styles/TaskTable.css';

const TaskTable = ({ tasks, getStatusColor }) => {
  const [expandedTaskId, setExpandedTaskId] = useState(null);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const toggleTaskExpand = (taskId) => {
    setExpandedTaskId(expandedTaskId === taskId ? null : taskId);
  };

  return (
    <div className="task-table-container">
      <table className="task-table">
        <thead>
          <tr>
            <th className="expand-col"></th>
            <th className="task-name-col">Task Name</th>
            <th className="status-col">Status</th>
            <th className="hours-col">Hours</th>
            <th className="user-col">Assigned To</th>
            <th className="date-col">Start Date</th>
            <th className="date-col">End Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <React.Fragment key={task.id}>
              <tr className="task-row" onClick={() => toggleTaskExpand(task.id)}>
                <td className="expand-col">
                  <button className={`expand-btn ${expandedTaskId === task.id ? 'expanded' : ''}`}>
                    <span>▶</span>
                  </button>
                </td>
                <td className="task-name-col">
                  <strong>{task.name}</strong>
                </td>
                <td className="status-col">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(task.status) }}
                  >
                    {task.status}
                  </span>
                </td>
                <td className="hours-col">{task.hoursConsumed}h</td>
                <td className="user-col">{task.userAssigned}</td>
                <td className="date-col">{formatDate(task.startDate)}</td>
                <td className="date-col">{formatDate(task.endDate)}</td>
              </tr>
              {expandedTaskId === task.id && (
                <tr className="task-detail-row">
                  <td colSpan="7">
                    <div className="task-detail-content">
                      <div className="detail-section">
                        <h4>Task Description</h4>
                        <p>{task.description}</p>
                      </div>
                      <div className="detail-section">
                        <h4>Task Details</h4>
                        <div className="detail-grid">
                          <div className="detail-item">
                            <span className="detail-label">Status:</span>
                            <span
                              className="detail-value status-badge"
                              style={{ backgroundColor: getStatusColor(task.status) }}
                            >
                              {task.status}
                            </span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Hours Consumed:</span>
                            <span className="detail-value">{task.hoursConsumed} hours</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Assigned To:</span>
                            <span className="detail-value">{task.userAssigned}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Start Date:</span>
                            <span className="detail-value">{formatDate(task.startDate)}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">End Date:</span>
                            <span className="detail-value">{formatDate(task.endDate)}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Task ID:</span>
                            <span className="detail-value">#{task.id}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
