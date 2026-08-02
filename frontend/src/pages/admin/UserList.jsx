import React from 'react'
import { useGetUsersQuery } from '../../redux/api/users'
const UserList = () => {
    const { data: users, isLoading, error } = useGetUsersQuery();
    if (isLoading) return <p>Loading Users...</p>;
    if (error) return <p>Error loading Users: {error.message || 'Something went wrong'}</p>;
  return (
    <div>
      <h2 className='flex justify-center text-blue-600 text-2xl'>Users List</h2>
      {users && users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ backgroundColor: 'teal', textAlign: 'left' }}>
              <th>Username</th>
              <th>Email</th>
              <th>isAdmin</th>
              <th>Created At</th>
              <th>delete</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr key={user._id} style={{ borderBottom: '1px solid #ccc' }}>
                <td>{user.username}</td>
                <td>{user.email}</td>               
                <td>{user.isAdmin ? '✅' : '❌'}</td>
                <td>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td><button >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default UserList