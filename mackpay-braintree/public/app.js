const state = {
  client: null,
  hostedFields: null,
  threeDS: null
};

const payBtn = document.getElementById("pay-card-button");
const toast = document.getElementById("toast") || { 
  innerText: () => {}, 
  className: '' 
};

function showToast(message, type = "success") {
  toast.innerText = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

function setLoading(loading) {
  if (loading) {
    payBtn.classList.add("loading");
    payBtn.innerHTML = `<div class="spinner"></div>`;
  } else {
    payBtn.classList.remove("loading");
    payBtn.innerText = "Pagar com cartão";
  }
}

async function init() {
  try {
    const res = await fetch('/api/checkout/client-token');
    const data = await res.json();

    state.client = await braintree.client.create({
      authorization: data.clientToken
    });

    state.hostedFields = await braintree.hostedFields.create({
      client: state.client,
      styles: {
        input: {
          'font-size': '16px'
        }
      },
      fields: {
        number: {
          selector: '#card-number',
          placeholder: '4111 1111 1111 1111'
        },
        expirationDate: {
          selector: '#expiration-date',
          placeholder: 'MM/AA'
        },
        cvv: {
          selector: '#cvv',
          placeholder: '123'
        }
      }
    });

    state.threeDS = await braintree.threeDSecure.create({
      client: state.client,
      version: 2
    });

    setupFieldValidation();


  } catch (err) {
    console.error(err);
    showToast("Erro ao iniciar checkout", "error");
  }
}

function setupFieldValidation() {
  state.hostedFields.on('focus', (event) => {
    event.fields[event.emittedBy].container.classList.add('focus');
  });

  state.hostedFields.on('blur', (event) => {
    event.fields[event.emittedBy].container.classList.remove('focus');
  });

  state.hostedFields.on('validityChange', (event) => {
    const field = event.fields[event.emittedBy];
    const container = field.container;

    container.classList.remove('valid', 'invalid');

    if (field.isValid) {
      container.classList.add('valid');
    } else if (!field.isPotentiallyValid) {
      container.classList.add('invalid');
    }
  });
}

async function handleSubmit(e) {
  e.preventDefault();

  try {
    setLoading(true);

    const payload = await state.hostedFields.tokenize();
    const amount = document.getElementById("amount").value;

    const verification = await state.threeDS.verifyCard({
      amount,
      nonce: payload.nonce,
      bin: payload.details.bin,
      onLookupComplete: (data, next) => next()
    });

    const res = await fetch('/api/checkout/sale', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nonce: verification.nonce,
        amount
      })
    });

    const result = await res.json();

    showToast("Pagamento aprovado 🎉", "success");

  } catch (err) {
    console.error(err);
    showToast(err.message || "Erro no pagamento", "error");
  } finally {
    setLoading(false);
  }
}

document.getElementById("card-form").addEventListener("submit", handleSubmit);

init();