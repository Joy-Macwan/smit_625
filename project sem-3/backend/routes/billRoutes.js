const express = require('express');
const router = express.Router();
const { saveBill, generateBillPdf, getAllBills } = require('../controller/billController');

// ✅ Only relative paths (server.js adds /api)
router.post('/bill', saveBill);
router.post('/bill/pdf', generateBillPdf);
router.get('/bills', getAllBills);

module.exports = router;
