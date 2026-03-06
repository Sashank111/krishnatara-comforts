import { NavLink } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/logo.png';

const Header = () => {
    return (
        <nav className="navbar-custom">
            <div className="nav-inner">
                {/* Logo */}
                <NavLink to="/" className="logo-wrap">
                    <img
                        src={logo}
                        alt="Krishnatara Comforts"
                        className="nav-logo"
                    />
                </NavLink>

                {/* Navigation */}
                <div className="nav-links">
                    <NavLink to="/" end className="nav-item">
                        Home
                    </NavLink>

                    <NavLink to="/gallery" className="nav-item">
                        Gallery
                    </NavLink>

                    <NavLink to="/attractions" className="nav-item">
                        Attractions
                    </NavLink>

                    {/* CTA */}
                    <NavLink to="/contact" className="nav-cta">
                        Contact us
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Header;
