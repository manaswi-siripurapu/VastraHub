import React from 'react';

const LandingPage = ({ dispatch, pages }) => (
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

export default LandingPage;