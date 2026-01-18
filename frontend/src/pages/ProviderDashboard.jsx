import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProviderDashboard = () => {
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user || user.role !== 'provider') {
            navigate('/login');
            return;
        }

        axios.get(`http://localhost:5000/api/requests/provider/${user.id}`)
            .then(res => setRequests(res.data))
            .catch(err => console.error(err));
    }, [user, navigate]);

    const updateStatus = (id, status, reason = null) => {
        axios.put(`http://localhost:5000/api/requests/${id}/status`, { status, rejection_reason: reason })
            .then(() => {
                alert('Status Updated');
                setRequests(requests.map(r => r.request_id === id ? { ...r, status, rejection_reason: reason } : r));
            })
            .catch(err => console.error(err));
    };

    return (
        <div>
            <h2>Provider Dashboard - Welcome {user?.name}</h2>
            <div className="card" style={{ marginBottom: '20px', background: '#e9ecef' }}>
                <h3>My Profile</h3>
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Service:</strong> {user?.service_id} (Exp: {user?.experience} years)</p>
                <p><strong>Location:</strong> {user?.area}, {user?.city}</p>
            </div>
            <div className="card">
                <h3>Incoming Service Requests</h3>
                {requests.length === 0 ? <p>No requests yet.</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ background: '#eee', textAlign: 'left' }}>
                                <th style={{ padding: '10px' }}>Customer</th>
                                <th style={{ padding: '10px' }}>Phone</th>
                                <th style={{ padding: '10px' }}>Requested Date</th>
                                <th style={{ padding: '10px' }}>Problem</th>
                                <th style={{ padding: '10px' }}>Status</th>
                                <th style={{ padding: '10px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map(r => (
                                <tr key={r.request_id} style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '10px' }}>{r.customer_name}</td>
                                    <td style={{ padding: '10px' }}>{r.customer_phone}</td>
                                    <td style={{ padding: '10px' }}>{r.requested_date ? new Date(r.requested_date).toLocaleDateString() : 'ASAP'}</td>
                                    <td style={{ padding: '10px' }}>{r.description}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            padding: '5px 10px', borderRadius: '5px', color: 'white',
                                            background: r.status === 'Pending' ? '#ffc107' :
                                                r.status === 'Accepted' ? '#17a2b8' :
                                                    r.status === 'Completed' ? '#28a745' : '#dc3545'
                                        }}>{r.status}</span>
                                        {r.status === 'Rejected' && r.rejection_reason && (
                                            <div style={{ fontSize: '0.8rem', color: '#dc3545', marginTop: '5px' }}>Reason: {r.rejection_reason}</div>
                                        )}
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        {r.status === 'Pending' && (
                                            <>
                                                <button className="btn" style={{ background: '#28a745', marginRight: '5px' }} onClick={() => updateStatus(r.request_id, 'Accepted')}>Accept</button>
                                                <button
                                                    className="btn"
                                                    style={{ background: '#dc3545' }}
                                                    onClick={() => {
                                                        const reason = prompt("Enter rejection reason:");
                                                        if (reason) updateStatus(r.request_id, 'Rejected', reason);
                                                    }}
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {r.status === 'Accepted' && (
                                            <button className="btn" style={{ background: '#007bff' }} onClick={() => updateStatus(r.request_id, 'Completed')}>Mark Completed</button>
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

export default ProviderDashboard;
