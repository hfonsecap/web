import { Link } from 'react-router-dom';

const SensorsTable = ({ sensors }) => {
    return (
        <div className="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>ID Sensor</th>
                        <th>Parámetro</th>
                        <th>Unidad</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {sensors?.map((sensor) => (
                        <tr key={sensor.id}>
                            <td>{sensor.id}</td>
                            <td>{sensor.parameter?.name}</td>
                            <td>{sensor.parameter?.units}</td>
                            <td>
                                <Link to={`/sensors/${sensor.id}/measurements`}>Ver Mediciones</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default SensorsTable;