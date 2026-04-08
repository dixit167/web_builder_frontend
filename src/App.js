import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import CreateShopPage from './pages/CreateShopPage';
import PreviewPage from './pages/PreviewPage';
import PublicShopPage from './pages/PublicShopPage';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <Router>
        <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
          <div className="container">
            <Link className="navbar-brand fw-bold text-primary" to="/">
              Local Shop Mini
            </Link>
          </div>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<CreateShopPage />} />
            <Route path="/preview" element={<PreviewPage />} />
            <Route path="/shop/:id" element={<PublicShopPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
