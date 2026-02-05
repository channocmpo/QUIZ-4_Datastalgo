import React, { useState, useEffect } from 'react';
import '../styles/TaskCreateScreen.css';

const TaskCreateScreen = ({ projectId = 1, userRole = 'admin', projectName = '', onBack = () => { } }) => {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        task_name: '',
        task_description: '',
        user_assigned: '',
        start_date: '',
        end_date: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        // Simulate fetching available users from API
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

        // Filter users based on current user role
        let filteredUsers = [];
        if (userRole === 'admin') {
            // Admin can assign to both managers and users
            filteredUsers = mockUsers;
        } else if (userRole === 'manager') {
            // Manager can only assign to regular users
            filteredUsers = mockUsers.filter(user => user.role === 'user');
        }

        setUsers(filteredUsers);
    }, [userRole]);

    // Only admins and managers can access this page
    if (userRole !== 'admin' && userRole !== 'manager') {
        return (
            <div className="create-screen-restricted">
                <div className="restricted-message">
                    <h2>Access Denied</h2>
                    <p>Only administrators and managers can create tasks.</p>
                    <button onClick={onBack} className="btn btn-primary">Back to Project</button>
                </div>
            </div>
        );
    }

    const validateForm = () => {
        const newErrors = {};

        // Validate task_name (required)
        if (!formData.task_name.trim()) {
            newErrors.task_name = 'Task name is required';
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
            // Simulate API call to create task
            // In a real application, this would call your backend API
            const newTask = {
                id: Math.floor(Math.random() * 10000),
                name: formData.task_name,
                description: formData.task_description,
                status: 'Planning',
                hoursConsumed: 0,
                userAssigned: formData.user_assigned,
                startDate: formData.start_date,
                endDate: formData.end_date,
                projectId: projectId
            };

            console.log('Creating task:', newTask);

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSuccessMessage('Task created successfully!');
            setFormData({
                task_name: '',
                task_description: '',
                user_assigned: '',
                start_date: '',
                end_date: ''
            });

            // Show success message for 2 seconds then redirect
            setTimeout(() => {
                setSuccessMessage('');
                onBack();
            }, 2000);
        } catch (error) {
            console.error('Error creating task:', error);
            setErrors({ submit: 'Failed to create task. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFormData({
            task_name: '',
            task_description: '',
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
                    <h1>Create New Task</h1>
                    <p className="subtitle">Project: <strong>{projectName}</strong></p>
                </div>

                {successMessage && (
                    <div className="success-message">
                        <span className="success-icon">✓</span>
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="create-form">
                    {/* Task Name */}
                    <div className="form-group">
                        <label htmlFor="task_name" className="form-label">
                            Task Name <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="task_name"
                            name="task_name"
                            value={formData.task_name}
                            onChange={handleInputChange}
                            placeholder="Enter task name"
                            className={`form-input ${errors.task_name ? 'input-error' : ''}`}
                            disabled={loading}
                        />
                        {errors.task_name && (
                            <span className="error-message">{errors.task_name}</span>
                        )}
                    </div>

                    {/* Task Description */}
                    <div className="form-group">
                        <label htmlFor="task_description" className="form-label">
                            Task Description
                        </label>
                        <textarea
                            id="task_description"
                            name="task_description"
                            value={formData.task_description}
                            onChange={handleInputChange}
                            placeholder="Enter task description (optional)"
                            className="form-textarea"
                            rows="4"
                            disabled={loading}
                        />
                    </div>

                    {/* User Assigned */}
                    <div className="form-group">
                        <label htmlFor="user_assigned" className="form-label">
                            Assign to User
                        </label>
                        <select
                            id="user_assigned"
                            name="user_assigned"
                            value={formData.user_assigned}
                            onChange={handleInputChange}
                            className="form-select"
                            disabled={loading}
                        >
                            <option value="">-- Select a user (optional) --</option>
                            {users.map(user => (
                                <option key={user.id} value={user.name}>
                                    {user.name} ({user.role})
                                </option>
                            ))}
                        </select>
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
                            {loading ? 'Creating...' : 'Create Task'}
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

export default TaskCreateScreen;
