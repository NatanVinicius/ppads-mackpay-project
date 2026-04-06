const express = require('express');
const { generateClientToken } = require('../services/checkout.service');
const { currency, googlePayMerchantId } = require('../config/braintree');

const router = express.Router();

router.get('/client-token', async (_req, res) => {
  try {
    const response = await generateClientToken();
    res.json({
      clientToken: response.clientToken,
      currency,
      googlePay: {
        merchantId: googlePayMerchantId,
        environment: process.env.BRAINTREE_ENVIRONMENT === 'Production' ? 'PRODUCTION' : 'TEST'
      }
    });
  } catch (error) {
    console.error('Erro ao gerar client token:', error);
    res.status(500).json({
      error: 'Não foi possível gerar o client token.',
      details: error.message
    });
  }
});

module.exports = router;
