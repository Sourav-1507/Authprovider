import React from 'react'
import { useAuth } from './AuthProvider'
import { Outlet, useLocation } from 'react-router-dom';

function ProtectedRoute() {
    const user = useAuth();
    const location = useLocation();
  return  user? ( <Outlet /> ) : (<Navigate to="/login" state={{from: location}} replace />
  );
}

export default ProtectedRoute
