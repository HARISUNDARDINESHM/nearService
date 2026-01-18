const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');

router.get('/categories', serviceController.getAllServices);
router.get('/search', serviceController.searchProviders);
router.get('/provider/:id', serviceController.getProviderById);

module.exports = router;
