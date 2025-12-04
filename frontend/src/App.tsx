import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import React from 'react';
import { Toaster } from 'react-hot-toast'; // Import this
import Login from './pages/Login';
import BooksPage from './pages/BooksPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  return token ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      {/* Add Toaster here */}
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/books" 
          element={
            <ProtectedRoute>
              <BooksPage />
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<Navigate to="/books" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;