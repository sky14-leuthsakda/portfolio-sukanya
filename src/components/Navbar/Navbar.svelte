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

  ul a {
    position: relative;
    padding-bottom: 4px;
    transition: color 0.25s ease;
  }

  ul a:hover {
    color: var(--accent-bright);
  }

  ul a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-bright);
  transition: width 0.25s ease;
  }

  ul a:hover::after {
  width: 100%;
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

  nav {
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.logo {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--accent-bright);
}

.theme-btn {
  background: var(--surface);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-family: var(--font-body);
  transition: all 0.25s ease;
}

.theme-btn:hover {
  border-color: var(--accent-bright);
  background: var(--accent-glow);
}
</style>