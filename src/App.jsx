import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import NearbyPage from './pages/NearbyPage.jsx';
import AddSpacePage from './pages/AddSpacePage.jsx';
import BookingsPage from './pages/BookingsPage.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300">
          <Navbar />
          <main className="px-4 sm:px-6 lg:px-8 py-6">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/nearby" element={<NearbyPage />} />
              <Route path="/add-space" element={<AddSpacePage />} />
              <Route path="/bookings" element={<BookingsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
