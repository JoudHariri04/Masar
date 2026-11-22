import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import MajorDetail from './pages/MajorDetail';
import Quiz from './pages/Quiz';
import Resources from './pages/Resources';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/majors" element={<Home />} />
              <Route path="/majors/:id" element={<MajorDetail />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<h1 className="page">404 - Page not found</h1>} />
            </Routes>
          </main>
          <footer>
            <p>Masar · مسار · CPIT-405</p>
          </footer>
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;
