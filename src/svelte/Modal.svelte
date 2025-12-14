<script>
  /**
   * NeonFlame UI - Svelte Modal Component
   */
  import { createEventDispatcher } from 'svelte'
  import { fade, scale } from 'svelte/transition'
  
  export let open = false
  export let size = 'md'
  export let title = ''
  export let closable = true
  
  const dispatch = createEventDispatcher()
  
  $: sizeClass = size !== 'md' ? `flames-modal-${size}` : ''
  
  function close() {
    dispatch('close')
  }
  
  function handleKeydown(e) {
    if (e.key === 'Escape' && closable) {
      close()
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

{#if open}
  <div 
    class="flames-modal-backdrop show"
    on:click={closable ? close : null}
    transition:fade={{ duration: 200 }}
  />
  
  <div class="flames-modal {sizeClass} show">
    <div 
      class="flames-modal-content"
      transition:scale={{ duration: 200, start: 0.95 }}
    >
      {#if title || closable}
        <div class="flames-modal-header">
          <h3 class="flames-modal-title">{title}</h3>
          {#if closable}
            <button class="flames-modal-close" on:click={close}>×</button>
          {/if}
        </div>
      {/if}
      
      <div class="flames-modal-body">
        <slot />
      </div>
      
      {#if $$slots.footer}
        <div class="flames-modal-footer">
          <slot name="footer" />
        </div>
      {/if}
    </div>
  </div>
{/if}
