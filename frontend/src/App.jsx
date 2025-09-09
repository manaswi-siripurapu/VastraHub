import React, { useState, useReducer, useEffect } from 'react';
import LandingPage from './components/auth/LandingPage';
import LoginPage from './components/auth/LoginPage';
import RegistrationChoicePage from './components/auth/RegistrationChoicePage';
import UserRegistrationForm from './components/auth/UserRegistrationForm';
import ProviderRegistrationForm from './components/auth/ProviderRegistrationForm';
import DeliveryExecutiveRegistrationForm from './components/auth/DeliveryExecutiveRegistrationForm';
import UserDashboard from './components/dashboards/UserDashboard';
import ProviderDashboard from './components/dashboards/ProviderDashboard';
import DeliveryExecutiveDashboard from './components/dashboards/DeliveryExecutiveDashboard';
import UserProfilePage from './components/dashboards/UserProfilePage';
import BrowseServicesPage from './components/dashboards/BrowseServicesPage';

// The main App component that serves as the entry point for the frontend.
// It manages the view based on the user's authentication state and role.
export default function App() {
  // Define the different page states for the application.
  const pages = {
    LANDING: 'landing',
    LOGIN: 'login',
    REGISTER_CHOICE: 'register_choice',
    REGISTER_USER: 'register_user',
    REGISTER_PROVIDER: 'register_provider',
    REGISTER_DELIVERY: 'register_delivery',
    DASHBOARD: 'dashboard',
    USER_PROFILE: 'user_profile',
    BROWSE_SERVICES: 'browse_services',
  };

  // Reducer function to handle state transitions between pages.
  // This must be defined before it is used in the `useReducer` hook.
  const pageReducer = (state, action) => {
    switch (action.type) {
      case 'GO_TO_LOGIN':
        return pages.LOGIN;
      case 'GO_TO_REGISTER_CHOICE':
        return pages.REGISTER_CHOICE;
      case 'GO_TO_REGISTER_USER':
        return pages.REGISTER_USER;
      case 'GO_TO_REGISTER_PROVIDER':
        return pages.REGISTER_PROVIDER;
      case 'GO_TO_REGISTER_DELIVERY':
        return pages.REGISTER_DELIVERY;
      case 'GO_TO_DASHBOARD':
        return pages.DASHBOARD;
      case 'GO_TO_USER_PROFILE':
        return pages.USER_PROFILE;
      case 'GO_TO_BROWSE_SERVICES':
        return pages.BROWSE_SERVICES;
      case 'GO_TO_LANDING':
      default:
        return pages.LANDING;
    }
  };

  // State to manage the current page, login status, and user data.
  const [currentPage, dispatch] = useReducer(pageReducer, pages.LANDING);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState(null);
  const [registrationError, setRegistrationError] = useState(null);

  // --- API Call Functions ---

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError(null);
    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const response = await fetch('/api/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json')) {
        const text = await response.text();
        setLoginError(`Login failed: ${response.status} - ${response.statusText}`);
        console.error('Non-JSON response from backend:', text);
        return;
      }

      const data = await response.json();
      setIsAuthenticated(true);
      setUser({ email, role: data.role, token: data.token });
      dispatch({ type: 'GO_TO_DASHBOARD' });
      
    } catch (error) {
      console.error('Login error:', error);
      setLoginError('An unexpected error occurred. Please try again.');
    }
  };

  const handleRegistration = async (event, url) => {
    event.preventDefault();
    setRegistrationError(null);
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        dispatch({ type: 'GO_TO_LOGIN' });
      } else {
        const text = await response.text();
        if (text) {
          try {
            const errorData = JSON.parse(text);
            setRegistrationError(Object.values(errorData).flat().join(' '));
          } catch (e) {
            setRegistrationError(`Registration failed: ${response.status} - ${response.statusText}`);
            console.error('Non-JSON error response from backend:', text);
          }
        } else {
          setRegistrationError(`Registration failed: ${response.status} - ${response.statusText}`);
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      setRegistrationError('An unexpected error occurred. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    dispatch({ type: 'GO_TO_LOGIN' });
  };

  // --- Render the current page based on the state. ---
  const renderPage = () => {
    if (isAuthenticated) {
      if (user && user.role === 'user') {
        switch (currentPage) {
          case pages.USER_PROFILE:
            return <UserProfilePage user={user} handleLogout={handleLogout} dispatch={dispatch} pages={pages} />;
          case pages.BROWSE_SERVICES:
            return <BrowseServicesPage user={user} handleLogout={handleLogout} dispatch={dispatch} pages={pages} />;
          default:
            return <UserDashboard user={user} handleLogout={handleLogout} dispatch={dispatch} pages={pages} />;
        }
      }
      if (user && user.role === 'provider') {
        return <ProviderDashboard user={user} handleLogout={handleLogout} />;
      }
      if (user && user.role === 'delivery') {
        return <DeliveryExecutiveDashboard user={user} handleLogout={handleLogout} />;
      }
    }

    switch (currentPage) {
      case pages.LOGIN:
        return <LoginPage handleLogin={handleLogin} loginError={loginError} dispatch={dispatch} pages={pages} />;
      case pages.REGISTER_CHOICE:
        return <RegistrationChoicePage dispatch={dispatch} pages={pages} />;
      case pages.REGISTER_USER:
        return <UserRegistrationForm handleRegistration={handleRegistration} registrationError={registrationError} dispatch={dispatch} pages={pages} />;
      case pages.REGISTER_PROVIDER:
        return <ProviderRegistrationForm handleRegistration={handleRegistration} registrationError={registrationError} dispatch={dispatch} pages={pages} />;
      case pages.REGISTER_DELIVERY:
        return <DeliveryExecutiveRegistrationForm handleRegistration={handleRegistration} registrationError={registrationError} dispatch={dispatch} pages={pages} />;
      case pages.LANDING:
      default:
        return <LandingPage dispatch={dispatch} pages={pages} />;
    }
  };

  return renderPage();
}