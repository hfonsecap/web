import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSensorMeasurements } from '../services/openaqApi.js';
import MeasurementsTable from '../components/MeasurementsTable.jsx';

const SensorMeasurementsPage = () => {
    const { sensorId } = useParams();
    const [measurements, setMeasurements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMeasurements = async () => {
            const data = await getSensorMeasurements(sensorId);
            setMeasurements(data);
            setLoading(false);
        };
        fetchMeasurements();
    }, [sensorId]);

    return (
        <div>
            <h2>Mediciones del Sensor: {sensorId}</h2>
            {/* Utiliza window.history para volver a la página de sensores dinámica */}
            <button onClick={() => window.history.back()} className="btn-back">Volver a Sensores</button>
            <br /><br />
            {loading ? <p>Cargando mediciones...</p> : <MeasurementsTable measurements={measurements} />}
        </div>
    );
};
export default SensorMeasurementsPage;