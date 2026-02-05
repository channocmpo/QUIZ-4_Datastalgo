import React, { useState, useEffect } from 'react';
import UserTable from '../components/UserTable';
import '../styles/UserListScreen.css';

const UserListScreen = ({ userRole = 'admin', onBack = () => { }, onCreateUser = () => { } }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [accessDenied, setAccessDenied] = useState(false);

    useEffect(() => {
        // Check if user has admin role
        if (userRole !== 'admin') {
            setAccessDenied(true);
            setLoading(false);
            return;
        }

        // Simulate fetching users from API
        const mockUsers = [
            {
                id: 1,
                first_name: 'John',
                last_name: 'Doe',
                email: 'john.doe@example.com',
                role: 'admin'
            },
            {
                id: 2,
                first_name: 'Jane',
                last_name: 'Smith',
                email: 'jane.smith@example.com',
                role: 'manager'
            },
            {
                id: 3,
                first_name: 'Mike',
                last_name: 'Wilson',
                email: 'mike.wilson@example.com',
                role: 'user'
            },
            {
                id: 4,
                first_name: 'Sarah',
                last_name: 'Davis',
                email: 'sarah.davis@example.com',
                role: 'manager'
            },
            {
                id: 5,
                first_name: 'Tom',
                last_name: 'Brown',
                email: 'tom.brown@example.com',
                role: 'user'
            },
            {
                id: 6,
                first_name: 'Emma',
                last_name: 'White',
                email: 'emma.white@example.com',
                role: 'user'
            },
            {
                id: 7,
                first_name: 'Frank',
                last_name: 'Miller',
                email: 'frank.miller@example.com',
                role: 'manager'
            },
            {
                id: 8,
                first_name: 'Alice',
                last_name: 'Johnson',
                email: 'alice.johnson@example.com',
                role: 'admin'
            }
        ];

        setUsers(mockUsers);
        setLoading(false);
    }, [userRole]);

    if (loading) {
        return (
            <div className="user-list-screen">
                <div className="loading">Loading users...</div>
            </div>
        );
    }

    if (accessDenied) {
        return (
            <div className="user-list-screen">
                <div className="access-denied-container">
                    <div className="access-denied-message">
                        <h2>Access Denied</h2>
                        <p>You do not have permission to view the user list. Only administrators can access this page.</p>
                        <button className="back-button" onClick={onBack}>
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="user-list-screen">
            <div className="header">
                <h1>User Management</h1>
                <div className="header-actions">
                    <button className="create-user-btn" onClick={onCreateUser}>
                        + Create User
                    </button>
                    <button className="back-button" onClick={onBack}>
                        Back
                    </button>
                </div>
            </div>

            <div className="user-list-content">
                <div className="statistics">
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p className="stat-value">{users.length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Admins</h3>
                        <p className="stat-value">{users.filter(u => u.role === 'admin').length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Managers</h3>
                        <p className="stat-value">{users.filter(u => u.role === 'manager').length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Users</h3>
                        <p className="stat-value">{users.filter(u => u.role === 'user').length}</p>
                    </div>
                </div>

                <div className="table-container">
                    <h2>All Users</h2>
                    <UserTable users={users} />
                </div>
            </div>
        </div>
    );
};

export default UserListScreen;
