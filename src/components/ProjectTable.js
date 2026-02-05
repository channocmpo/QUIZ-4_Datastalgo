import React, { useState } from 'react';
import ProjectRow from './ProjectRow';
import '../styles/ProjectTable.css';

const ProjectTable = ({ projects, userRole, onSelectProject = () => { } }) => {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (projectId) => {
        setExpandedId(expandedId === projectId ? null : projectId);
    };

    const getStatusColor = (status) => {
        const colors = {
            'In Progress': '#4CAF50',
            'Planning': '#2196F3',
            'On Hold': '#FF9800',
            'Completed': '#9C27B0'
        };
        return colors[status] || '#757575';
    };

    if (projects.length === 0) {
        return (
            <div className="no-projects">
                <p>No projects found for your role.</p>
            </div>
        );
    }

    return (
        <div className="project-table-wrapper">
            <table className="project-table">
                <thead>
                    <tr>
                        <th className="expand-col">Expand</th>
                        <th>Project Name</th>
                        <th>Status</th>
                        <th>Manager</th>
                        <th>Team Size</th>
                        <th>Progress</th>
                        <th>End Date</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((project) => (
                        <React.Fragment key={project.id}>
                            <ProjectRow
                                project={project}
                                isExpanded={expandedId === project.id}
                                onToggle={() => toggleExpand(project.id)}
                                statusColor={getStatusColor(project.status)}
                                userRole={userRole}
                                onSelectProject={() => onSelectProject(project.id, project.name)}
                            />
                        </React.Fragment>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProjectTable;
