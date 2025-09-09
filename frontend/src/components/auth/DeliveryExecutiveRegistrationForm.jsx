import React from 'react';
import ErrorMessage from '../common/ErrorMessage';

const DeliveryExecutiveRegistrationForm = ({ handleRegistration, registrationError, dispatch, pages }) => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-900 font-inter">
      <div className="p-8 bg-white rounded-lg shadow-xl max-w-sm w-full">
        <h2 className="text-3xl font-extrabold text-purple-600 mb-6 text-center">Delivery Executive Registration</h2>
        {registrationError && <ErrorMessage message={registrationError} />}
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

export default DeliveryExecutiveRegistrationForm;