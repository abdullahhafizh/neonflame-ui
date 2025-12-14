<script>
  /**
   * NeonFlame UI - Svelte Button Component
   */
  export let variant = 'neon'
  export let size = 'md'
  export let disabled = false
  
  $: classes = [
    'flames-btn',
    `flames-btn-${variant}`,
    size !== 'md' ? `flames-btn-${size}` : ''
  ].filter(Boolean).join(' ')
</script>

<button class={classes} {disabled} on:click>
  <slot />
</button>
