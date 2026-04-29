<script>
  import '../app.css';
  import TopBar from '$lib/components/TopBar.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<div class="app-container">
  <TopBar />
  <main>
    <slot />
  </main>
  <Footer />
</div>

<style>
  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
  
  main {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }
</style>
