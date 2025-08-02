import React, { useState } from 'react'
import "../App.css"
import { useAuth } from '../Component/AuthProvider';
import { replace, useLocation, useNavigate } from 'react-router-dom';

function Login() {
    const [UserName,setUserName] = useState('');
    const [Password,setPassword] = useState('');
    const {login} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const form = location.state?.from?.pathname || "/dashboard";

    const handleSubmit=(e)=>{
       e.preventDefault();
       if(login(UserName,Password)){
         navigate(form, {replace: true})
       }else{
        alert("Invalid Credentials")
       }
    };
  return (
    <form onSubmit={handleSubmit}>
          <h2>LOGIN FORM:</h2>
        <label>UserName: </label>
        <input 
          type="text"
          placeholder='enter username'
          value={UserName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <br/>
        <label>Password: </label>
        <input
          type="password"
          placeholder='enter password'
          value={Password}
          onChange={(e) => setPassword(e.target.value)}

        />
        <br/>
        <button>Submit</button>

    </form>
       
    
  )
}

export default Login;
