
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LocationsPage from './pages/LocationsPage';
import LocationSensorsPage from './pages/LocationSensorsPage';
import SensorMeasurementsPage from './pages/SensorMeasurementsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="dashboard-container">
        <Sidebar />
        <div className="main-content">
          <Header />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/locations/:locationId/sensors" element={<LocationSensorsPage />} />
              <Route path="/sensors/:sensorId/measurements" element={<SensorMeasurementsPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;