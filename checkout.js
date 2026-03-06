// Basic config – Paystack test public key
const PAYSTACK_PUBLIC_KEY = 'pk_test_412822c0a64bfffb2719cc4a68390117578cce08';

// EmailJS config – using your EmailJS project (test/dev)
const EMAILJS_PUBLIC_KEY = '4BW8I2ijAMem8G66p';
const EMAILJS_SERVICE_ID = 'service_m6cuisk';
const EMAILJS_TEMPLATE_ID = 'template_pedwq46';

// Simple in-memory OTP state (frontend-only, demo purposes)
let currentOtp = null;
let otpExpiresAt = null;
let isOtpVerified = false;
let isSendingOtp = false;

function formatNaira(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN'
  }).format(amount);
}

function generateReference(prefix) {
  const random = Math.floor(Math.random() * 1e6);
  return `${prefix}-${Date.now()}-${random}`;
}

function getOrderAmountFromSummary() {
  const totalEl = document.getElementById('summary-total');
  if (!totalEl) return 0;
  const data = totalEl.getAttribute('data-amount-naira');
  const amount = Number(data || 0);
  return isNaN(amount) ? 0 : amount;
}

function updateOrderSummaryFromCart() {
  try {
    const raw = localStorage.getItem('leez_cart_total');
    const total = raw ? Number(raw) : 0;
    const subtotalEl = document.getElementById('summary-subtotal');
    const totalEl = document.getElementById('summary-total');

    if (subtotalEl) subtotalEl.textContent = formatNaira(total);
    if (totalEl) {
      totalEl.textContent = formatNaira(total);
      totalEl.setAttribute('data-amount-naira', String(total));
    }
  } catch (e) {
    // Fallback: leave zeros if nothing in storage
  }
}

function setPaymentStatus(message, type) {
  const statusEl = document.getElementById('payment-status');
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.className = `payment-status ${type || ''}`;
}

function setOtpStatus(message, type) {
  const otpStatusEl = document.getElementById('otp-status');
  if (!otpStatusEl) return;
  otpStatusEl.textContent = message;
  otpStatusEl.className = `muted small ${type === 'error' ? 'error-text' : type === 'success' ? 'success-text' : ''}`;
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function initEmailJsIfAvailable() {
  if (!window.emailjs || !EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
    console.warn('EmailJS not fully configured. OTP emails will not be sent until keys are set.');
    return false;
  }
  try {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    return true;
  } catch (e) {
    console.warn('Failed to initialize EmailJS', e);
    return false;
  }
}

function sendOtpEmail(email, otp) {
  if (!window.emailjs) {
    return Promise.reject(new Error('EmailJS SDK not loaded'));
  }
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID ||
    EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
    EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
    return Promise.reject(new Error('EmailJS service/template not configured'));
  }

  const nameInput = document.getElementById('customerName');
  const name = (nameInput && nameInput.value) ? nameInput.value : 'Customer';

  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    title: 'otp',
    name,
    otp_code: otp,
    to_email: email,
    email,
    // Fallbacks in case old template variables still exist
    time: new Date().toISOString(),
    message: ''
  });
}

function initPaystackPayment({ email, amountKobo, reference, metadata, channels, method }) {
  if (!window.PaystackPop || !PAYSTACK_PUBLIC_KEY || PAYSTACK_PUBLIC_KEY === 'pk_test_xxxxx') {
    console.warn('Paystack not configured correctly. Make sure PAYSTACK_PUBLIC_KEY is set.');
  }

  const handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email,
    amount: amountKobo,
    ref: reference,
    metadata: metadata || {},
    channels,
    callback: function (response) {
      handlePaymentSuccess(method, reference, response);
    },
    onClose: function () {
      handlePaymentCancelledOrFailed(method, 'cancelled');
    }
  });

  handler.openIframe();
}

function handlePaymentSuccess(method, reference, response) {
  const amountNaira = getOrderAmountFromSummary();

  // Store simple demo receipt
  try {
    const lastOrder = {
      reference,
      method,
      amount: amountNaira,
      email: document.getElementById('customerEmail')?.value || '',
      name: document.getElementById('customerName')?.value || '',
      date: new Date().toISOString()
    };
    localStorage.setItem('leez_last_order', JSON.stringify(lastOrder));
  } catch (e) {
    // ignore storage errors in demo
  }

  renderPaymentSuccessUI({
    method,
    reference,
    amount: amountNaira,
    response
  });
}

function handlePaymentCancelledOrFailed(method, reason) {
  const isCancelled = reason === 'cancelled';
  const message = isCancelled
    ? 'You closed the payment window. No charge was made.'
    : 'Payment failed. Please check your details or try another method.';
  setPaymentStatus(message, 'error');

  // Re-enable buttons after failure/cancel
  const cardBtn = document.getElementById('pay-button-card');
  const bankBtn = document.getElementById('pay-button-bank');
  if (cardBtn) cardBtn.disabled = false;
  if (bankBtn) bankBtn.disabled = false;
}

function renderPaymentSuccessUI({ method, reference, amount }) {
  const section = document.querySelector('.checkout-section');
  const panels = document.querySelector('.payment-panels');
  const tabs = document.querySelector('.payment-methods-toggle');

  if (tabs) tabs.style.display = 'none';
  if (panels) panels.style.display = 'none';

  const statusEl = document.getElementById('payment-status');
  if (statusEl) {
    statusEl.className = 'payment-status success';
    statusEl.innerHTML = `
      <h3>Payment Successful</h3>
      <p>Thank you, your payment was completed.</p>
      <ul class="payment-receipt">
        <li><strong>Method:</strong> ${method}</li>
        <li><strong>Amount:</strong> ${formatNaira(amount)}</li>
        <li><strong>Reference:</strong> ${reference}</li>
      </ul>
      <button class="cta-button" onclick="window.location.href='product.html'">
        Back to shop
      </button>
    `;
  }
}

function validateCheckoutFields() {
  const name = document.getElementById('customerName')?.value.trim();
  const email = document.getElementById('customerEmail')?.value.trim();
  const amount = getOrderAmountFromSummary();

  if (!name || !email) {
    setPaymentStatus('Please enter your name and email.', 'error');
    return false;
  }

  if (!amount || amount <= 0) {
    setPaymentStatus('Your cart is empty. Please add items before paying.', 'error');
    return false;
  }

  setPaymentStatus('', '');
  return { name, email, amount };
}

function attachOtpHandlers() {
  const sendOtpBtn = document.getElementById('send-otp-btn');
  const verifyOtpBtn = document.getElementById('verify-otp-btn');
  const otpInput = document.getElementById('otp-input');
  const phoneGroup = document.getElementById('checkout-phone-group');
  const lockedContent = document.getElementById('checkout-locked-content');

  if (!sendOtpBtn || !verifyOtpBtn || !otpInput) {
    return;
  }

  let emailJsReady = initEmailJsIfAvailable();

  sendOtpBtn.addEventListener('click', function () {
    const validated = validateCheckoutFields();
    if (!validated) return;

    const { email } = validated;

    if (!emailJsReady) {
      emailJsReady = initEmailJsIfAvailable();
      if (!emailJsReady) {
        setOtpStatus('OTP email service is not configured. Please contact support.', 'error');
        return;
      }
    }

    if (isSendingOtp) return;

    const otp = generateOtp();
    currentOtp = otp;
    otpExpiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    isOtpVerified = false;

    isSendingOtp = true;
    sendOtpBtn.disabled = true;
    setOtpStatus('Sending OTP...', '');

    sendOtpEmail(email, otp)
      .then(function () {
        setOtpStatus('OTP sent to your email. Please enter the 6-digit code.', 'success');
      })
      .catch(function () {
        setOtpStatus('Could not send OTP. Please try again.', 'error');
      })
      .finally(function () {
        isSendingOtp = false;
        sendOtpBtn.disabled = false;
      });
  });

  verifyOtpBtn.addEventListener('click', function () {
    const entered = otpInput.value.trim();

    if (!currentOtp || !otpExpiresAt || Date.now() > otpExpiresAt) {
      setOtpStatus('Your OTP has expired or is not set. Please request a new one.', 'error');
      isOtpVerified = false;
      return;
    }

    if (entered !== currentOtp) {
      setOtpStatus('Incorrect OTP. Please check the code and try again.', 'error');
      isOtpVerified = false;
      return;
    }

    isOtpVerified = true;
    currentOtp = null;
    otpExpiresAt = null;
    setOtpStatus('OTP verified. You can now complete your payment.', 'success');

    // Reveal phone and payment section once OTP is verified
    if (phoneGroup && phoneGroup.classList.contains('hidden-before-otp')) {
      phoneGroup.classList.remove('hidden-before-otp');
    }
    if (lockedContent && lockedContent.classList.contains('hidden-before-otp')) {
      lockedContent.classList.remove('hidden-before-otp');
    }

    // Hide OTP controls after successful verification
    const otpGroup = otpInput.closest('.form-group');
    const sendGroup = sendOtpBtn.closest('.form-group');
    if (otpGroup) {
      otpGroup.classList.add('hidden-before-otp');
    }
    if (sendGroup) {
      sendGroup.classList.add('hidden-before-otp');
    }
  });
}

function attachPaymentHandlers() {
  const cardTab = document.getElementById('payment-method-card');
  const bankTab = document.getElementById('payment-method-bank');
  const cardPanel = document.getElementById('payment-panel-card');
  const bankPanel = document.getElementById('payment-panel-bank');

  if (cardTab && bankTab && cardPanel && bankPanel) {
    cardTab.addEventListener('click', function () {
      cardTab.classList.add('active');
      bankTab.classList.remove('active');
      cardPanel.classList.add('active');
      bankPanel.classList.remove('active');
    });

    bankTab.addEventListener('click', function () {
      bankTab.classList.add('active');
      cardTab.classList.remove('active');
      bankPanel.classList.add('active');
      cardPanel.classList.remove('active');
    });
  }

  const cardBtn = document.getElementById('pay-button-card');
  const bankBtn = document.getElementById('pay-button-bank');

  if (cardBtn) {
    cardBtn.addEventListener('click', function () {
      if (!isOtpVerified) {
        setPaymentStatus('Please verify the OTP sent to your email before paying.', 'error');
        return;
      }

      const validated = validateCheckoutFields();
      if (!validated) return;

      const { name, email, amount } = validated;
      const reference = generateReference('CARD');
      const amountKobo = Math.round(amount * 100);

      cardBtn.disabled = true;
      setPaymentStatus('Opening Paystack card payment...', 'info');

      initPaystackPayment({
        email,
        amountKobo,
        reference,
        channels: ['card'],
        method: 'Card',
        metadata: {
          custom_fields: [
            { display_name: 'Customer Name', variable_name: 'customer_name', value: name }
          ]
        }
      });
    });
  }

  if (bankBtn) {
    bankBtn.addEventListener('click', function () {
      if (!isOtpVerified) {
        setPaymentStatus('Please verify the OTP sent to your email before paying.', 'error');
        return;
      }

      const validated = validateCheckoutFields();
      if (!validated) return;

      const { name, email, amount } = validated;
      const reference = generateReference('BANK');
      const amountKobo = Math.round(amount * 100);

      bankBtn.disabled = true;
      setPaymentStatus('Opening Paystack bank transfer window...', 'info');

      initPaystackPayment({
        email,
        amountKobo,
        reference,
        channels: ['bank'],
        method: 'Bank Transfer',
        metadata: {
          custom_fields: [
            { display_name: 'Customer Name', variable_name: 'customer_name', value: name }
          ]
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Ensure OTP-gated sections start hidden and OTP state is reset
  isOtpVerified = false;
  const phoneGroup = document.getElementById('checkout-phone-group');
  const lockedContent = document.getElementById('checkout-locked-content');
  if (phoneGroup && !phoneGroup.classList.contains('hidden-before-otp')) {
    phoneGroup.classList.add('hidden-before-otp');
  }
  if (lockedContent && !lockedContent.classList.contains('hidden-before-otp')) {
    lockedContent.classList.add('hidden-before-otp');
  }

  updateOrderSummaryFromCart();
  attachPaymentHandlers();
  attachOtpHandlers();
});

