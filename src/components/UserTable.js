import React from 'react';
import '../styles/UserTable.css';

const UserTable = ({ users }) => {
    const getRoleColor = (role) => {
        const colors = {
            'admin': '#FF6B6B',
            'manager': '#4CAF50',
            'user': '#2196F3'
        };
        return colors[role.toLowerCase()] || '#757575';
    };

    const getRoleBadgeStyle = (role) => {
        return {
            backgroundColor: getRoleColor(role),
            color: 'white',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            fontSize: '0.85rem',
            fontWeight: '600',
            textTransform: 'capitalize'
        };
    };

    if (users.length === 0) {
        return (
            <div className="no-users">
                <p>No users found.</p>
            </div>
        );
    }

    return (
        <div className="user-table-wrapper">
            <table className="user-table">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="user-row">
                            <td>{user.first_name}</td>
                            <td>{user.last_name}</td>
                            <td>{user.email}</td>
                            <td>
                                <span style={getRoleBadgeStyle(user.role)}>
                                    {user.role}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;
