import React, { useState } from 'react';
import HomeScreen from './pages/HomeScreen';
import DetailScreen from './pages/DetailScreen';
import ProjectCreateScreen from './pages/ProjectCreateScreen';
import TaskCreateScreen from './pages/TaskCreateScreen';
import UserListScreen from './pages/UserListScreen';
import UserCreateScreen from './pages/UserCreateScreen';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [userRole, setUserRole] = useState('admin'); // Can be 'admin', 'manager', 'user'
  const [selectedProjectId, setSelectedProjectId] = useState(1);
  const [selectedProjectName, setSelectedProjectName] = useState('');

  const handleSelectProject = (projectId, projectName = '') => {
    setSelectedProjectId(projectId);
    setSelectedProjectName(projectName);
    setCurrentScreen('detail');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleCreateProject = () => {
    setCurrentScreen('create');
  };

  const handleProjectCreated = (newProject) => {
    // Project was created, return to home screen
    setCurrentScreen('home');
  };

  const handleCreateTask = () => {
    setCurrentScreen('create-task');
  };

  const handleBackToDetail = () => {
    setCurrentScreen('detail');
  };

  const handleUserRoleChange = (role) => {
    setUserRole(role);
  };

  const handleViewUsers = () => {
    setCurrentScreen('user-list');
  };

  const handleBackFromUserList = () => {
    setCurrentScreen('home');
  };

  const handleCreateUser = () => {
    setCurrentScreen('create-user');
  };

  const handleUserCreated = (newUser) => {
    // User was created, return to user list screen
    setCurrentScreen('user-list');
  };

  const handleBackFromUserCreate = () => {
    setCurrentScreen('user-list');
  };

  return (
    <div className="App">
      {currentScreen === 'home' ? (
        <HomeScreen
          onSelectProject={handleSelectProject}
          onCreateProject={handleCreateProject}
          userRole={userRole}
          onUserRoleChange={handleUserRoleChange}
          onViewUsers={handleViewUsers}
        />
      ) : currentScreen === 'detail' ? (
        <DetailScreen
          projectId={selectedProjectId}
          projectName={selectedProjectName}
          onBack={handleBackToHome}
          userRole={userRole}
          onCreateTask={handleCreateTask}
        />
      ) : currentScreen === 'create' ? (
        <ProjectCreateScreen onBack={handleBackToHome} onProjectCreated={handleProjectCreated} />
      ) : currentScreen === 'create-task' ? (
        <TaskCreateScreen
          projectId={selectedProjectId}
          projectName={selectedProjectName}
          userRole={userRole}
          onBack={handleBackToDetail}
        />
      ) : currentScreen === 'user-list' ? (
        <UserListScreen
          userRole={userRole}
          onBack={handleBackFromUserList}
          onCreateUser={handleCreateUser}
        />
      ) : currentScreen === 'create-user' ? (
        <UserCreateScreen
          userRole={userRole}
          onBack={handleBackFromUserCreate}
          onUserCreated={handleUserCreated}
        />
      ) : null}
    </div>
  );
}

export default App;
