(() => {
  const WOMPI_PUBLIC_KEY = window.ROSE_WOMPI_PUBLIC_KEY || '';
  const form = document.getElementById('checkout-form');
  const message = document.getElementById('checkout-message');
  const itemsBox = document.getElementById('checkout-items');
  const totalBox = document.getElementById('checkout-total-value');
  const result = document.getElementById('payment-result');
  const resultTitle = document.getElementById('payment-result-title');
  const resultText = document.getElementById('payment-result-text');
  const resultRef = document.getElementById('payment-result-reference');
  const resultIcon = document.getElementById('payment-result-icon');
  const payButton = document.getElementById('pay-button');
  const demoButton = document.getElementById('demo-payment-button');

  const cart = window.getCart ? getCart() : [];
  const total = window.cartSubtotal ? cartSubtotal() : 0;
  const format = window.roseMoney || (v => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(v));

  if (itemsBox) {
    itemsBox.innerHTML = cart.length
      ? cart.map(i => `<div class="checkout-item"><span>${escapeHtml(i.name)} × ${i.quantity}<small>Talla ${escapeHtml(i.size)}</small></span><b>${format(i.price * i.quantity)}</b></div>`).join('')
      : '<p class="checkout-empty">No hay productos en tu carrito.</p>';
  }
  if (totalBox) totalBox.textContent = format(total);
  if (!cart.length && payButton) payButton.disabled = true;

  try {
    const u = JSON.parse(localStorage.getItem('roseCurrentUser') || 'null');
    if (u) {
      const name = document.getElementById('checkout-name');
      const email = document.getElementById('checkout-email');
      const phone = document.getElementById('checkout-phone');
      if (name) name.value = u.name || '';
      if (email) email.value = u.email || '';
      if (phone) phone.value = u.phone || '';
    }
  } catch {}

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!cart.length) return setMessage('Tu carrito está vacío.', true);
    if (!WOMPI_PUBLIC_KEY || !WOMPI_PUBLIC_KEY.startsWith('pub_test_')) {
      return setMessage('El checkout está listo para Sandbox. Falta poner tu llave pública pub_test_ en wompi.config.js.', true);
    }
    if (typeof WidgetCheckout === 'undefined') return setMessage('No fue posible cargar Wompi. Revisa tu conexión e inténtalo de nuevo.', true);

    const amountInCents = Math.round(total * 100);
    const reference = `ROSE-${Date.now()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
    const customer = {
      fullName: document.getElementById('checkout-name').value.trim(),
      email: document.getElementById('checkout-email').value.trim(),
      phoneNumber: document.getElementById('checkout-phone').value.trim()
    };

    setLoading(true);
    setMessage('Preparando tu pago seguro…', false);
    try {
      const signatureResponse = await fetch('/api/wompi/signature', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({reference, amountInCents, currency:'COP'})
      });
      const signatureData = await signatureResponse.json();
      if (!signatureResponse.ok) throw new Error(signatureData.message || 'No se pudo generar la firma de pago.');

      const checkout = new WidgetCheckout({
        currency:'COP',
        amountInCents,
        reference,
        publicKey:WOMPI_PUBLIC_KEY,
        signature:{integrity:signatureData.signature},
        customerData:customer,
        redirectUrl: `${location.origin}/pages/checkout.html`
      });

      setLoading(false);
      checkout.open(async (response) => {
        const transaction = response?.transaction || {};
        const status = transaction.status || 'PENDING';
        await resolveTransaction(transaction.id, status, reference);
      });
    } catch (error) {
      setLoading(false);
      setMessage(error.message || 'No fue posible iniciar el pago.', true);
    }
  });

  // Vista previa local para revisar el diseño del mensaje sin procesar nada.
  demoButton?.addEventListener('click', () => {
    const reference = `DEMO-${Date.now()}`;
    showPaymentResult('APPROVED', { reference }, reference, true);
  });

  async function resolveTransaction(transactionId, initialStatus, reference) {
    let status = initialStatus;
    let data = {id:transactionId, status, reference};
    if (transactionId && status === 'PENDING') {
      for (let attempt=0; attempt<12; attempt++) {
        await wait(2500);
        try {
          const r = await fetch(`/api/wompi/transaction/${encodeURIComponent(transactionId)}`);
          if (r.ok) { data = await r.json(); status = data.data?.status || data.status || status; }
        } catch {}
        if (['APPROVED','DECLINED','VOIDED','ERROR'].includes(status)) break;
      }
    }
    showPaymentResult(status, data, reference, false);
    if (status === 'APPROVED') {
      localStorage.removeItem('roseCart');
      document.dispatchEvent(new CustomEvent('roseCartUpdated'));
    }
  }

  function showPaymentResult(status, data, reference, demo = false) {
    result?.classList.add('show');
    result?.setAttribute('aria-hidden','false');
    const approved = status === 'APPROVED';
    resultIcon.className = 'payment-result-icon ' + (approved ? 'approved' : 'pending');
    resultIcon.innerHTML = approved ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-hourglass-half"></i>';
    if (approved) {
      resultTitle.textContent = demo ? 'Vista previa: compra aprobada' : 'Compra aprobada';
      resultText.textContent = demo
        ? 'Este es el mensaje visual que verá el cliente cuando Wompi confirme una compra aprobada. Esta vista previa no realiza ningún cobro.'
        : 'Tu pago fue procesado correctamente. Gracias por elegir Rose Studio. Pronto te enviaremos la confirmación de tu pedido.';
    } else if (status === 'PENDING') {
      resultTitle.textContent = 'Pago en proceso';
      resultText.textContent = 'Wompi todavía está procesando la transacción. Conservamos la referencia para que puedas consultarla.';
    } else {
      resultTitle.textContent = 'No pudimos completar el pago';
      resultText.textContent = 'La transacción no fue aprobada. Tu carrito sigue disponible para que puedas intentarlo nuevamente.';
    }
    resultRef.textContent = `Referencia: ${data?.data?.reference || data?.reference || reference || '—'}`;
  }

  document.querySelectorAll('[data-close-payment]').forEach(el => el.addEventListener('click', closeResult));
  function closeResult(){ result?.classList.remove('show'); result?.setAttribute('aria-hidden','true'); }
  function setMessage(text,error){ if(!message) return; message.textContent=text; message.className='add-message '+(error?'payment-error':'payment-ok'); }
  function setLoading(loading){ if(!payButton) return; payButton.disabled=loading; payButton.innerHTML=loading?'<i class="fa-solid fa-circle-notch fa-spin"></i> PREPARANDO PAGO…':'<i class="fa-solid fa-lock"></i> CONTINUAR AL PAGO'; }
  function wait(ms){ return new Promise(r=>setTimeout(r,ms)); }
  function escapeHtml(value){ return String(value).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
})();
