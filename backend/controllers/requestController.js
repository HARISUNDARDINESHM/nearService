const db = require('../config/db');

// Create Service Request
exports.createRequest = async (req, res) => {
    const { customer_id, provider_id, service_id, city, area, description, requested_date } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO service_request (customer_id, provider_id, service_id, city, area, description, requested_date) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [customer_id, provider_id, service_id, city, area, description, requested_date]
        );
        res.status(201).json({ message: 'Service request sent successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Requests for Customer
exports.getRequestsByCustomer = async (req, res) => {
    const { id } = req.params;
    try {
        const [requests] = await db.execute(
            `SELECT r.*, p.name as provider_name, s.service_name 
             FROM service_request r 
             JOIN provider p ON r.provider_id = p.provider_id 
             JOIN service_details s ON r.service_id = s.service_id 
             WHERE r.customer_id = ? ORDER BY r.request_date DESC`,
            [id]
        );
        res.json(requests);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Requests for Provider
exports.getRequestsByProvider = async (req, res) => {
    const { id } = req.params;
    try {
        const [requests] = await db.execute(
            `SELECT r.*, c.name as customer_name, c.phone as customer_phone 
             FROM service_request r 
             JOIN customer c ON r.customer_id = c.customer_id 
             WHERE r.provider_id = ? ORDER BY r.request_date DESC`,
            [id]
        );
        res.json(requests);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update Request Status
exports.updateRequestStatus = async (req, res) => {
    const { id } = req.params;
    const { status, rejection_reason } = req.body;
    try {
        if (status === 'Rejected') {
            await db.execute('UPDATE service_request SET status = ?, rejection_reason = ? WHERE request_id = ?', [status, rejection_reason, id]);
        } else {
            await db.execute('UPDATE service_request SET status = ? WHERE request_id = ?', [status, id]);
        }
        res.json({ message: 'Request status updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
