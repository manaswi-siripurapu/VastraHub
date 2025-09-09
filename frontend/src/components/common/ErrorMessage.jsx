import React from 'react';

const ErrorMessage = ({ message }) => (
  <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
    {message}
  </div>
);

export default ErrorMessage;