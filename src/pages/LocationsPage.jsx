
import { useEffect, useState } from 'react';
import { getLocations } from '../services/openaqApi';
import LocationsTable from '../components/LocationsTable';
import SummaryCards from '../components/SummaryCards';

const LocationsPage = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getLocations();
            setLocations(data);
            setLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div>
            <h2>Resumen de estaciones</h2>
            <p>Vista rápida de las estaciones más relevantes registradas.</p>
            {loading ? <p>Cargando datos...</p> : <LocationsTable locations={locations} />}
        </div>
    );
};

export default LocationsPage;