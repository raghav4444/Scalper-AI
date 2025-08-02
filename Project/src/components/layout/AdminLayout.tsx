import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Gamepad2, BarChart3, Users, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../lib/utils';

const AdminLayout = () => {
  const location = useLocation();
  const { signOut } = useAuth();
  
  const navigation = [
    { name: 'Dashboard', icon: BarChart3, path: '/admin' },
    { name: 'Games', icon: Gamepad2, path: '/admin/games' },
    { name: 'Users', icon: Users, path: '/admin/users' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-gray-800 border-r border-gray-700">
          <div className="flex items-center flex-shrink-0 px-4">
            <Link to="/" className="text-xl font-bold text-white">
              <span className="text-primary-500">Ace</span>Games Admin
            </Link>
          </div>
          <div className="mt-8 flex flex-col flex-1">
            <nav className="flex-1 px-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    isActive(item.path)
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md'
                  )}
                >
                  <item.icon
                    className={cn(
                      isActive(item.path)
                        ? 'text-primary-500'
                        : 'text-gray-400 group-hover:text-gray-300',
                      'mr-3 flex-shrink-0 h-6 w-6'
                    )}
                  />
                  {item.name}
                </Link>
              ))}
            </nav>
            
            <div className="p-2 mt-auto mb-4">
              <Link to="/" className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white">
                <span>View Site</span>
              </Link>
              <button
                onClick={signOut}
                className="w-full flex items-center px-2 py-2 mt-2 text-sm font-medium rounded-md text-red-400 hover:bg-gray-700 hover:text-red-300"
              >
                <LogOut className="mr-3 flex-shrink-0 h-6 w-6" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-10 bg-gray-800 border-b border-gray-700">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link to="/admin" className="text-xl font-bold text-white">
            <span className="text-primary-500">Ace</span>Admin
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-300 hover:text-white">
              <span>View Site</span>
            </Link>
          </div>
        </div>
        
        {/* Mobile navigation */}
        <div className="px-2 pt-2 pb-3 space-x-1 flex overflow-x-auto">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                isActive(item.path)
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                'flex whitespace-nowrap items-center px-3 py-2 text-sm font-medium rounded-md'
              )}
            >
              <item.icon
                className={cn(
                  isActive(item.path)
                    ? 'text-primary-500'
                    : 'text-gray-400',
                  'mr-2 flex-shrink-0 h-5 w-5'
                )}
              />
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none pt-16 md:pt-0">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;