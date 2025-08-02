import React from 'react'
import { useAuth } from '../Component/AuthProvider'
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const {user,logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout =()=>{
        logout();
        navigate('/login')
    }
  return (
    <div>
      <h2>Welcome {user.username}!</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard
