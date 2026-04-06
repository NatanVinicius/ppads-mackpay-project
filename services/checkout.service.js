const { gateway } = require('../config/braintree');

async function generateClientToken() {
  return await gateway.clientToken.generate({});
}

async function createTransaction({ nonce, amount }) {
  return await gateway.transaction.sale({
    amount,
    paymentMethodNonce: nonce,
    options: {
      submitForSettlement: true
    }
  });
}

module.exports = {
  generateClientToken,
  createTransaction
};