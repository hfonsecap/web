const MeasurementsTable = ({ measurements }) => {
    return (
        <div className="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Valor</th>
                        <th>Unidad</th>
                        <th>Fecha de medición</th>
                    </tr>
                </thead>
                <tbody>
                    {measurements?.map((measure, index) => (
                        <tr key={index}>
                            <td>{measure.value}</td>
                            <td>{measure.parameter?.units}</td>
                            <td>{new Date(measure.period?.datetimeTo.utc).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default MeasurementsTable;