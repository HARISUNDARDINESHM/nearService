const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register Customer
exports.registerCustomer = async (req, res) => {
    const { name, phone, email, password, city, area } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            'INSERT INTO customer (name, phone, email, password, city, area) VALUES (?, ?, ?, ?, ?, ?)',
            [name, phone, email, hashedPassword, city, area]
        );
        res.status(201).json({ message: 'Customer registered successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Register Provider
exports.registerProvider = async (req, res) => {
    const { name, phone, email, password, service_id, city, area, experience } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.execute(
            'INSERT INTO provider (name, phone, email, password, service_id, city, area, experience) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, phone, email, hashedPassword, service_id, city, area, experience]
        );
        res.status(201).json({ message: 'Provider registered successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Login
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Check Customer Table
        const [customers] = await db.execute('SELECT * FROM customer WHERE email = ?', [email]);
        if (customers.length > 0) {
            const customer = customers[0];
            const isMatch = await bcrypt.compare(password, customer.password);
            if (isMatch) {
                return res.json({
                    token: generateToken(customer.customer_id, 'customer'),
                    user: { id: customer.customer_id, name: customer.name, role: 'customer' }
                });
            }
        }

        // Check Provider Table
        const [providers] = await db.execute('SELECT * FROM provider WHERE email = ?', [email]);
        if (providers.length > 0) {
            const provider = providers[0];
            const isMatch = await bcrypt.compare(password, provider.password);
            if (isMatch) {
                return res.json({
                    token: generateToken(provider.provider_id, 'provider'),
                    user: {
                        id: provider.provider_id,
                        name: provider.name,
                        role: 'provider',
                        email: provider.email,
                        phone: provider.phone,
                        service_id: provider.service_id,
                        experience: provider.experience,
                        city: provider.city,
                        area: provider.area
                    }
                });
            }
        }

        res.status(401).json({ message: 'Invalid credentials' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
