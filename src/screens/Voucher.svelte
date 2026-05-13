<script lang="ts">
  import Button from '../components/Button.svelte';
  import { paymentStore } from '../stores/payment.svelte';
  import { router } from '../stores/route.svelte';

  const payment = $derived(paymentStore.paymentData);

  const formattedDate = $derived(
    payment ? new Date(payment.timestamp).toLocaleString('es-EC') : '',
  );

  // Bridge al shell RN (si está montado en WebView).
  // Si está corriendo standalone en browser, los handlers caen al `else`.
  function notifyShell(type: string, payloadData?: any) {
    const data = JSON.stringify({ type, payload: payloadData });
    if ((window as any).ReactNativeWebView) {
      (window as any).ReactNativeWebView.postMessage(data);
    }
  }

  function handleShare() {
    if ((window as any).ReactNativeWebView) {
      notifyShell('SHARE_VOUCHER', payment);
    } else {
      // Standalone: usar Web Share API
      if (navigator.share) {
        navigator.share({
          text: `Pagué $${payment?.amount} a ${payment?.contact.name}. Ref: ${payment?.transactionId}`,
        });
      }
    }
  }

  function handleNewPayment() {
    paymentStore.reset();
    router.reset('SelectContact');
  }

  function handleExit() {
    if ((window as any).ReactNativeWebView) {
      notifyShell('CLOSE');
    } else {
      handleNewPayment();
    }
  }
</script>

<div class="screen">
  <div class="success-icon">✓</div>
  <h1>¡Pago exitoso!</h1>
  <div class="amount">${payment?.amount ?? '0,00'}</div>
  <p class="subtitle">Tu pago se realizó correctamente</p>

  <div class="card">
    <div class="row">
      <span class="label">Para</span>
      <span class="value">{payment?.contact.name}</span>
    </div>
    <div class="row">
      <span class="label">Monto</span>
      <span class="value">${payment?.amount}</span>
    </div>
    <div class="row">
      <span class="label">Referencia</span>
      <span class="value">{payment?.transactionId}</span>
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

  <div class="actions">
    <Button onClick={handleNewPayment}>
      {#snippet children()}Hacer otro pago{/snippet}
    </Button>
    <div style="height: 12px"></div>
    <Button type="outline" onClick={handleShare}>
      {#snippet children()}Compartir comprobante{/snippet}
    </Button>
    <div style="height: 12px"></div>
    <Button type="outline" onClick={handleExit}>
      {#snippet children()}Salir{/snippet}
    </Button>
  </div>
</div>

<style>
  .screen {
    background: white;
    height: 100%;
    overflow-y: auto;
    padding: 32px 16px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .success-icon {
    width: 64px;
    height: 64px;
    background: #22c55e;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 16px;
  }
  h1 {
    font-size: 20px;
    font-weight: 700;
    color: #202020;
    margin: 0 0 8px;
  }
  .amount {
    font-size: 36px;
    font-weight: 700;
    color: #4c1d80;
    margin-bottom: 4px;
  }
  .subtitle {
    color: #6f7d9d;
    font-size: 14px;
    margin: 0 0 24px;
  }
  .card {
    background: #f1f2f5;
    border-radius: 12px;
    padding: 16px;
    width: 100%;
    box-sizing: border-box;
    margin-bottom: 24px;
  }
  .row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
  }
  .label {
    color: #6f7d9d;
    font-size: 14px;
  }
  .value {
    color: #202020;
    font-size: 14px;
    font-weight: 600;
  }
  .status {
    color: #22c55e;
  }
  .actions {
    width: 100%;
    margin-top: auto;
  }
</style>
