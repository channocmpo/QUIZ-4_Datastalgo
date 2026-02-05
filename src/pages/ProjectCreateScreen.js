import React, { useState, useEffect } from 'react';
import '../styles/ProjectCreateScreen.css';

const ProjectCreateScreen = ({ onBack = () => { }, onProjectCreated = () => { } }) => {
    const [userRole] = useState('admin');
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        project_name: '',
        project_description: '',
        user_assigned: '',
        start_date: '',
        end_date: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        // Simulate fetching available users from API
        // Only managers can be assigned to projects
        const mockUsers = [
            { id: 1, name: 'Alice Johnson', role: 'manager' },
            { id: 2, name: 'Bob Martinez', role: 'manager' },
            { id: 3, name: 'Charlie Wilson', role: 'manager' },
            { id: 4, name: 'Diana Chen', role: 'manager' },
            { id: 5, name: 'Eva Rodriguez', role: 'manager' },
            { id: 6, name: 'John Doe', role: 'user' },
            { id: 7, name: 'Jane Smith', role: 'user' },
            { id: 8, name: 'Mike Wilson', role: 'user' },
            { id: 9, name: 'Sarah Davis', role: 'user' },
            { id: 10, name: 'Tom Brown', role: 'user' }
        ];

        // Filter to only show managers
        const managers = mockUsers.filter(user => user.role === 'manager');
        setUsers(managers);
    }, []);

    // Only admins can access this page
    if (userRole !== 'admin') {
        return (
            <div className="create-screen-restricted">
                <div className="restricted-message">
                    <h2>Access Denied</h2>
                    <p>Only administrators can create projects.</p>
                    <button onClick={onBack} className="btn btn-primary">Back to Home</button>
                </div>
            </div>
        );
    }

    const validateForm = () => {
        const newErrors = {};

        // Validate project_name (required)
        if (!formData.project_name.trim()) {
            newErrors.project_name = 'Project name is required';
        }

        // Validate user_assigned (required)
        if (!formData.user_assigned.trim()) {
            newErrors.user_assigned = 'User assignment is required';
        }

        // Validate dates if provided
        if (formData.start_date && formData.end_date) {
            const startDate = new Date(formData.start_date);
            const endDate = new Date(formData.end_date);
            if (endDate < startDate) {
                newErrors.date_range = 'End date must be after start date';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            // Simulate API call to create project
            // In a real application, this would call your backend API
            const newProject = {
                id: Math.floor(Math.random() * 1000),
                name: formData.project_name,
                description: formData.project_description,
                status: 'Planning',
                startDate: formData.start_date,
                endDate: formData.end_date,
                assignedTo: [formData.user_assigned],
                progress: 0,
                details: formData.project_description
            };

            console.log('Creating project:', newProject);

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSuccessMessage('Project created successfully!');
            setFormData({
                project_name: '',
                project_description: '',
                user_assigned: '',
                start_date: '',
                end_date: ''
            });

            // Call the callback to notify parent component
            onProjectCreated(newProject);

            // Show success message for 3 seconds then redirect
            setTimeout(() => {
                setSuccessMessage('');
                onBack();
            }, 2000);
        } catch (error) {
            console.error('Error creating project:', error);
            setErrors({ submit: 'Failed to create project. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFormData({
            project_name: '',
            project_description: '',
            user_assigned: '',
            start_date: '',
            end_date: ''
        });
        setErrors({});
        setSuccessMessage('');
    };

    return (
        <div className="create-screen">
            <div className="create-container">
                <div className="create-header">
                    <h1>Create New Project</h1>
                    <p className="subtitle">Add a new project to the system (Admin Only)</p>
                </div>

                {successMessage && (
                    <div className="success-message">
                        <span className="success-icon">✓</span>
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="create-form">
                    {/* Project Name */}
                    <div className="form-group">
                        <label htmlFor="project_name" className="form-label">
                            Project Name <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="project_name"
                            name="project_name"
                            value={formData.project_name}
                            onChange={handleInputChange}
                            placeholder="Enter project name"
                            className={`form-input ${errors.project_name ? 'input-error' : ''}`}
                            disabled={loading}
                        />
                        {errors.project_name && (
                            <span className="error-message">{errors.project_name}</span>
                        )}
                    </div>

                    {/* Project Description */}
                    <div className="form-group">
                        <label htmlFor="project_description" className="form-label">
                            Project Description
                        </label>
                        <textarea
                            id="project_description"
                            name="project_description"
                            value={formData.project_description}
                            onChange={handleInputChange}
                            placeholder="Enter project description (optional)"
                            className="form-textarea"
                            rows="4"
                            disabled={loading}
                        />
                    </div>

                    {/* User Assigned */}
                    <div className="form-group">
                        <label htmlFor="user_assigned" className="form-label">
                            Assign to User <span className="required">*</span>
                        </label>
                        <select
                            id="user_assigned"
                            name="user_assigned"
                            value={formData.user_assigned}
                            onChange={handleInputChange}
                            className={`form-select ${errors.user_assigned ? 'input-error' : ''}`}
                            disabled={loading}
                        >
                            <option value="">-- Select a user --</option>
                            {users.map(user => (
                                <option key={user.id} value={user.name}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                        {errors.user_assigned && (
                            <span className="error-message">{errors.user_assigned}</span>
                        )}
                    </div>

                    {/* Dates Container */}
                    <div className="form-row">
                        {/* Start Date */}
                        <div className="form-group">
                            <label htmlFor="start_date" className="form-label">
                                Start Date
                            </label>
                            <input
                                type="date"
                                id="start_date"
                                name="start_date"
                                value={formData.start_date}
                                onChange={handleInputChange}
                                className="form-input"
                                disabled={loading}
                            />
                        </div>

                        {/* End Date */}
                        <div className="form-group">
                            <label htmlFor="end_date" className="form-label">
                                End Date
                            </label>
                            <input
                                type="date"
                                id="end_date"
                                name="end_date"
                                value={formData.end_date}
                                onChange={handleInputChange}
                                className="form-input"
                                disabled={loading}
                            />
                        </div>
                    </div>

                    {/* Date Range Error */}
                    {errors.date_range && (
                        <div className="form-group">
                            <span className="error-message">{errors.date_range}</span>
                        </div>
                    )}

                    {/* Submit Error */}
                    {errors.submit && (
                        <div className="form-group">
                            <span className="error-message">{errors.submit}</span>
                        </div>
                    )}

                    {/* Form Actions */}
                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn btn-success"
                            disabled={loading}
                        >
                            {loading ? 'Creating...' : 'Create Project'}
                        </button>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="btn btn-secondary"
                            disabled={loading}
                        >
                            Reset
                        </button>
                        <button
                            type="button"
                            onClick={onBack}
                            className="btn btn-danger"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectCreateScreen;
