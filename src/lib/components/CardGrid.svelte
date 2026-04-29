<script>
</script>

<section class="card-grid">
  <slot></slot>
</section>

<style>
  .card-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    column-gap: var(--spacing-5);
    row-gap: var(--spacing-10);
    padding: var(--spacing-10);
    width: 100%;
  }

  /* Tablet */
  @media (max-width: 1024px) {
    .card-grid {
      grid-template-columns: 1fr;
      padding: var(--spacing-10) var(--spacing-7);
    }
  }

  /* Mobile */
  @media (max-width: 744px) {
    .card-grid {
      grid-template-columns: 1fr;
      padding: var(--spacing-10) var(--spacing-5);
      row-gap: var(--spacing-5);
    }
  }
</style>
