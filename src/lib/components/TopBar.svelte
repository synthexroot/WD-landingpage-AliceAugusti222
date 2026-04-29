<script>
  // Icone o importazioni se necessario
</script>

<nav class="top-bar">
  <a href="/" class="brand">
    <svg class="leaf-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.8291 13.0804C9.90017 17.3231 15.557 11.6661 14.8499 1.05962C4.24352 0.352504 -1.41308 6.00953 2.8291 13.0804ZM2.8291 13.0804C2.82902 13.0803 2.82918 13.0805 2.8291 13.0804ZM2.8291 13.0804L1 14.9089M2.8291 13.0804L6.65685 9.252" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    Trees DDC
  </a>

  <div class="links">
    <a href="https://instagram.com/trees_ddc" class="nav-link">@trees_ddc</a>
  </div>
</nav>

<style>
  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-6) var(--spacing-10);
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 50;
    background-color: var(--color-background);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--spacing-1);
    font-family: var(--font-primary);
    font-size: var(--unit-24);
    font-weight: 400;
    color: var(--color-link-default);
    transition: opacity 0.2s ease;
  }

  .leaf-icon {
    color: var(--color-icon);
  }

  .links {
    display: flex;
    align-items: center;
    gap: var(--spacing-6);
  }

  .nav-link {
    font-family: var(--font-primary);
    font-size: var(--unit-24);
    font-weight: 400;
    color: var(--color-link-default);
    transition: opacity 0.2s ease;
  }

  .brand:hover, .nav-link:hover {
    color: var(--color-hover);
  }

  .brand:hover .leaf-icon {
    color: var(--color-hover);
  }

  /* Tablet */
  @media (max-width: 1024px) {
    .top-bar {
      padding: var(--spacing-6) var(--spacing-7);
    }
  }

  /* Mobile */
  @media (max-width: 744px) {
    .top-bar {
      padding: var(--spacing-4) var(--spacing-5);
    }

    .links {
      gap: var(--spacing-5);
    }

    .brand, .nav-link {
      font-size: 20px;
      font-weight: 500; /* H3 */
    }

    .leaf-icon {
      width: 16px;
      height: 16px;
    }
  }
</style>
