import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaToolbox, FaPhone, FaWhatsapp, FaStar, FaSearch, FaFilter } from 'react-icons/fa';

const Home = () => {
    const [services, setServices] = useState([]);
    const [providers, setProviders] = useState([]);
    const [filteredProviders, setFilteredProviders] = useState([]);

    // Search Filters
    const [city, setCity] = useState('');
    const [area, setArea] = useState('');
    const [serviceId, setServiceId] = useState('');

    const [uniqueCities, setUniqueCities] = useState([]);
    const [uniqueAreas, setUniqueAreas] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        // Fetch Services
        axios.get('http://localhost:5000/api/services/categories')
            .then(res => setServices(res.data))
            .catch(err => console.error(err));

        // Fetch ALL providers initially
        axios.get('http://localhost:5000/api/services/search')
            .then(res => {
                setProviders(res.data);
                setFilteredProviders(res.data);

                // Extract unique locations for dropdowns
                const cities = [...new Set(res.data.map(p => p.city))];
                const areas = [...new Set(res.data.map(p => p.area))];
                setUniqueCities(cities);
                setUniqueAreas(areas);
            })
            .catch(err => console.error(err));
    }, []);

    // Filter Logic
    useEffect(() => {
        let result = providers;
        if (city) result = result.filter(p => p.city === city);
        if (area) result = result.filter(p => p.area === area);
        if (serviceId) result = result.filter(p => p.service_id == serviceId);
        setFilteredProviders(result);
    }, [city, area, serviceId, providers]);

    const handleCardClick = (id) => {
        navigate(`/provider/${id}`);
    };

    return (
        <div style={{ paddingBottom: '50px' }}>
            {/* Hero / Header Section */}
            <div className="hero-section" style={{
                background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
                color: 'white',
                padding: '40px 20px',
                borderRadius: '12px',
                marginBottom: '30px',
                textAlign: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Find Trusted Local Services</h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Electricians, Plumbers, Mechanics, and more at your doorstep.</p>
            </div>

            {/* Filter Section */}
            <div className="filter-card" style={{
                background: 'white',
                padding: '20px',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                marginBottom: '30px',
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
                alignItems: 'flex-end'
            }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#555' }}><FaToolbox /> Service</label>
                    <select
                        className="form-control"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        style={{ border: '1px solid #ddd', background: '#f9f9f9' }}
                    >
                        <option value="">All Services</option>
                        {services.map(s => (
                            <option key={s.service_id} value={s.service_id}>{s.service_name}</option>
                        ))}
                    </select>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#555' }}><FaMapMarkerAlt /> City</label>
                    <select
                        className="form-control"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{ border: '1px solid #ddd', background: '#f9f9f9' }}
                    >
                        <option value="">All Cities</option>
                        {uniqueCities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#555' }}><FaFilter /> Area</label>
                    <select
                        className="form-control"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        style={{ border: '1px solid #ddd', background: '#f9f9f9' }}
                    >
                        <option value="">All Areas</option>
                        {uniqueAreas.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                </div>
            </div>

            {/* Provider Grid */}
            <div className="provider-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '25px'
            }}>
                {filteredProviders.length > 0 ? (
                    filteredProviders.map(p => (
                        <div
                            key={p.provider_id}
                            className="provider-card"
                            onClick={() => handleCardClick(p.provider_id)}
                            style={{
                                background: 'white',
                                borderRadius: '15px',
                                padding: '0',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                overflow: 'hidden',
                                border: '1px solid #eee'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)';
                            }}
                        >
                            <div style={{ background: '#f4f7f6', padding: '20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{
                                    width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #6a11cb, #2575fc)',
                                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold'
                                }}>
                                    {p.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>{p.name}</h3>
                                    <span style={{ fontSize: '0.9rem', color: '#666' }}>{services.find(s => s.service_id === p.service_id)?.service_name}</span>
                                </div>
                            </div>

                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#555' }}>
                                    <FaMapMarkerAlt style={{ color: '#ff416c' }} />
                                    <span>{p.area}, {p.city}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', color: '#555' }}>
                                    <FaStar style={{ color: '#ffc107' }} />
                                    <span><strong>{p.rating}</strong> / 5 Rating</span>
                                </div>

                                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                    {/* Note: Clicking these stops propagation to prevent opening details if user just wants to call */}
                                    <button
                                        className="btn"
                                        style={{ flex: 1, background: '#eef1f5', color: '#333', fontSize: '0.9rem' }}
                                        onClick={(e) => { e.stopPropagation(); navigate(`/provider/${p.provider_id}`); }}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#777' }}>
                        <FaSearch style={{ fontSize: '3rem', marginBottom: '15px', opacity: 0.5 }} />
                        <h3>No providers found</h3>
                        <p>Try adjusting your search filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
