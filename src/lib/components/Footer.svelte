<script>
  // URL dell'asset logo locale
  const logoUrl = "/images/polimi_logo.png";
</script>

<footer class="footer">
  <div class="logo-wrapper">
    <img src={logoUrl} alt="Politecnico Milano 1863" loading="lazy" />
  </div>
</footer>

<style>
  .footer {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: var(--spacing-4) var(--spacing-10);
    width: 100%;
    height: 110px;
  }

  .logo-wrapper {
    width: 201px;
    height: 78px;
    position: relative;
    /* Aligns to the left/center/right as needed. Based on component it was flex-between, but it has only one item so let's just make sure it stays where it should */
  }

  .logo-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }

  /* Tablet */
  @media (max-width: 1024px) {
    .footer {
      padding: var(--spacing-4) var(--spacing-7);
    }
  }

  /* Mobile */
  @media (max-width: 744px) {
    .footer {
      padding: var(--spacing-4) var(--spacing-5);
    }
    
    /* Ridimensiona logo proporzionalmente per stare comodo su schermi piccoli */
    .logo-wrapper {
      width: 150px;
      height: auto;
      aspect-ratio: 201/78;
    }
  }
</style>
