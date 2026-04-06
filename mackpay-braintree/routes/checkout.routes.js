const express = require('express');
const router = express.Router();

const { generateClientToken, createTransaction } = require('../services/checkout.service');
const { currency } = require('../config/braintree');

router.get('/client-token', async (req, res) => {
  try {
    const response = await generateClientToken();
    res.json({
      clientToken: response.clientToken,
      currency,
      googlePay: {
        environment: 'TEST'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/sale', async (req, res) => {
  try {
    const { nonce, amount } = req.body;

    const result = await createTransaction({ nonce, amount });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;