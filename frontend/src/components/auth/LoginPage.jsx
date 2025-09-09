import React from 'react';

const LoginPage = ({ handleLogin, loginError, dispatch, pages }) => (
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

export default LoginPage;