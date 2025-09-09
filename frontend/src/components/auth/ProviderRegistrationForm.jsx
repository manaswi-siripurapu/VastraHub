import React from 'react';
import ErrorMessage from '../common/ErrorMessage';

const ProviderRegistrationForm = ({ handleRegistration, registrationError, dispatch, pages }) => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-green-600 mb-6 text-center">Provider Registration</h2>
        {registrationError && <ErrorMessage message={registrationError} />}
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

export default ProviderRegistrationForm;