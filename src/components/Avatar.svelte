<script lang="ts">
  type Props = {
    name: string;
    /** s=24, m=40, g=72 — mismos tamaños que @deuna/tl-core-components-rn */
    size?: 's' | 'm' | 'g';
  };
  let { name, size = 'm' }: Props = $props();

  // Misma lógica que formatTextAvatar en @deuna/tl-core-components-rn
  const initials = $derived(
    name
      ? name
          .replace(/[^\p{L}\s]/gu, '')
          .split(/\s+/)
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      : '',
  );

  const dimensions = $derived(
    size === 's'
      ? { d: 24, fs: 12 }
      : size === 'm'
        ? { d: 40, fs: 16 }
        : { d: 72, fs: 24 },
  );
</script>

<div
  class="avatar"
  style:width="{dimensions.d}px"
  style:height="{dimensions.d}px"
  style:font-size="{dimensions.fs}px"
>
  {initials}
</div>

<style>
  .avatar {
    border-radius: 50%;
    /* gradientPurple real de @deuna/tl-core-components-rn — light lavender */
    background: linear-gradient(135deg, rgba(224, 216, 251, 1) 0%, rgba(213, 202, 251, 1) 100%);
    color: #4c1d80; /* primaryViolet500 */
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    line-height: 1;
  }
</style>
