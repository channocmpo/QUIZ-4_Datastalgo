import React, { useState } from 'react';
import '../styles/UserCreateScreen.css';

const UserCreateScreen = ({ userRole = 'admin', onBack = () => { }, onUserCreated = () => { } }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        role: 'user',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Only admins can access this page
    if (userRole !== 'admin') {
        return (
            <div className="create-screen-restricted">
                <div className="restricted-message">
                    <h2>Access Denied</h2>
                    <p>Only administrators can create user accounts.</p>
                    <button onClick={onBack} className="btn btn-primary">Back</button>
                </div>
            </div>
        );
    }

    const validateForm = () => {
        const newErrors = {};

        // Validate first_name (required)
        if (!formData.first_name.trim()) {
            newErrors.first_name = 'First name is required';
        }

        // Validate last_name (required)
        if (!formData.last_name.trim()) {
            newErrors.last_name = 'Last name is required';
        }

        // Validate username (required)
        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        } else if (formData.username.trim().length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        // Validate email (required and format)
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Validate role (required)
        if (!formData.role.trim()) {
            newErrors.role = 'Role is required';
        }

        // Validate password (required)
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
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
            // Simulate API call to create user
            // In a real application, this would call your backend API
            const newUser = {
                id: Math.floor(Math.random() * 10000),
                first_name: formData.first_name,
                last_name: formData.last_name,
                username: formData.username,
                email: formData.email,
                role: formData.role,
                created_at: new Date().toISOString()
            };

            console.log('Creating user:', newUser);

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSuccessMessage('User created successfully!');
            setFormData({
                first_name: '',
                last_name: '',
                username: '',
                email: '',
                role: 'user',
                password: ''
            });

            // Call the callback to notify parent component
            onUserCreated(newUser);

            // Show success message for 2 seconds then redirect
            setTimeout(() => {
                setSuccessMessage('');
                onBack();
            }, 2000);
        } catch (error) {
            console.error('Error creating user:', error);
            setErrors({ submit: 'Failed to create user. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFormData({
            first_name: '',
            last_name: '',
            username: '',
            email: '',
            role: 'user',
            password: ''
        });
        setErrors({});
        setShowPassword(false);
    };

    return (
        <div className="create-screen">
            <div className="create-container">
                {successMessage && (
                    <div className="success-message">
                        <span>✓ {successMessage}</span>
                    </div>
                )}

                <div className="create-header">
                    <h1>Create New User</h1>
                    <p className="subtitle">Add a new user account to the system</p>
                </div>

                <form onSubmit={handleSubmit} className="create-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">
                                First Name
                                <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="first_name"
                                className={`form-input ${errors.first_name ? 'input-error' : ''}`}
                                placeholder="Enter first name"
                                value={formData.first_name}
                                onChange={handleInputChange}
                                disabled={loading}
                            />
                            {errors.first_name && <span className="error-message">{errors.first_name}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                Last Name
                                <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="last_name"
                                className={`form-input ${errors.last_name ? 'input-error' : ''}`}
                                placeholder="Enter last name"
                                value={formData.last_name}
                                onChange={handleInputChange}
                                disabled={loading}
                            />
                            {errors.last_name && <span className="error-message">{errors.last_name}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Username
                            <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            name="username"
                            className={`form-input ${errors.username ? 'input-error' : ''}`}
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={handleInputChange}
                            disabled={loading}
                        />
                        {errors.username && <span className="error-message">{errors.username}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Email
                            <span className="required">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            className={`form-input ${errors.email ? 'input-error' : ''}`}
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleInputChange}
                            disabled={loading}
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Role
                            <span className="required">*</span>
                        </label>
                        <select
                            name="role"
                            className={`form-select ${errors.role ? 'input-error' : ''}`}
                            value={formData.role}
                            onChange={handleInputChange}
                            disabled={loading}
                        >
                            <option value="">Select a role</option>
                            <option value="admin">Admin</option>
                            <option value="manager">Manager</option>
                            <option value="user">User</option>
                        </select>
                        {errors.role && <span className="error-message">{errors.role}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Password
                            <span className="required">*</span>
                        </label>
                        <div className="password-input-group">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className={`form-input ${errors.password ? 'input-error' : ''}`}
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleInputChange}
                                disabled={loading}
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={loading}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                        {errors.password && <span className="error-message">{errors.password}</span>}
                    </div>

                    {errors.submit && (
                        <div className="error-message-box">
                            {errors.submit}
                        </div>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Creating user...' : 'Create User'}
                        </button>
                        <button
                            type="reset"
                            className="btn btn-secondary"
                            onClick={handleReset}
                            disabled={loading}
                        >
                            Clear
                        </button>
                        <button
                            type="button"
                            className="btn btn-tertiary"
                            onClick={onBack}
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

export default UserCreateScreen;
