import React, { useState, useEffect } from 'react';
import Button from '../common/Button';
import AddAddressForm from './AddAddressForm';

const UserProfilePage = ({ user, dispatch, pages }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile/', {
        headers: {
          'Authorization': `Token ${user.token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
      } else {
        setError('Failed to fetch profile.');
      }
    } catch (err) {
      setError('An error occurred while fetching your profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.token) {
      fetchProfile();
    }
  }, [user]);

  const handleAddressAdded = () => {
    setIsAddingAddress(false);
    fetchProfile(); // Re-fetch the profile to show the new address
  };

  if (loading) return <div className="text-center mt-20">Loading profile...</div>;
  if (error) return <div className="text-center mt-20 text-red-500">Error: {error}</div>;

  return (
    <div className="flex flex-col items-center justify-start h-screen bg-gray-50 text-gray-900 font-inter p-4 sm:p-8">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-2xl">
        <h2 className="text-4xl font-extrabold text-blue-600 mb-6">My Profile</h2>
        {profile && (
          <div className="space-y-4 text-left">
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="text-sm font-medium text-gray-500">Username:</p>
              <p className="text-lg font-semibold">{profile.username}</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="text-sm font-medium text-gray-500">Phone Number:</p>
              <p className="text-lg font-semibold">{profile.phone_number || 'Not provided'}</p>
            </div>
            <h3 className="text-2xl font-bold mt-8">Addresses</h3>
            {profile.addresses && profile.addresses.length > 0 ? (
              <div className="space-y-2 mt-4">
                {profile.addresses.map(address => (
                  <div key={address.id} className="bg-gray-200 p-4 rounded-md">
                    <p>{address.street_address}</p>
                    <p>{address.city}, {address.state} - {address.pincode}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No addresses saved.</p>
            )}
            {!isAddingAddress && (
              <Button
                onClick={() => setIsAddingAddress(true)}
                className="mt-4 w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
              >
                Add New Address
              </Button>
            )}
            {isAddingAddress && <AddAddressForm user={user} onAddressAdded={handleAddressAdded} />}
          </div>
        )}
        <Button
          onClick={() => dispatch({ type: 'GO_TO_DASHBOARD' })}
          className="mt-8 w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default UserProfilePage;
