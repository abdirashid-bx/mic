import React, { useEffect, useState } from 'react';
import get from '../auth/login';

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // const getusers = async () => {
    //   try {
    //     const getuser = await get();
    //     setUsers(getuser);  
    //   } catch (error) {
    //     console.log(error);
    //   }
    // };

    // getusers();
    fetch("https://jsonplaceholder.typicode.com/users").then((res) => res.json()).then((data)=> setUsers(data.slice(0,8)))
  }, []);

  return (

    <div style={styles.container}>
      <h2 style={styles.title}>Users Dashboard</h2>

      <div style={styles.grid}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <h3 style={styles.name}>{user.name}</h3>
            <p style={styles.text}><strong>Username:</strong> {user.username}</p>
            <p style={styles.text}><strong>Email:</strong> {user.email}</p>
            <p style={styles.text}><strong>City:</strong> {user.address.city}</p>
            

          </div>
        ))}
      </div>
    </div>
  );
}

 
const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f4f6f8',
    minHeight: '100vh',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  name: {
    marginBottom: '10px',
    color: '#333',
  },
  text: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '5px',
  },
};