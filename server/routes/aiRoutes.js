const express = require('express');
const router = express.Router();
const { generateTripPreview, getSmartTransport } = require('../controllers/aiController');

router.post('/generate-preview', generateTripPreview);
router.post('/smart-transport', getSmartTransport);

module.exports = router;
