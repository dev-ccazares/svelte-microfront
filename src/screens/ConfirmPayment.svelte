<script lang="ts">
  import Button from '../components/Button.svelte';
  import Avatar from '../components/Avatar.svelte';
  import { paymentStore } from '../stores/payment.svelte';
  import { router } from '../stores/route.svelte';
  import type { PaymentData } from '../types';

  let loading = $state(false);
  const contact = $derived(paymentStore.selectedContact);
  const amount = $derived(paymentStore.pendingAmount);

  function handleConfirm() {
    if (!contact) return;
    loading = true;
    setTimeout(() => {
      const data: PaymentData = {
        contact,
        amount,
        description: '',
        timestamp: Date.now(),
        transactionId: `TXN-${Date.now()}`,
        status: 'success',
      };
      paymentStore.setPaymentData(data);
      loading = false;
      router.navigate('Voucher');
    }, 1500);
  }
</script>

<div class="screen">
  <header>
    <button class="back" type="button" onclick={() => router.goBack()}>←</button>
    <h1>Confirma tu pago</h1>
  </header>

  <div class="content">
    <div class="contact-block">
      <Avatar name={contact?.name ?? ''} size="g" />
      <div class="name">{contact?.name}</div>
    </div>

    <div class="rows">
      <div class="row">
        <span class="label">Monto</span>
        <span class="value">${amount || '0,00'}</span>
      </div>
      <div class="row">
        <span class="label">A</span>
        <span class="value">{contact?.phone}</span>
      </div>
    </div>
  </div>

  <div class="footer">
    <div class="total">
      <span>Total del pago</span>
      <span class="amount">${amount || '0,00'}</span>
    </div>
    <Button onClick={handleConfirm} {loading} disabled={loading}>
      {#snippet children()}{loading ? 'Procesando...' : 'Confirmar pago'}{/snippet}
    </Button>
  </div>
</div>

<style>
  .screen {
    flex: 1;
    background: white;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  header {
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .back {
    background: none;
    border: none;
    font-size: 24px;
    color: #3a4259;
    cursor: pointer;
  }
  h1 {
    font-size: 16px;
    font-weight: 700;
    color: #202020;
    margin: 0;
  }
  .content {
    flex: 1;
    padding: 16px;
  }
  .contact-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-bottom: 32px;
  }
  .name {
    font-size: 20px;
    font-weight: 700;
    color: #202020;
  }
  .rows {
    border-top: 1px solid #e8eaef;
  }
  .row {
    display: flex;
    justify-content: space-between;
    padding: 16px 0;
    border-bottom: 1px solid #e8eaef;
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
  .footer {
    padding: 16px;
    border-top: 1px solid #e8eaef;
  }
  .total {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    font-weight: 700;
    color: #202020;
  }
  .total .amount {
    font-size: 18px;
  }
</style>
