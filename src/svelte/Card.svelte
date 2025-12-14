<script>
  /**
   * NeonFlame UI - Svelte Card Component
   */
  export let hover = false
  export let neon = null
  
  $: classes = neon 
    ? `flames-card-neon-${neon}` 
    : hover 
      ? 'flames-card-hover' 
      : 'flames-card'
</script>

<div class={classes}>
  <slot />
</div>
