import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/datacontext';
import ProtectedRoute from './components/protectedroute';
import LoginPage from './pages/loginpage';
import AdminDashboard from './pages/admindashboard';
import CustomerDashboard from './pages/customerdashboard';
function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
              <Route path="/customer" element={<CustomerDashboard />} />
            </Route>
          </Routes>
        </Router>


      </DataProvider>
    </AuthProvider>
  );
}
export default App;
