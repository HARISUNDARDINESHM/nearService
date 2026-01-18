import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaStar, FaBriefcase, FaUserCheck, FaArrowLeft } from 'react-icons/fa';

const ProviderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [provider, setProvider] = useState(null);
    const [loading, setLoading] = useState(true);
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');

    useEffect(() => {
        axios.get(`http://localhost:5000/api/services/provider/${id}`)
            .then(res => {
                setProvider(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleRequest = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'customer') {
            alert('Please login as a customer to request service');
            navigate('/login');
            return;
        }

        if (!description || !date) {
            alert('Please enter both a description and a preferred date');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/requests', {
                customer_id: user.id,
                provider_id: provider.provider_id,
                service_id: provider.service_id,
                city: provider.city,
                area: provider.area,
                description,
                requested_date: date
            });
            alert('Service Request Sent Successfully!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Failed to send request');
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
    if (!provider) return <div style={{ textAlign: 'center', padding: '50px' }}>Provider not found</div>;

    return (
        <div style={{ padding: '20px' }}>
            <button
                onClick={() => navigate('/')}
                className="btn"
                style={{ background: 'transparent', color: '#6a11cb', marginBottom: '20px', padding: '10px 0', border: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
                <FaArrowLeft /> Back to Home
            </button>

            <div style={{
                background: 'white',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <div style={{
                    background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
                    padding: '40px',
                    color: 'white',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%', background: 'white', color: '#6a11cb',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', margin: '0 auto 20px'
                    }}>
                        {provider.name.charAt(0).toUpperCase()}
                    </div>
                    <h1 style={{ margin: 0 }}>{provider.name}</h1>
                    <p style={{ opacity: 0.9, marginTop: '5px' }}><FaBriefcase style={{ marginRight: '5px' }} /> {provider.service_name}</p>
                </div>

                <div style={{ padding: '40px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
                            <h4 style={{ color: '#555', marginBottom: '10px' }}><FaMapMarkerAlt /> Location</h4>
                            <p>{provider.area}, {provider.city}</p>
                        </div>
                        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
                            <h4 style={{ color: '#555', marginBottom: '10px' }}><FaStar /> Rating</h4>
                            <p>{provider.rating} / 5</p>
                        </div>
                        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
                            <h4 style={{ color: '#555', marginBottom: '10px' }}><FaBriefcase /> Experience</h4>
                            <p>{provider.experience} Years</p>
                        </div>
                        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
                            <h4 style={{ color: '#555', marginBottom: '10px' }}><FaUserCheck /> Verified</h4>
                            <p style={{ color: 'green', fontWeight: 'bold' }}>Yes</p>
                        </div>
                    </div>

                    <h3 style={{ borderBottom: '2px solid #f3f3f3', paddingBottom: '10px', marginBottom: '20px' }}>Contact Provider</h3>
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                        <a href={`tel:${provider.phone}`} className="btn" style={{ background: '#17a2b8', flex: 1, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <FaPhone /> Call Now
                        </a>
                        <a href={`https://wa.me/91${provider.phone}`} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: '#25D366', flex: 1, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <FaWhatsapp /> WhatsApp
                        </a>
                    </div>

                    <h3 style={{ borderBottom: '2px solid #f3f3f3', paddingBottom: '10px', marginBottom: '20px' }}>Request Service</h3>

                    <div className="form-group" style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Preferred Date</label>
                        <input
                            type="date"
                            className="form-control"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ddd' }}
                        />
                    </div>

                    <textarea
                        className="form-control"
                        rows="4"
                        placeholder="Describe your issue or requirement..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{ width: '100%', marginBottom: '15px', padding: '15px', borderRadius: '10px', border: '1px solid #ddd' }}
                    ></textarea>
                    <button
                        className="btn"
                        style={{ width: '100%', background: '#6a11cb', fontWeight: 'bold', padding: '15px' }}
                        onClick={handleRequest}
                    >
                        Send Service Request
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProviderDetails;
