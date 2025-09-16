import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (

      <div>
        {user ? <div>Hi {user.full_name}</div> : <div>Loading...</div>}
        <button onClick={handleLogout}>Logout</button>
      </div>
  );
};

export default Home;