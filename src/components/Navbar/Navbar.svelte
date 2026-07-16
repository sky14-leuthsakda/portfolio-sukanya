<script>
  export let isDarkMode;
  export let toggleTheme;
</script>

<nav>
  <div class="logo">SKY.DEV</div>
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About Me</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button class="theme-btn" on:click={toggleTheme}>
    {isDarkMode ? '☀️ Light' : '🌙 Dark'}
  </button>
</nav>

<style>
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
  }
  ul {
    display: flex;
    list-style: none;
    gap: 1.5rem;
  }
  a {
    text-decoration: none;
    color: inherit;
  }

  @media (max-width: 768px) {
    nav {
      flex-direction: column;
      gap: 1rem;
      padding: 1rem;
    }

    ul {
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.8rem;
    }
  }
</style>