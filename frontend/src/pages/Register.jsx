import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [role, setRole] = useState('customer');
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        name: '', phone: '', email: '', password: '', city: '', area: '', service_id: '', experience: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (role === 'provider') {
            axios.get('http://localhost:5000/api/services/categories')
                .then(res => setServices(res.data))
                .catch(err => console.error(err));
        }
    }, [role]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = role === 'customer'
            ? 'http://localhost:5000/api/auth/register/customer'
            : 'http://localhost:5000/api/auth/register/provider';

        try {
            await axios.post(url, formData);
            alert('Registration Successful. Please Login.');
            navigate('/login');
        } catch (error) {
            alert('Registration Failed: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto' }}>
            <div className="card">
                <h2 style={{ textAlign: 'center' }}>Register as {role === 'customer' ? 'Customer' : 'Service Provider'}</h2>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <button
                        className="btn"
                        style={{ background: role === 'customer' ? '#007bff' : '#ccc', marginRight: '10px' }}
                        onClick={() => setRole('customer')}
                    >Customer</button>
                    <button
                        className="btn"
                        style={{ background: role === 'provider' ? '#007bff' : '#ccc' }}
                        onClick={() => setRole('provider')}
                    >Provider</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" required onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Phone</label>
                        <input type="text" required onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>City</label>
                        <input type="text" required onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Area</label>
                        <input type="text" required onChange={(e) => setFormData({ ...formData, area: e.target.value })} />
                    </div>

                    {role === 'provider' && (
                        <>
                            <div className="form-group">
                                <label>Service Category</label>
                                <select required onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}>
                                    <option value="">Select Service</option>
                                    {services.map(s => <option key={s.service_id} value={s.service_id}>{s.service_name}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Experience (Years)</label>
                                <input type="number" required onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>Register</button>
                </form>
            </div>
        </div>
    );
};

export default Register;
