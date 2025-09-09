import React from 'react';
import Button from '../common/Button';

const DeliveryExecutiveDashboard = ({ user, handleLogout }) => (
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
      <Button onClick={handleLogout} className="bg-red-600 text-white hover:bg-red-700">
        Logout
      </Button>
    </div>
  </div>
);

export default DeliveryExecutiveDashboard;