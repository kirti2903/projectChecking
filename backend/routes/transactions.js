const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');

router.get('/', assetController.getTransactions);
router.post('/', assetController.createTransaction);

module.exports = router;