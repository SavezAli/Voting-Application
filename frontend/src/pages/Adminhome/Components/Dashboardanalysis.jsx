import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboardanalysis() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from the API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:3000/voteduser/votedusers');
        setUsers(response.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div className="text-center py-6 text-gray-200">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-400">{error}</div>;
  }

  return (
    <div className="container max-w-full mx-auto  bg-gray-900 text-gray-200 min-h-screen p-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold flex-1 text-center text-white">Voted Voters</h2>
        <Link to="/admin_dashboard">
          <button className="mt-8 mb-4 p-3 text-gray-900 font-medium rounded bg-blue-500 hover:bg-blue-600">
            Back to Home
          </button>
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="table-auto border-collapse w-full bg-gray-800 text-gray-300">
          <thead>
            <tr className="bg-gray-700 text-white">
              <th className="px-4 py-2 border text-center">Username</th>
              <th className="px-4 py-2 border text-center">Aadhar Card Number</th>
              <th className="px-4 py-2 border text-center">Passport Image</th>
              <th className="px-4 py-2 border text-center">Captured Photo</th>
              <th className="px-4 py-2 border text-center">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const formattedDateTime = new Date(user.timestamp).toLocaleString(); // Format the timestamp

              return (
                <tr key={user._id} className="hover:bg-gray-700">
                  <td className="px-4 py-2 border-b text-center">{user.username}</td>
                  <td className="px-4 py-2 border-b text-center">{user.aadharCardNumber}</td>
                  <td className="px-4 py-2 border-b text-center">
                    <img
                      src={`data:image/png;base64,${user.passportImage}`}
                      alt="User Passport"
                      className="w-24 h-32 object-cover border border-gray-500 rounded-md mx-auto"
                    />
                  </td>
                  <td className="px-4 py-2 border-b text-center">
                    <img
                      src={`${user.photo}`}
                      alt="User Photo"
                      className="w-24 h-32 object-cover border border-gray-500 rounded-md mx-auto"
                    />
                  </td>
                  <td className="px-4 py-2 border-b text-center">{formattedDateTime}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboardanalysis;
