<script>
  import FilterButton from "./FilterButton.svelte";
  
  let { categories = ["Outdoor", "Indoor", "Succulents"], selectedCategory = $bindable("Outdoor") } = $props();
</script>

<nav class="tab-navigation">
  {#each categories as category}
    <FilterButton 
      text={category} 
      selected={selectedCategory === category} 
      onclick={() => selectedCategory = category}
    />
  {/each}
</nav>

<style>
  .tab-navigation {
    display: flex;
    align-items: center;
    gap: var(--spacing-5);
    padding: 0 var(--spacing-10);
    width: 100%;
    overflow-x: auto;
    /* Nascondi scrollbar per pulizia design */
    scrollbar-width: none; 
    -ms-overflow-style: none;
  }
  
  .tab-navigation::-webkit-scrollbar {
    display: none;
  }

  /* Tablet */
  @media (max-width: 1024px) {
    .tab-navigation {
      padding: 0 var(--spacing-7);
    }
  }

  /* Mobile */
  @media (max-width: 744px) {
    .tab-navigation {
      padding: 0 var(--spacing-5);
      gap: var(--spacing-4);
    }
  }
</style>
