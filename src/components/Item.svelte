<script lang="ts">
  import Avatar from './Avatar.svelte';

  type Props = {
    title: string;
    subtitle?: string;
    nameAvatar: string;
    onClick?: () => void;
  };
  let { title, subtitle, nameAvatar, onClick }: Props = $props();
</script>

<button class="item" onclick={onClick} type="button">
  <Avatar name={nameAvatar} size="m" />
  <div class="text">
    <div class="title">{title}</div>
    {#if subtitle}<div class="subtitle">{subtitle}</div>{/if}
  </div>
</button>

<style>
  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: white;
    border: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
  }
  .item:active {
    background: #f1f2f5;
  }
  .text {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }
  .title {
    font-size: 16px;
    font-weight: 600;
    color: #202020;
    line-height: 1.3;
  }
  .subtitle {
    font-size: 13px;
    color: #6f7d9d;
    line-height: 1.4;
    margin-top: 2px;
  }
</style>
