import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import PromoBanner from './components/PromoBanner';
import ProjectKits from './pages/ProjectKits';
import CustomProjects from './pages/CustomProjects';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PromoBanner />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projectkits" element={<ProjectKits />} />
          <Route path="/custom-projects" element={<CustomProjects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/adminpannel" element={<AdminLogin />} />
          <Route
            path="/adminpannel/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
