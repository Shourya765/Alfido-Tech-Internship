import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import NewTask from './pages/NewTask';
import EditTask from './pages/EditTask';
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/tasks/new" element={<NewTask />} />
          <Route path="/tasks/:id/edit" element={<EditTask />} />
        </Route>
        <Route path="*" element={<p className="center">404 - Page not found</p>} />
      </Routes>
    </>
  );
}
