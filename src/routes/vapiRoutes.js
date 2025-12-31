const express = require('express');
const router = express.Router();
const { handleVapiWebhook } = require('../controllers/vapiController');

// Vapi will send POST requests here
router.post('/webhook', handleVapiWebhook);

module.exports = router;
