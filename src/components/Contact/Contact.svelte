<script>
  import { contactLinks } from '../../data/contact.js';
</script>

<section id="contact">
  <h2>Contact Me</h2>
  <div class="links">
    {#each contactLinks as link}
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        <img src={link.iconUrl} alt={link.name} class="icon" />
        <span>{link.name}</span>
      </a>
    {/each}
  </div>
</section>

<style>
  section {
    padding: 3rem 2rem;
    text-align: center;
  }
  .links {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin-top: 1.5rem;
  }
  a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    text-decoration: none;
    color: inherit;
    padding: 0.8rem 1.2rem;
    border: 1px solid #444;
    border-radius: 8px;
    transition: background 0.2s;
  }
  a:hover {
    background: #333;
  }
  .icon {
    font-size: 1.8rem;
  }

  @media (max-width: 768px) {
    section {
      padding: 1.5rem 1rem;
    }
    .links {
      gap: 0.8rem;
    }
    a {
      padding: 0.6rem 0.8rem;
    }
    .icon {
      font-size: 1.3rem;
    }
  }
</style>