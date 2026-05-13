<script lang="ts">
  import Item from '../components/Item.svelte';
  import Avatar from '../components/Avatar.svelte';
  import { mockContacts } from '../mocks/mockContacts';
  import { paymentStore } from '../stores/payment.svelte';
  import { router } from '../stores/route.svelte';
  import type { Contact } from '../types';

  let search = $state('');
  let selectedChip = $state('Todos');

  const CHIPS = ['Todos', 'Deuna', 'Cuentas'];
  const FRECUENTES = mockContacts.slice(0, 4);

  const filtered = $derived(
    search
      ? mockContacts.filter(
          (c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.phone.includes(search),
        )
      : mockContacts,
  );

  function handleSelect(contact: Contact) {
    paymentStore.setSelectedContact(contact);
    router.navigate('EnterAmount');
  }

  function formatPhone(phone: string) {
    return `+593 ${phone.replace(/^0/, '')}`;
  }
</script>

<div class="screen">
  <header>
    <button class="back" type="button" onclick={() => router.goBack()} aria-label="back">←</button>
    <h1>Enviar dinero</h1>
    <div class="spacer"></div>
  </header>

  <div class="search-wrapper">
    <input class="search" type="text" placeholder="Buscar" bind:value={search} />
  </div>

  <div class="chips">
    {#each CHIPS as chip}
      <button
        class="chip"
        class:selected={selectedChip === chip}
        type="button"
        onclick={() => (selectedChip = chip)}
      >
        {chip}
      </button>
    {/each}
  </div>

  <div class="scrollable">
    {#if !search}
      <div class="frequents-section">
        <div class="section-label">Frecuentes</div>
        <div class="frequents-list">
          {#each FRECUENTES as contact (contact.id)}
            <button class="frequent" type="button" onclick={() => handleSelect(contact)}>
              <Avatar name={contact.name} size="m" />
              <span class="frequent-name">{contact.name.split(' ')[0]}</span>
            </button>
          {/each}
        </div>
        <div class="divider"></div>

        <div class="quick-action">
          <div class="action-icon qr">⊞</div>
          <div class="action-text">
            <div class="action-title">Escanear QR</div>
            <div class="action-sub">Para pagar negocios y personas</div>
          </div>
        </div>
        <div class="quick-action">
          <div class="action-icon">+</div>
          <div class="action-text">
            <div class="action-title">Pagar a un nuevo número</div>
            <div class="action-sub">Si tu contacto tiene Deuna</div>
          </div>
        </div>
        <div class="quick-action">
          <div class="action-icon">🏦</div>
          <div class="action-text">
            <div class="action-title">
              Pagar a cuenta bancaria <span class="badge">Nuevo</span>
            </div>
            <div class="action-sub">A cualquier banco del Ecuador</div>
          </div>
        </div>
      </div>
    {/if}

    <div class="section-header">{search ? 'Resultados' : 'Contactos'}</div>
    {#each filtered as contact (contact.id)}
      <Item
        title={contact.name}
        subtitle={formatPhone(contact.phone)}
        nameAvatar={contact.name}
        onClick={() => handleSelect(contact)}
      />
    {/each}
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
    padding: 16px;
    background: white;
    position: relative;
  }
  .back {
    background: none;
    border: none;
    font-size: 24px;
    color: #3a4259;
    cursor: pointer;
    padding: 4px 12px 4px 0;
  }
  .spacer { width: 36px; }
  h1 {
    flex: 1;
    font-size: 16px;
    font-weight: 700;
    color: #3a4259;
    margin: 0;
    text-align: center;
  }
  .search-wrapper { padding: 0 16px 16px; }
  .search {
    width: 100%;
    background: #f1f2f5;
    border-radius: 8px;
    border: none;
    padding: 12px 16px;
    font-size: 14px;
    color: #202020;
    box-sizing: border-box;
  }
  .search:focus { outline: none; }

  .chips {
    display: flex;
    gap: 8px;
    padding: 0 16px 12px;
  }
  .chip {
    padding: 8px 14px;
    border-radius: 20px;
    border: 1px solid #d2d7e1;
    background: white;
    color: #606060;
    font-size: 14px;
    cursor: pointer;
  }
  .chip.selected {
    background: #eee8f8;
    border-color: #4c1d80;
    color: #4c1d80;
    font-weight: 600;
  }

  .scrollable { flex: 1; overflow-y: auto; }

  .frequents-section { margin-bottom: 8px; }
  .section-label {
    padding: 8px 16px;
    color: #3a4259;
    font-size: 12px;
    font-weight: 600;
  }
  .frequents-list {
    display: flex;
    gap: 20px;
    padding: 0 16px 16px;
    overflow-x: auto;
  }
  .frequent {
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    min-width: 72px;
  }
  .frequent-name {
    font-size: 12px;
    color: #202020;
    text-align: center;
  }
  .divider {
    height: 1px;
    background: #e0e0e0;
    margin: 0 16px 8px;
  }

  .quick-action {
    display: flex;
    gap: 12px;
    padding: 12px 16px;
    align-items: center;
  }
  .action-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #eee8f8;
    color: #4c1d80;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .action-text { flex: 1; }
  .action-title {
    font-size: 16px;
    font-weight: 600;
    color: #202020;
  }
  .action-sub {
    font-size: 13px;
    color: #6f7d9d;
    margin-top: 2px;
  }
  .badge {
    background: #4c1d80;
    color: white;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
    margin-left: 4px;
    font-weight: 600;
    vertical-align: middle;
  }

  .section-header {
    padding: 12px 16px;
    background: #f8f8f8;
    font-size: 14px;
    font-weight: 700;
    color: #202020;
  }
</style>
