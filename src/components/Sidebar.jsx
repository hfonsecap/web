import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="logo-container">
                <h1 className="logo">AQ <span>OpenAQ</span></h1>
                <p>Panel ambiental</p>
            </div>
            <nav className="nav-menu">
                <Link to="/" className="nav-item">Inicio</Link>
                <Link to="/locations" className="nav-item">Estaciones</Link>
            </nav>
            <div className="sidebar-footer">
                <p>Aplicaciones Telemáticas</p>
                <p>UTEQ</p>
            </div>
        </div>
    );
};
export default Sidebar;