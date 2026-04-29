<script>
  import Header from '$lib/components/Header.svelte';
  import TabNavigation from '$lib/components/TabNavigation.svelte';
  import CardGrid from '$lib/components/CardGrid.svelte';
  import Card from '$lib/components/Card.svelte';
  import ChatBot from '$lib/components/ChatBot.svelte';

  const outdoorTrees = [
    'Abies alba',
    'Abies koreana',
    'Acer buergerianum',
    'Acer campestre',
    'Acer capillipes',
    'Acer ginnala',
    'Acer negundo',
    'Acer pseudoplatanus',
    'Aesculus hippocastanum',
    'Albizia julibrissin'
  ];

  const indoorTrees = [
    'Actiniopteris australis',
    'Adenia viridiflora',
    'Aglaomorpha coronans',
    'Aglaonema Crete',
    'Alocasia Melo',
    'Alocasia cucullata',
    'Alocasia reginula',
    'Alocasia wentii',
    'Aloe vera',
    'Anthurium crystallinum'
  ];
  const succulentTrees = [
    'Adenium Baobab',
    'Adenium obesum',
    'Aeonium Floresens',
    'Aeonium Mardi Gras',
    'Agave Dimas',
    'Agave filifera',
    'Agave geminiflora',
    'Agave potatorum',
    'Albuca spiralis',
    'Aloe distans'
  ];

  const cards = [
    ...outdoorTrees.map((title, index) => ({
      id: index + 1,
      title,
      category: 'Outdoor',
      image: `/images/outdoor/${title.replace(/ /g, '-')}.jpg`
    })),
    ...indoorTrees.map((title, index) => ({
      id: index + 101,
      title,
      category: 'Indoor',
      image: `/images/indoor/${title.replace(/ /g, '-')}.jpg`
    })),
    ...succulentTrees.map((title, index) => ({
      id: index + 201,
      title,
      category: 'Succulents',
      image: `/images/succulents/${title.replace(/ /g, '-')}.jpg`
    }))
  ];

  let selectedCategory = $state("Outdoor");
  let filteredCards = $derived(cards.filter(card => card.category === selectedCategory));
</script>

<Header />
<TabNavigation bind:selectedCategory />
<CardGrid>
  {#each filteredCards as card (card.id)}
    <Card title={card.title} category={card.category} image={card.image} />
  {/each}
</CardGrid>
<ChatBot currentCategory={selectedCategory} currentPlants={filteredCards.map(c => c.title)} />
