import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user || user.role !== 'customer') {
            navigate('/login');
            return;
        }

        axios.get(`http://localhost:5000/api/requests/customer/${user.id}`)
            .then(res => setRequests(res.data))
            .catch(err => console.error(err));
    }, [user, navigate]);

    return (
        <div>
            <h2>Customer Dashboard - Welcome {user?.name}</h2>
            <div className="card" style={{ marginBottom: '20px', background: '#e9ecef' }}>
                <h3>My Profile</h3>
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email} (Phone: {user?.phone})</p>
                <p><strong>Location:</strong> {user?.area}, {user?.city}</p>
            </div>
            <div className="card">
                <h3>My Service Requests</h3>
                {requests.length === 0 ? <p>No service requests found.</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ background: '#eee', textAlign: 'left' }}>
                                <th style={{ padding: '10px' }}>Provider</th>
                                <th style={{ padding: '10px' }}>Service</th>
                                <th style={{ padding: '10px' }}>Description</th>
                                <th style={{ padding: '10px' }}>Date</th>
                                <th style={{ padding: '10px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map(r => (
                                <tr key={r.request_id} style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '10px' }}>{r.provider_name}</td>
                                    <td style={{ padding: '10px' }}>{r.service_name}</td>
                                    <td style={{ padding: '10px' }}>{r.description}</td>
                                    <td style={{ padding: '10px' }}>{new Date(r.request_date).toLocaleDateString()}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            padding: '5px 10px', borderRadius: '5px', color: 'white',
                                            display: 'inline-block',
                                            background: r.status === 'Pending' ? '#ffc107' :
                                                r.status === 'Accepted' ? '#17a2b8' :
                                                    r.status === 'Completed' ? '#28a745' : '#dc3545'
                                        }}>{r.status}</span>
                                        {r.status === 'Rejected' && r.rejection_reason && (
                                            <div style={{ fontSize: '0.85rem', color: '#dc3545', marginTop: '5px' }}>
                                                <strong>Reason: </strong> {r.rejection_reason}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default CustomerDashboard;
