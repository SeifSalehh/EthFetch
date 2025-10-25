
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import TransactionDetails from './pages/TransactionDetails';
import Navbar from './components/Navbar';


function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transaction/:id" element={<TransactionDetails />} />
      </Routes>
    </div>
  );
}

export default App;
