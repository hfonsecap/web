import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getLocationSensors } from '../services/openaqApi.js';
import SensorsTable from '../components/SensorsTable.jsx';

const LocationSensorsPage = () => {
    const { locationId } = useParams();
    const navigate = useNavigate();
    const [sensors, setSensors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSensors = async () => {
            const data = await getLocationSensors(locationId);
            setSensors(data);
            setLoading(false);
        };
        fetchSensors();
    }, [locationId]);

    return (
        <div>
            <h2>Sensores de la Ubicación: {locationId}</h2>
            <button onClick={() => navigate('/locations')} className="btn-back">
                Volver a Ubicaciones
            </button>
            <br /><br />
            {loading ? (
                <p>Cargando sensores, por favor espera...</p>
            ) : sensors.length > 0 ? (
                <SensorsTable sensors={sensors} />
            ) : (
                <p>Esta estación no tiene sensores registrados en OpenAQ.</p>
            )}
        </div>
    );
};

export default LocationSensorsPage;