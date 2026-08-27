(() => {
  const form = document.getElementById('checkout-form');
  const message = document.getElementById('checkout-message');
  const demoButton = document.getElementById('demo-payment-button');
  const result = document.getElementById('payment-result');
  const resultTitle = document.getElementById('payment-result-title');
  const resultText = document.getElementById('payment-result-text');
  const resultRef = document.getElementById('payment-result-reference');
  const resultIcon = document.getElementById('payment-result-icon');

  function openDemo() {
    const reference = `DEMO-${Date.now()}`;
    result?.classList.add('show');
    result?.setAttribute('aria-hidden', 'false');
    if (resultIcon) {
      resultIcon.className = 'payment-result-icon approved';
      resultIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
    }
    if (resultTitle) resultTitle.textContent = 'Compra recibida';
    if (resultText) resultText.textContent = 'Este es el mensaje personalizado de Rose Studio que verá el cliente después de una compra aprobada. En esta demo no se realiza ningún cobro.';
    if (resultRef) resultRef.textContent = `Referencia de demostración: ${reference}`;
  }

  function closeDemo() {
    result?.classList.remove('show');
    result?.setAttribute('aria-hidden', 'true');
  }

  demoButton?.addEventListener('click', openDemo);
  document.querySelectorAll('[data-close-payment]').forEach(el => el.addEventListener('click', closeDemo));

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (message) {
      message.textContent = 'Demo lista: revisa el mensaje de compra personalizado.';
      message.className = 'add-message payment-ok';
    }
    openDemo();
  });
})();
