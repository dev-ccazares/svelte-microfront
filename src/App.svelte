<script lang="ts">
  import SelectContact from './screens/SelectContact.svelte';
  import EnterAmount from './screens/EnterAmount.svelte';
  import ConfirmPayment from './screens/ConfirmPayment.svelte';
  import Voucher from './screens/Voucher.svelte';
  import { router } from './stores/route.svelte';
</script>

<main>
  {#if router.current === 'SelectContact'}
    <SelectContact />
  {:else if router.current === 'EnterAmount'}
    <EnterAmount />
  {:else if router.current === 'ConfirmPayment'}
    <ConfirmPayment />
  {:else if router.current === 'Voucher'}
    <Voucher />
  {/if}
</main>

<style>
  main {
    height: 100vh;
    width: 100%;
    max-width: 480px;
    margin: 0 auto;
    background: white;
    display: flex;
    flex-direction: column;
  }
  :global(*) {
    box-sizing: border-box;
  }
  :global(html, body) {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f1f2f5;
    -webkit-tap-highlight-color: transparent;
  }
  :global(#app) {
    height: 100%;
  }
</style>
