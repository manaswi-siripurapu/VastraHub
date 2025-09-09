import React from 'react';
import Button from '../common/Button';

const UserDashboard = ({ user, handleLogout, dispatch, pages }) => (
  <div className="flex flex-col items-center justify-start h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
    <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-2xl">
      <h2 className="text-4xl font-extrabold text-blue-600 mb-4">
        User Dashboard
      </h2>
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center mb-8">
        <Button onClick={() => dispatch({ type: 'GO_TO_USER_PROFILE' })} className="bg-blue-600 text-white hover:bg-blue-700">
          My Profile
        </Button>
        <Button onClick={() => dispatch({ type: 'GO_TO_BROWSE_SERVICES' })} className="bg-green-600 text-white hover:bg-green-700">
          Browse Services
        </Button>
      </div>
      <Button onClick={handleLogout} className="w-full sm:w-auto px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700">
        Logout
      </Button>
    </div>
  </div>
);

export default UserDashboard;