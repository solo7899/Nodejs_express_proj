import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Register from './components/Register';
import TodoList from './components/TodoList';
import LanguageSwitcher from './components/LanguageSwitcher';

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <>
      <LanguageSwitcher />
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/todos" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/todos" replace /> : <Register />} />
        <Route
          path="/todos"
          element={
            <ProtectedRoute>
              <TodoList />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/todos" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
