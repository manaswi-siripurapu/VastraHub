import React from 'react';
import ErrorMessage from '../common/ErrorMessage';

const UserRegistrationForm = ({ handleRegistration, registrationError, dispatch, pages }) => (
  <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
    <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
      <h2 className="text-3xl font-extrabold text-blue-600 mb-6 text-center">User Registration</h2>
      {registrationError && <ErrorMessage message={registrationError} />}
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

export default UserRegistrationForm;