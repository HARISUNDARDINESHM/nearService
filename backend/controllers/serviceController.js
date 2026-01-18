const db = require('../config/db');

// Get all service categories
exports.getAllServices = async (req, res) => {
    try {
        const [services] = await db.execute('SELECT * FROM service_details');
        res.json(services);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Search providers by location and service
exports.searchProviders = async (req, res) => {
    const { city, area, service_id } = req.query;
    try {
        let query = 'SELECT * FROM provider WHERE verified = TRUE';
        const params = [];

        if (city) {
            query += ' AND city = ?';
            params.push(city);
        }
        if (area) {
            query += ' AND area = ?';
            params.push(area);
        }
        if (service_id) {
            query += ' AND service_id = ?';
            params.push(service_id);
        }

        const [providers] = await db.execute(query, params);
        res.json(providers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Single Provider Details
exports.getProviderById = async (req, res) => {
    const id = req.params.id;
    try {
        const [providers] = await db.execute(
            `SELECT p.*, s.service_name 
             FROM provider p 
             JOIN service_details s ON p.service_id = s.service_id 
             WHERE p.provider_id = ?`,
            [id]
        );
        if (providers.length === 0) return res.status(404).json({ message: 'Provider not found' });
        res.json(providers[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
