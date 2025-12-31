import { Link } from 'react-router-dom';
import './navbar.css';  // Import the CSS file
import CompanyBrand from './CompanyBrand';

const Navbar = ({ visualize_logo = true }) => {
    return (
        <>
            <nav className="navbar">
                <div className="navbar-container">
                    <Link to="/" className="navbar-brand">Alna Hub</Link>
                </div>
            </nav>

            <CompanyBrand visualized={visualize_logo}/>
        </>
    );
}

export default Navbar;
