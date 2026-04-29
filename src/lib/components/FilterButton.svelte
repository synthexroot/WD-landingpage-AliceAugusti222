<script>
  let { text = "Filter", selected = false, onclick } = $props();
</script>

<button class:selected {onclick}>
  {text}
</button>

<style>
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-2) var(--spacing-4);
    border-radius: var(--radius-full);
    font-family: var(--font-primary);
    font-size: var(--unit-24);
    font-weight: 500;
    color: var(--color-content-primary);
    white-space: nowrap;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  button:hover:not(.selected) {
    transform: scale(1.05);
    background-color: var(--color-filter-background-hover);
  }

  button.selected {
    background-color: var(--color-filter-background-selected);
  }

  /* Mobile */
  @media (max-width: 744px) {
    button {
      padding: var(--spacing-2) var(--spacing-2);
      font-size: 20px; /* H3 size */
    }
  }
</style>
