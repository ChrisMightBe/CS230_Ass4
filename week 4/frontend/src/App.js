import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Therapists from './components/Therapists';
import Clients from './components/Clients';
import Sessions from './components/Sessions';

function App() {
  return (
    <Router>
      <div>
        <nav>
        <button>
            <Link to="/therapists">Therapists</Link>
          </button>
          <button>
            <Link to="/clients">Clients</Link>
          </button>
          <button>
            <Link to="/sessions">Sessions</Link>
          </button>
        </nav>
        <Routes>
          <Route path="/therapists" element={<Therapists />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/" element={<h1>Welcome to the Therapy Management System</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
