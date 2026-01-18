const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

router.post('/', requestController.createRequest);
router.get('/customer/:id', requestController.getRequestsByCustomer);
router.get('/provider/:id', requestController.getRequestsByProvider);
router.put('/:id/status', requestController.updateRequestStatus);

module.exports = router;
