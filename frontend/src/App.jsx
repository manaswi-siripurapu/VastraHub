import React, { useState, useReducer, useEffect } from 'react';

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

      // Check if the response is valid and has a JSON content type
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

      // We only care if the response was successful. We don't need to parse a body.
      if (response.ok) {
        dispatch({ type: 'GO_TO_LOGIN' });
      } else {
        const errorData = await response.json();
        setRegistrationError(Object.values(errorData).flat().join(' '));
      }
    } catch (error) {
      console.error('Registration error:', error);
      setRegistrationError('An unexpected error occurred. Please try again.');
    }
  };

  const handleLogout = () => {
    // In a real app, you would also make an API call to log out on the backend
    // and clear the token from storage
    setIsAuthenticated(false);
    setUser(null);
    dispatch({ type: 'GO_TO_LOGIN' });
  };

  // --- Component Definitions ---

  const LandingPage = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center max-w-lg mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-4">
          Welcome to VastraHub!
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Your quick commerce platform for clothing services.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          The backend API endpoints are ready for use.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
          <button
            onClick={() => dispatch({ type: 'GO_TO_LOGIN' })}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            Go to Login
          </button>
          <button
            onClick={() => dispatch({ type: 'GO_TO_REGISTER_CHOICE' })}
            className="w-full sm:w-auto px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-full shadow-md hover:bg-gray-300 transition duration-300 transform hover:scale-105"
          >
            Go to Registration
          </button>
        </div>
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-blue-600 mb-6 text-center">Login</h2>
        {loginError && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {loginError}
        </div>}
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition duration-300"
          >
            Log In
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don't have an account?{' '}
          <button
            onClick={() => dispatch({ type: 'GO_TO_REGISTER_CHOICE' })}
            className="text-blue-600 font-medium hover:text-blue-500 transition duration-300"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );

  const RegistrationChoicePage = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-blue-600 mb-6 text-center">Registration</h2>
        <p className="text-center text-sm text-gray-600 mb-4">
          Choose your role to register.
        </p>
        <div className="flex flex-col space-y-4">
          <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_USER' })} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition duration-300">
            Register as User
          </button>
          <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_PROVIDER' })} className="w-full py-3 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 transition duration-300">
            Register as Service Provider
          </button>
          <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_DELIVERY' })} className="w-full py-3 bg-purple-600 text-white font-semibold rounded-md shadow-md hover:bg-purple-700 transition duration-300">
            Register as Delivery Executive
          </button>
        </div>
        <p className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <button
            onClick={() => dispatch({ type: 'GO_TO_LOGIN' })}
            className="text-blue-600 font-medium hover:text-blue-500 transition duration-300"
          >
            Log in here
          </button>
        </p>
      </div>
    </div>
  );

  const UserRegistrationForm = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-blue-600 mb-6 text-center">User Registration</h2>
        {registrationError && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {registrationError}
        </div>}
        <form className="space-y-4" onSubmit={(e) => handleRegistration(e, '/api/register/user/')}>
          <input type="text" name="username" placeholder="Username" required className="w-full px-4 py-2 border rounded-md" />
          <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="password" placeholder="Password" required className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="confirm_password" placeholder="Confirm Password" required className="w-full px-4 py-2 border rounded-md" />
          <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">Register</button>
        </form>
        <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_CHOICE' })} className="mt-4 w-full py-2 text-sm text-blue-600 hover:underline">Back to role selection</button>
      </div>
    </div>
  );

  const ProviderRegistrationForm = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-green-600 mb-6 text-center">Provider Registration</h2>
        {registrationError && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {registrationError}
        </div>}
        <form className="space-y-4" onSubmit={(e) => handleRegistration(e, '/api/register/provider/')}>
          <input type="text" name="username" placeholder="Username" required className="w-full px-4 py-2 border rounded-md" />
          <input type="email" name="business_email" placeholder="Business Email" required className="w-full px-4 py-2 border rounded-md" />
          <input type="text" name="store_name" placeholder="Store Name" required className="w-full px-4 py-2 border rounded-md" />
          <input type="text" name="gst_id" placeholder="GST ID (Optional)" className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="password" placeholder="Password" required className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="confirm_password" placeholder="Confirm Password" required className="w-full px-4 py-2 border rounded-md" />
          <button type="submit" className="w-full py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700">Register</button>
        </form>
        <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_CHOICE' })} className="mt-4 w-full py-2 text-sm text-blue-600 hover:underline">Back to role selection</button>
      </div>
    </div>
  );

  const DeliveryExecutiveRegistrationForm = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-purple-600 mb-6 text-center">Delivery Executive Registration</h2>
        {registrationError && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
          {registrationError}
        </div>}
        <form className="space-y-4" onSubmit={(e) => handleRegistration(e, '/api/register/delivery/')}>
          <input type="text" name="username" placeholder="Username" required className="w-full px-4 py-2 border rounded-md" />
          <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="password" placeholder="Password" required className="w-full px-4 py-2 border rounded-md" />
          <input type="password" name="confirm_password" placeholder="Confirm Password" required className="w-full px-4 py-2 border rounded-md" />
          <input type="tel" name="phone_number" placeholder="Phone Number" required className="w-full px-4 py-2 border rounded-md" />
          <input type="text" name="aadhar_number" placeholder="Aadhar Number" required className="w-full px-4 py-2 border rounded-md" />
          <input type="text" name="vehicle_type" placeholder="Vehicle Type" required className="w-full px-4 py-2 border rounded-md" />
          <input type="text" name="vehicle_number" placeholder="Vehicle Number" required className="w-full px-4 py-2 border rounded-md" />
          <button type="submit" className="w-full py-3 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700">Register</button>
        </form>
        <button onClick={() => dispatch({ type: 'GO_TO_REGISTER_CHOICE' })} className="mt-4 w-full py-2 text-sm text-blue-600 hover:underline">Back to role selection</button>
      </div>
    </div>
  );

  // --- Dashboard Components ---

  const UserDashboard = () => (
    <div className="flex flex-col items-center justify-start h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-2xl">
        <h2 className="text-4xl font-extrabold text-blue-600 mb-4">
          User Dashboard
        </h2>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center mb-8">
          <button
            onClick={() => dispatch({ type: 'GO_TO_USER_PROFILE' })}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            My Profile
          </button>
          <button
            onClick={() => dispatch({ type: 'GO_TO_BROWSE_SERVICES' })}
            className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-full shadow-md hover:bg-green-700 transition duration-300 transform hover:scale-105"
          >
            Browse Services
          </button>
        </div>
        <button
          onClick={handleLogout}
          className="w-full sm:w-auto px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );

  const ProviderDashboard = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center max-w-lg mx-auto w-full">
        <h2 className="text-4xl font-extrabold text-green-600 mb-4">
          Provider Dashboard
        </h2>
        {user && (
          <p className="text-lg text-gray-700 mb-6">
            Welcome back, {user.email}!
          </p>
        )}
        <p className="text-sm text-gray-600 mb-8">
          This is where you will manage new orders and define your services.
        </p>
        <button
          onClick={handleLogout}
          className="w-full sm:w-auto px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );

  const DeliveryExecutiveDashboard = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center max-w-lg mx-auto w-full">
        <h2 className="text-4xl font-extrabold text-purple-600 mb-4">
          Delivery Executive Dashboard
        </h2>
        {user && (
          <p className="text-lg text-gray-700 mb-6">
            Welcome back, {user.email}!
          </p>
        )}
        <p className="text-sm text-gray-600 mb-8">
          This is where you will view and manage your delivery jobs.
        </p>
        <button
          onClick={handleLogout}
          className="w-full sm:w-auto px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );

  // --- New Profile and Service Components ---

  const UserProfilePage = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const fetchProfile = async () => {
        try {
          const response = await fetch('/api/profile/', {
            headers: {
              'Authorization': `Token ${user.token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            setProfile(data);
          } else {
            setError('Failed to fetch profile.');
          }
        } catch (err) {
          setError('An error occurred while fetching your profile.');
        } finally {
          setLoading(false);
        }
      };
      if (user && user.token) {
        fetchProfile();
      }
    }, [user]);

    if (loading) return <div className="text-center mt-20">Loading profile...</div>;
    if (error) return <div className="text-center mt-20 text-red-500">Error: {error}</div>;

    return (
      <div className="flex flex-col items-center justify-start h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
        <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-2xl">
          <h2 className="text-4xl font-extrabold text-blue-600 mb-6">My Profile</h2>
          {profile && (
            <div className="space-y-4 text-left">
              <div className="bg-gray-100 p-4 rounded-md">
                <p className="text-sm font-medium text-gray-500">Username:</p>
                <p className="text-lg font-semibold">{user.email}</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-md">
                <p className="text-sm font-medium text-gray-500">Phone Number:</p>
                <p className="text-lg font-semibold">{profile.phone_number || 'Not provided'}</p>
              </div>
              <h3 className="text-2xl font-bold mt-8">Addresses</h3>
              {profile.addresses.length > 0 ? (
                <div className="space-y-2 mt-4">
                  {profile.addresses.map(address => (
                    <div key={address.id} className="bg-gray-200 p-4 rounded-md">
                      <p>{address.street_address}</p>
                      <p>{address.city}, {address.state} - {address.pincode}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No addresses saved.</p>
              )}
            </div>
          )}
          <button
            onClick={() => dispatch({ type: 'GO_TO_DASHBOARD' })}
            className="mt-8 w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  };

  const BrowseServicesPage = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const fetchServices = async () => {
        try {
          const response = await fetch('/api/services/', {
            headers: {
              'Authorization': `Token ${user.token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            setServices(data);
          } else {
            setError('Failed to fetch services.');
          }
        } catch (err) {
          setError('An error occurred while fetching services.');
        } finally {
          setLoading(false);
        }
      };
      if (user && user.token) {
        fetchServices();
      }
    }, [user]);

    if (loading) return <div className="text-center mt-20">Loading services...</div>;
    if (error) return <div className="text-center mt-20 text-red-500">Error: {error}</div>;

    return (
      <div className="flex flex-col items-center justify-start h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
        <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-4xl">
          <h2 className="text-4xl font-extrabold text-green-600 mb-6">Browse Services</h2>
          {services.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <div key={service.id} className="bg-gray-100 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                  <p className="text-lg font-semibold text-blue-600 mt-2">₹{service.fixed_price}</p>
                  <p className="text-xs text-gray-500 mt-1">Provided by: {service.provider_name}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No services are available at the moment.</p>
          )}
          <button
            onClick={() => dispatch({ type: 'GO_TO_DASHBOARD' })}
            className="mt-8 w-full py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  };

  // Render the current page based on the state.
  const renderPage = () => {
    if (isAuthenticated) {
      if (user && user.role === 'user') {
        switch (currentPage) {
          case pages.USER_PROFILE:
            return <UserProfilePage />;
          case pages.BROWSE_SERVICES:
            return <BrowseServicesPage />;
          default:
            return <UserDashboard />;
        }
      }
      if (user && user.role === 'provider') {
        return <ProviderDashboard />;
      }
      if (user && user.role === 'delivery') {
        return <DeliveryExecutiveDashboard />;
      }
    }

    switch (currentPage) {
      case pages.LOGIN:
        return <LoginPage />;
      case pages.REGISTER_CHOICE:
        return <RegistrationChoicePage />;
      case pages.REGISTER_USER:
        return <UserRegistrationForm />;
      case pages.REGISTER_PROVIDER:
        return <ProviderRegistrationForm />;
      case pages.REGISTER_DELIVERY:
        return <DeliveryExecutiveRegistrationForm />;
      case pages.LANDING:
      default:
        return <LandingPage />;
    }
  };

  return renderPage();
}
