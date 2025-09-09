import React from 'react';

const RegistrationChoicePage = ({ dispatch, pages }) => (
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

export default RegistrationChoicePage;