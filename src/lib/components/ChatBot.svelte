<script>
  import { fade, slide } from 'svelte/transition';
  let { currentCategory = "Outdoor", currentPlants = [] } = $props();
  
  let isOpen = $state(false);
  let message = $state("");
  let chatHistory = $state([
    { role: "assistant", text: "Hi! I'm your botanical assistant. How can I help you today?" }
  ]);
  let isLoading = $state(false);

  async function sendMessage() {
    if (!message.trim() || isLoading) return;

    const userMessage = message;
    chatHistory = [...chatHistory, { role: "user", text: userMessage }];
    message = "";
    isLoading = true;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, category: currentCategory, plants: currentPlants })
      });

      const data = await response.json();
      
      if (response.ok) {
        chatHistory = [...chatHistory, { role: "assistant", text: data.response }];
      } else {
        chatHistory = [...chatHistory, { role: "assistant", text: `Error: ${data.error}` }];
      }
    } catch (e) {
      chatHistory = [...chatHistory, { role: "assistant", text: "Something went wrong while connecting to the assistant." }];
    } finally {
      isLoading = false;
    }
  }

  function handleKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }
</script>

<div class="chatbot-container">
  {#if !isOpen}
    <div transition:fade={{ duration: 200 }}>
      <button class="toggle-btn" onclick={() => isOpen = true}>
        Ask the botanist
      </button>
    </div>
  {:else}
    <div class="chat-window" transition:fade={{ duration: 200 }}>
      <div class="chat-header">
        <h3>Botanical assistant</h3>
        <button class="close-btn" onclick={() => isOpen = false}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div class="chat-messages">
        {#each chatHistory as msg}
          <div class="message {msg.role}" transition:fade={{ duration: 150 }}>
            {msg.text}
          </div>
        {/each}
        {#if isLoading}
          <div class="message assistant loading" transition:fade={{ duration: 150 }}>...</div>
        {/if}
      </div>

      <div class="chat-input">
        <input type="text"
          bind:value={message} 
          onkeydown={handleKeydown} 
          placeholder="Ask a question about {currentCategory} plants..."
        />
        <button onclick={sendMessage} disabled={isLoading || !message.trim()}>Send</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .chatbot-container {
    position: fixed;
    bottom: var(--spacing-6);
    right: var(--spacing-6);
    z-index: 1000;
    font-family: var(--font-primary);
    display: grid;
    align-items: end;
    justify-items: end;
  }

  .chatbot-container > div {
    grid-area: 1 / 1;
  }

  .toggle-btn {
    background-color: #222222;
    color: #e0e0e0;
    border-radius: 999px;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    transition: background-color 0.2s ease;
  }
  
  .toggle-btn:hover {
    background-color: var(--color-hover);
    color: #ffffff;
  }

  .chat-window {
    width: 350px;
    height: 450px;
    background-color: #1a1a1a;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 8px 24px rgba(0,0,0,0.8);
    overflow: hidden;
  }

  .chat-header {
    background-color: var(--color-hover);
    color: var(--color-icon);
    padding: 14px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chat-header h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }

  .close-btn {
    color: var(--color-icon);
    width: 24px;
    height: 24px;
    border: none;
    background: transparent;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: background-color 0.2s;
    cursor: pointer;
  }
  
  .close-btn:focus {
    outline: none;
  }
  
  .close-btn:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    scrollbar-width: thin;
    scrollbar-color: #555555 transparent;
  }

  .chat-messages::-webkit-scrollbar {
    width: 6px;
  }

  .chat-messages::-webkit-scrollbar-track {
    background: transparent;
  }

  .chat-messages::-webkit-scrollbar-thumb {
    background-color: #555555;
    border-radius: 10px;
  }

  .chat-messages::-webkit-scrollbar-thumb:hover {
    background-color: #777777;
  }

  .message {
    max-width: 85%;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 1.4;
    color: #e0e0e0;
  }

  .message.user {
    background-color: var(--color-hover);
    color: #ffffff;
    align-self: flex-end;
    border-radius: 16px;
    border-top-right-radius: 4px;
  }

  .message.assistant {
    background-color: #3a3b3c;
    align-self: flex-start;
    border-radius: 16px;
    border-top-left-radius: 4px;
  }

  .message.loading {
    color: #999;
    font-style: italic;
    background-color: transparent;
    padding: 4px 16px;
  }

  .chat-input {
    display: flex;
    padding: 16px;
    background-color: #383a3d;
    gap: 12px;
    align-items: stretch;
  }

  .chat-input input {
    flex: 1;
    background-color: #1a1b1e;
    border: none;
    border-radius: 12px;
    color: #fff;
    padding: 12px 16px;
    font-family: inherit;
    font-size: 14px;
  }
  
  .chat-input input:focus {
    outline: none;
  }

  .chat-input button {
    background-color: #387135;
    color: var(--color-icon);
    padding: 0 20px;
    border-radius: 12px;
    font-weight: 500;
    font-size: 14px;
    transition: opacity 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .chat-input button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Mobile */
  @media (max-width: 744px) {
    .chatbot-container {
      bottom: var(--spacing-4);
      right: var(--spacing-4);
      left: var(--spacing-4);
    }
    .chat-window {
      width: 100%;
      height: 400px;
    }
  }
</style>
