
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import StaffSettingsPage from './pages/StaffSettingsPage';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

const backgroundStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1,
  backgroundColor: '#e0f2fe', // A light sky blue, similar to Tailwind's sky-100
  backgroundImage: `
    linear-gradient(315deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
    linear-gradient(45deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px)
  `,
  backgroundSize: '24px 24px',
  maskImage: 'linear-gradient(to bottom, black 20%, transparent 50%)',
  WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 50%)',
};

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <div style={backgroundStyle} aria-hidden="true" />
        <div className="min-h-screen flex flex-col relative">
          <Header />
          <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/store/:storeId" element={<StorePage />} />
              <Route 
                path="/store/:storeId/settings" 
                element={
                  <ProtectedRoute>
                    <StaffSettingsPage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;