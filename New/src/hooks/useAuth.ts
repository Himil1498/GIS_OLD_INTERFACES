  import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setLoading, loginSuccess, logout, clearLoading } from '../store/slices/authSlice';
import { useEffect } from 'react';
import { getDefaultPermissions, getDefaultRestrictions } from '../utils/permissionsHelper';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user, loading } = useSelector((state: RootState) => state.auth);

  // Initialize auth state - ensure loading is false on startup
  useEffect(() => {
    dispatch(clearLoading());
  }, [dispatch]);

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch(setLoading(true));

    // Mock authentication
    setTimeout(() => {
      if (email === 'admin@opticonnect.com' && password === 'password') {
        dispatch(loginSuccess({
          id: '1',
          username: 'admin',
          email: 'admin@opticonnect.com',
          name: 'Admin User',
          role: 'admin',
          permissions: getDefaultPermissions('admin'),
          assignedStates: [], // Admin has access to all states
          status: 'active',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          restrictions: getDefaultRestrictions()
        }));
      } else if (email === 'manager@opticonnect.com' && password === 'password') {
        dispatch(loginSuccess({
          id: '2',
          username: 'manager01',
          email: 'manager@opticonnect.com',
          name: 'Regional Manager',
          role: 'manager',
          permissions: getDefaultPermissions('manager'),
          assignedStates: ['Maharashtra', 'Gujarat'], // Manager has regional access
          department: 'Operations',
          phoneNumber: '+91-98765-43210',
          status: 'active',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          restrictions: getDefaultRestrictions()
        }));
      } else if (email === 'tech@opticonnect.com' && password === 'password') {
        dispatch(loginSuccess({
          id: '3',
          username: 'tech01',
          email: 'tech@opticonnect.com',
          name: 'Field Technician',
          role: 'technician',
          permissions: getDefaultPermissions('technician'),
          assignedStates: ['Maharashtra'], // Technician has field access
          department: 'Engineering',
          phoneNumber: '+91-98765-43212',
          status: 'active',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          restrictions: getDefaultRestrictions()
        }));
      } else if (email === 'user@opticonnect.com' && password === 'password') {
        dispatch(loginSuccess({
          id: '4',
          username: 'user01',
          email: 'user@opticonnect.com',
          name: 'Regular User',
          role: 'viewer',
          permissions: getDefaultPermissions('viewer'),
          assignedStates: ['Maharashtra', 'Gujarat', 'Rajasthan'], // User has limited access
          status: 'active',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          restrictions: getDefaultRestrictions()
        }));
      } else {
        dispatch(clearLoading());
      }
    }, 1000);

    return true;
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    isAuthenticated,
    user,
    loading,
    login,
    logout: handleLogout,
  };
};