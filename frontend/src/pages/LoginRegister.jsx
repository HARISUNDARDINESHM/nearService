import { useState, useEffect } from "react";
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaBriefcase, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

const LoginRegister = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // 'login' or 'register'
    const [activeTab, setActiveTab] = useState(location.pathname === '/register' ? 'register' : 'login');

    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [role, setRole] = useState('customer'); // Default to customer for registration

    // Unified Register State
    const [regData, setRegData] = useState({
        name: '', phone: '', email: '', password: '', city: '', area: '', service_id: '', experience: ''
    });

    const [services, setServices] = useState([]);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        // Sync tab with URL
        setActiveTab(location.pathname === '/register' ? 'register' : 'login');
    }, [location.pathname]);

    useEffect(() => {
        if (activeTab === 'register' && role === 'provider') {
            axios.get('http://localhost:5000/api/services/categories')
                .then(res => setServices(res.data))
                .catch(err => console.error(err));
        }
    }, [activeTab, role]);

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', loginData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            if (res.data.user.role === 'provider') {
                window.location.href = '/provider-dashboard';
            } else {
                window.location.href = '/';
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Invalid Credentials. Please try again.' });
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        const url = role === 'customer'
            ? 'http://localhost:5000/api/auth/register/customer'
            : 'http://localhost:5000/api/auth/register/provider';

        try {
            await axios.post(url, regData);
            setMessage({ type: 'success', text: 'Registration Successful! Redirecting...' });
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.error || 'Registration Failed' });
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>NearService</h2>
                    <p>Your local service solution</p>
                </div>

                <div className="auth-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
                        onClick={() => navigate('/login')}
                    >
                        Sign In
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
                        onClick={() => navigate('/register')}
                    >
                        Sign Up
                    </button>
                </div>

                <div className="auth-body">
                    {message && <div className={`message ${message.type}`}>{message.text}</div>}

                    {activeTab === 'login' ? (
                        <form onSubmit={handleLoginSubmit} className="fade-in">
                            <div className="input-group">
                                <FaEnvelope className="icon" />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    required
                                    value={loginData.email}
                                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                />
                            </div>
                            <div className="input-group">
                                <FaLock className="icon" />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    required
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="btn primary-btn"><FaSignInAlt /> Login</button>
                        </form>
                    ) : (
                        <div className="fade-in">
                            <div className="role-selector">
                                <label className={`role-option ${role === 'customer' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="customer"
                                        checked={role === 'customer'}
                                        onChange={() => setRole('customer')}
                                    />
                                    Customer
                                </label>
                                <label className={`role-option ${role === 'provider' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="provider"
                                        checked={role === 'provider'}
                                        onChange={() => setRole('provider')}
                                    />
                                    Provider
                                </label>
                            </div>

                            <form onSubmit={handleRegisterSubmit}>
                                <div className="input-group">
                                    <FaUser className="icon" />
                                    <input type="text" placeholder="Full Name" required onChange={(e) => setRegData({ ...regData, name: e.target.value })} />
                                </div>
                                <div className="input-group">
                                    <FaPhone className="icon" />
                                    <input type="text" placeholder="Phone Number" required onChange={(e) => setRegData({ ...regData, phone: e.target.value })} />
                                </div>
                                <div className="input-group">
                                    <FaEnvelope className="icon" />
                                    <input type="email" placeholder="Email Address" required onChange={(e) => setRegData({ ...regData, email: e.target.value })} />
                                </div>
                                <div className="input-group">
                                    <FaLock className="icon" />
                                    <input type="password" placeholder="Password" required onChange={(e) => setRegData({ ...regData, password: e.target.value })} />
                                </div>
                                <div className="row">
                                    <div className="input-group half">
                                        <FaCity className="icon" />
                                        <input type="text" placeholder="City" required onChange={(e) => setRegData({ ...regData, city: e.target.value })} />
                                    </div>
                                    <div className="input-group half">
                                        <FaMapMarkerAlt className="icon" />
                                        <input type="text" placeholder="Area" required onChange={(e) => setRegData({ ...regData, area: e.target.value })} />
                                    </div>
                                </div>

                                {role === 'provider' && (
                                    <>
                                        <div className="input-group">
                                            <FaBriefcase className="icon" />
                                            <select required onChange={(e) => setRegData({ ...regData, service_id: e.target.value })}>
                                                <option value="">Select Service</option>
                                                {services.map(s => <option key={s.service_id} value={s.service_id}>{s.service_name}</option>)}
                                            </select>
                                        </div>
                                        <div className="input-group">
                                            <FaBriefcase className="icon" />
                                            <input type="number" placeholder="Experience (Years)" required onChange={(e) => setRegData({ ...regData, experience: e.target.value })} />
                                        </div>
                                    </>
                                )}
                                <button type="submit" className="btn primary-btn"><FaUserPlus /> Register</button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LoginRegister;
