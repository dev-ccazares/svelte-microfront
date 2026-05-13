<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    type?: 'primary' | 'outline' | 'tonal' | 'text';
    disabled?: boolean;
    loading?: boolean;
    onClick?: () => void;
    children: Snippet;
  };
  let { type = 'primary', disabled, loading, onClick, children }: Props = $props();
</script>

<button
  class="btn {type}"
  class:disabled={disabled || loading}
  disabled={disabled || loading}
  onclick={onClick}
  type="button"
>
  {#if loading}<span class="spinner"></span>{/if}
  {@render children()}
</button>

<style>
  .btn {
    height: 52px;
    border-radius: 100px;
    padding: 0 24px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    transition: opacity 0.15s ease, transform 0.08s ease;
    font-family: inherit;
  }
  .btn:active:not(.disabled) { transform: scale(0.98); }

  .primary {
    background: #4c1d80;
    color: white;
    border: none;
  }
  .primary:active:not(.disabled) { background: #3a1466; }

  .outline {
    background: white;
    color: #4c1d80;
    border: 1.5px solid #4c1d80;
  }
  .outline:active:not(.disabled) { background: #eee8f8; }

  .tonal {
    background: #eee8f8;
    color: #4c1d80;
    border: none;
  }

  .text {
    background: transparent;
    color: #4c1d80;
    border: none;
    height: auto;
    padding: 8px 12px;
  }

  .disabled {
    background: #f1f2f5;
    color: #c8cdd5;
    cursor: not-allowed;
    border: none;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
