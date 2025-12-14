<script>
  /**
   * NeonFlame UI - Svelte Input Component
   */
  export let value = ''
  export let type = 'text'
  export let size = 'md'
  export let error = false
  export let success = false
  export let placeholder = ''
  
  $: classes = [
    'flames-input',
    size !== 'md' ? `flames-input-${size}` : '',
    error ? 'flames-input-error' : '',
    success ? 'flames-input-success' : ''
  ].filter(Boolean).join(' ')
</script>

<input 
  {type}
  class={classes}
  bind:value
  {placeholder}
  on:input
  on:change
  on:focus
  on:blur
/>
