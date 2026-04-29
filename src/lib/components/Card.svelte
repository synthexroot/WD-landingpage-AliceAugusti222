<script>
  let { image = "", title = "", category = "" } = $props();
</script>

<article class="card">
  <div class="image-wrapper">
    <img src={image} alt={title} loading="lazy" />
  </div>
  
  <div class="content">
    <span class="title">{title}</span>
    <span class="separator">/</span>
    <span class="category">{category}</span>
    
    <div class="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 17L17 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M7 7H17V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>
</article>

<style>
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-2);
    width: 100%;
    cursor: pointer;
    border-radius: var(--radius-none);
  }

  .image-wrapper {
    width: 100%;
    aspect-ratio: 664 / 400;
    overflow: hidden;
    position: relative;
    background-color: #1a1a1a; /* placeholder if no image */
  }

  .image-wrapper img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .card:hover .image-wrapper img {
    transform: scale(1.05);
  }

  .content {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    font-family: var(--font-primary);
    font-size: 20px;
    font-weight: 500;
    line-height: normal;
  }

  .title {
    color: var(--color-content-primary);
  }

  .separator, .category {
    color: var(--color-content-secondary);
  }

  .icon {
    margin-left: auto;
    color: var(--color-content-secondary);
    display: flex;
    align-items: center;
    transition: transform 0.3s ease, opacity 0.3s ease;
    opacity: 0;
    transform: translateY(10px);
  }

  .card:hover .icon {
    transform: translateY(0);
    opacity: 1;
  }

  /* Mobile */
  @media (max-width: 744px) {
    .content {
      font-size: 14px;
    }
  }
</style>
