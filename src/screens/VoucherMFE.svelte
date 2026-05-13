<script lang="ts">
  import Avatar from '../components/Avatar.svelte';
  import Button from '../components/Button.svelte';
  import type { PaymentData } from '../types';

  // Data inyectada por el shell RN vía window.__INITIAL_DATA__
  // (Si no existe, fallback para preview en desarrollo)
  const payment = $state<PaymentData>(
    (window as any).__INITIAL_DATA__ ?? {
      contact: { id: '0', name: 'Contacto Preview', document: '', phone: '0900000000' },
      amount: '0',
      description: '',
      timestamp: Date.now(),
      transactionId: 'TXN-PREVIEW',
      status: 'success',
    },
  );

  const formattedDate = $derived(
    new Date(payment.timestamp).toLocaleString('es-EC', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  );

  // Bridge: envía mensajes al shell RN
  function notifyShell(type: string, payload?: any) {
    const data = JSON.stringify({ type, payload });
    if ((window as any).ReactNativeWebView) {
      (window as any).ReactNativeWebView.postMessage(data);
    } else {
      console.log('[MFE→Shell]', data);
    }
  }
</script>

<div class="screen">
  <div class="success-icon">✓</div>
  <h1>¡Pago exitoso!</h1>
  <div class="amount">${payment.amount}</div>
  <p class="subtitle">Tu pago se realizó correctamente</p>

  <div class="contact-row">
    <Avatar name={payment.contact.name} size="m" />
    <div class="contact-info">
      <div class="contact-name">{payment.contact.name}</div>
      <div class="contact-phone">{payment.contact.phone}</div>
    </div>
  </div>

  <div class="card">
    <div class="row">
      <span class="label">Monto</span>
      <span class="value">${payment.amount}</span>
    </div>
    <div class="row">
      <span class="label">Referencia</span>
      <span class="value">{payment.transactionId}</span>
    </div>
    <div class="row">
      <span class="label">Fecha</span>
      <span class="value">{formattedDate}</span>
    </div>
    <div class="row">
      <span class="label">Estado</span>
      <span class="value status">Exitoso</span>
    </div>
  </div>

  <div class="mfe-badge">⚡ Renderizado por microfrontend Svelte</div>

  <div class="actions">
    <Button onClick={() => notifyShell('NEW_PAYMENT')}>
      {#snippet children()}Hacer otro pago{/snippet}
    </Button>
    <div style="height: 12px"></div>
    <Button type="outline" onClick={() => notifyShell('SHARE_VOUCHER', payment)}>
      {#snippet children()}Compartir comprobante{/snippet}
    </Button>
    <div style="height: 12px"></div>
    <Button type="outline" onClick={() => notifyShell('CLOSE')}>
      {#snippet children()}Salir{/snippet}
    </Button>
  </div>
</div>

<style>
  :global(html, body, #app) {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: white;
    -webkit-tap-highlight-color: transparent;
  }
  :global(*) {
    box-sizing: border-box;
  }
  .screen {
    background: white;
    min-height: 100vh;
    padding: 32px 16px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .success-icon {
    width: 72px;
    height: 72px;
    background: #22c55e;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 38px;
    font-weight: 700;
    margin-bottom: 16px;
    animation: pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  @keyframes pop {
    from { transform: scale(0); }
    to { transform: scale(1); }
  }
  h1 {
    font-size: 22px;
    font-weight: 700;
    color: #202020;
    margin: 0 0 8px;
  }
  .amount {
    font-size: 40px;
    font-weight: 700;
    color: #4c1d80;
    margin-bottom: 4px;
  }
  .subtitle {
    color: #6f7d9d;
    font-size: 14px;
    margin: 0 0 24px;
  }
  .contact-row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 16px;
    background: #f1f2f5;
    border-radius: 12px;
    margin-bottom: 16px;
  }
  .contact-info { flex: 1; }
  .contact-name {
    font-size: 16px;
    font-weight: 600;
    color: #202020;
  }
  .contact-phone {
    font-size: 13px;
    color: #6f7d9d;
  }
  .card {
    background: #f1f2f5;
    border-radius: 12px;
    padding: 16px;
    width: 100%;
    margin-bottom: 16px;
  }
  .row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
  }
  .label { color: #6f7d9d; font-size: 14px; }
  .value { color: #202020; font-size: 14px; font-weight: 600; }
  .status { color: #22c55e; }
  .mfe-badge {
    font-size: 12px;
    color: #4c1d80;
    background: #eee8f8;
    padding: 6px 12px;
    border-radius: 20px;
    margin-bottom: 16px;
    font-weight: 600;
  }
  .actions {
    width: 100%;
    margin-top: auto;
  }
</style>
