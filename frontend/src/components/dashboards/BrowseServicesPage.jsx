import React, { useState, useEffect } from 'react';

const BrowseServicesPage = ({ user, handleLogout, dispatch, pages }) => {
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

export default BrowseServicesPage;