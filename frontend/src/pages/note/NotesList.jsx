import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetNotesQuery } from '../../redux/api/notes';

function NotesList() {
  const { data: notes, isLoading, error } = useGetNotesQuery();
  const navigate= useNavigate()
  if (isLoading) return <p>Loading notes...</p>;
  if (error) return <p>Error loading notes: {error.message || 'Something went wrong'}</p>;
  
  return (
    <div>
      <h2 className='flex justify-center text-blue-600 text-2xl'>Notes List</h2>
      {notes && notes.length === 0 ? (
        <p>No notes found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ backgroundColor: 'teal', textAlign: 'left' }}>
              <th>Title</th>
              <th>Owner</th>
              <th>Description</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {notes?.map((note) => (
              <tr key={note._id} style={{ borderBottom: '1px solid #ccc' }}>
                <td>{note.name}</td>
                <td>{note.User}</td>
                <td>{note.description}</td>               
                <td>{note.finished ? '✅' : '❌'}</td>
                <td>
                  {new Date(note.createdAt).toLocaleDateString()}
                </td>
                <td><button onClick={() => navigate(`/notes/${note._id}`)}>
                    edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default NotesList;
