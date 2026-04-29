<script>
  let { text = "This archive collects the finest botanical outcomes for contemporary spaces. From lush indoor foliage to resilient outdoor species and geometric succulents, our laboratory explores the intersection of nature and architecture." } = $props();
</script>

<header>
  <h1>{text}</h1>
</header>

<style>
  header {
    padding: var(--spacing-10);
    display: flex;
    align-items: center;
    width: 100%;
  }

  h1 {
    font-size: var(--unit-40);
    font-weight: 500;
    margin: 0;
    line-height: normal;
    color: var(--color-content-primary);
  }

  /* Tablet */
  @media (max-width: 1024px) {
    header {
      padding: var(--spacing-10) var(--spacing-7);
    }
  }

  /* Mobile */
  @media (max-width: 744px) {
    header {
      padding: var(--spacing-8) var(--spacing-5);
    }
    
    h1 {
      font-size: var(--unit-24);
    }
  }
</style>
