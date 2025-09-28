
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-slate-800 hover:text-blue-600 transition-colors">
            Shift Scheduler Pro
          </Link>
          <div className="flex items-center space-x-4">
            {location.pathname !== '/' && (
               <Link to="/" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                店舗一覧へ
               </Link>
            )}
            {isAuthenticated && (
              <button
                onClick={logout}
                className="px-3 py-1.5 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all"
              >
                ログアウト
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
