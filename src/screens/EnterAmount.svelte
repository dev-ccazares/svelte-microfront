<script lang="ts">
  import Avatar from '../components/Avatar.svelte';
  import Button from '../components/Button.svelte';
  import NumericKeyboard from '../components/NumericKeyboard.svelte';
  import { paymentStore } from '../stores/payment.svelte';
  import { router } from '../stores/route.svelte';

  let amount = $state('');
  let transactionReason = $state<string | null>(null);
  const contact = $derived(paymentStore.selectedContact);

  const REASON_CHIPS = [
    { key: 'meal', text: 'Comida', emoji: '🍔' },
    { key: 'debt', text: 'Deuda', emoji: '💸' },
    { key: 'transport', text: 'Transporte', emoji: '🚖' },
    { key: 'services', text: 'Servicios', emoji: '💡' },
    { key: 'custom', text: '+ Motivo', emoji: '' },
  ];

  const canContinue = $derived(amount !== '' && parseFloat(amount) > 0);

  function handleKey(value: string, action: 'input' | 'delete') {
    if (action === 'delete') {
      amount = amount.slice(0, -1);
    } else if (amount.length < 5) {
      amount += value;
    }
  }

  function handleContinue() {
    if (!canContinue) return;
    paymentStore.setPendingAmount(amount);
    router.navigate('ConfirmPayment');
  }

  function toggleChip(text: string) {
    transactionReason = transactionReason === text ? null : text;
  }
</script>

<div class="screen">
  <header>
    <button class="back" type="button" onclick={() => router.goBack()}>←</button>
    <h1>¿Cuánto quieres pagar?</h1>
    <button class="exit" type="button" onclick={() => router.reset('SelectContact')}>Salir</button>
  </header>

  <div class="scroll">
    <div class="avatar-block">
      <Avatar name={contact?.name ?? ''} size="g" />
      <div class="name">{contact?.name}</div>
    </div>

    <div class="amount-block">
      <span class="amount">${amount || '0'}</span>
    </div>

    <div class="chips-wrapper">
      <div class="chips">
        {#each REASON_CHIPS as chip}
          <button
            class="chip"
            class:selected={transactionReason === chip.text}
            type="button"
            onclick={() => toggleChip(chip.text)}
          >
            {chip.emoji ? chip.emoji + ' ' : ''}{chip.text}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <div class="footer">
    <NumericKeyboard onKey={handleKey} />
    <div class="btn-wrapper">
      <Button onClick={handleContinue} disabled={!canContinue}>
        {#snippet children()}Continuar{/snippet}
      </Button>
    </div>
  </div>
</div>

<style>
  .screen {
    background: white;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  header {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    background: white;
    border-bottom: 1px solid #f1f2f5;
  }
  .back {
    background: none;
    border: none;
    font-size: 24px;
    color: #3a4259;
    cursor: pointer;
    padding: 4px;
    min-width: 50px;
    text-align: left;
  }
  .exit {
    background: none;
    border: none;
    color: #4c1d80;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    padding: 4px;
    min-width: 50px;
    text-align: right;
  }
  h1 {
    flex: 1;
    text-align: center;
    font-size: 16px;
    font-weight: 700;
    color: #3a4259;
    margin: 0;
  }
  .scroll {
    flex: 1;
    overflow-y: auto;
  }
  .avatar-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 16px;
  }
  .name {
    font-size: 16px;
    font-weight: 700;
    color: #202020;
    text-align: center;
    margin: 16px 0;
  }
  .amount-block {
    padding-top: 32px;
    text-align: center;
  }
  .amount {
    font-size: 64px;
    font-weight: 700;
    color: #4c1d80;
    letter-spacing: 0.5px;
  }
  .chips-wrapper {
    padding-top: 25px;
  }
  .chips {
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    padding: 0 16px;
    overflow-x: auto;
    justify-content: center;
  }
  .chip {
    padding: 8px 14px;
    border-radius: 20px;
    border: 1px solid #d2d7e1;
    background: white;
    color: #606060;
    font-size: 14px;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .chip.selected {
    background: #eee8f8;
    border-color: #4c1d80;
    color: #4c1d80;
    font-weight: 600;
  }
  .footer { margin-top: auto; }
  .btn-wrapper { padding: 24px 16px 16px; }
</style>
