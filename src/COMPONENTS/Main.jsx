import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Main = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from API
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
        setLoading(false);
      });
  }, []); // Empty dependency array means run once on mount

  return (
    <main>
      <div className="bg-blue-300/10 block text-lg font-bold text-center py-2">
        Welcome User
      </div>

      <section id="system-users" className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-semibold mb-4 text-center">System Users</h2>
        
        {loading ? (
          <div className="text-center py-4">Loading users...</div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">id</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">name</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">username</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">email</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-600">
                {listOfUser.map(user => (
                  <tr key={user.id}>
                    <td className="px-4 py-2">{user.id}</td>
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.username}</td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};

export default Main;