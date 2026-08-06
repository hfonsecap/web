import { Link } from 'react-router-dom';

const LocationsTable = ({ locations }) => {
    return (
        <div className="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>ESTACIÓN</th>
                        <th>PAÍS</th>
                        <th>SENSORES</th>
                        <th>ACCIÓN</th>
                    </tr>
                </thead>
                <tbody>
                    {locations.map((loc) => (
                        <tr key={loc.id}>
                            <td>{loc.id}</td>
                            <td>{loc.name}</td>
                            <td>{loc.country?.name || 'Ecuador'}</td>
                            <td>{loc.sensors?.length || 0}</td>
                            <td>
                                <Link to={`/locations/${loc.id}/sensors`} className="btn-ver">
                                    Ver Sensores
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LocationsTable;