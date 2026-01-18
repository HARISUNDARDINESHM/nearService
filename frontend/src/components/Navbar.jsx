import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login'; // Force reload to clear state
    };

    return (
        <nav style={styles.navbar}>
            <h1 style={styles.logo}><Link to="/">NearService</Link></h1>
            <ul style={styles.navLinks}>
                {user ? (
                    <>
                        {user.role === 'customer' && <li><Link to="/">Home</Link></li>}
                        <li>
                            <Link to={user.role === 'provider' ? '/provider-dashboard' : '/customer-dashboard'}>
                                Profile ({user.name})
                            </Link>
                        </li>
                        <li><button onClick={handleLogout} style={styles.logoutBtn}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/register">Register</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

const styles = {
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        background: '#fff',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#007bff'
    },
    navLinks: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        listStyle: 'none'
    },
    logoutBtn: {
        background: 'none',
        border: 'none',
        color: '#dc3545',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 'bold'
    }
};

export default Navbar;
