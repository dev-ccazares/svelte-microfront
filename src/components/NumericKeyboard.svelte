<script lang="ts">
  type Props = {
    onKey: (value: string, action: 'input' | 'delete') => void;
  };
  let { onKey }: Props = $props();

  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'];
</script>

<div class="keyboard">
  {#each KEYS as key}
    <button
      class="key"
      class:delete={key === 'del'}
      type="button"
      onclick={() => onKey(key === 'del' ? '' : key, key === 'del' ? 'delete' : 'input')}
    >
      {key === 'del' ? '⌫' : key}
    </button>
  {/each}
</div>

<style>
  .keyboard {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    padding: 8px 16px;
  }
  .key {
    background: transparent;
    border: none;
    height: 56px;
    font-size: 24px;
    color: #202020;
    cursor: pointer;
    border-radius: 8px;
  }
  .key:active {
    background: #f1f2f5;
  }
  .delete {
    font-size: 20px;
    color: #6f7d9d;
  }
</style>
