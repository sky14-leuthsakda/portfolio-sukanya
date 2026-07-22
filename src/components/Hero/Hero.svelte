<script>
  export let name = "Sukanya Leuthsakda";
  export let role = "Aspiring Full Stack Developer";

  const codeSnippet = `const developer = {
  name: "Sukanya",
  role: "Full Stack Dev",
  stack: ["JS", "Svelte", "Python"],
  passion: "Building things"
};`;
</script>

<section class="hero">
  <div class="hero-grid">

    <div class="hero-text">
      <h1>Hi, I am {name}</h1>
      <p>{role}</p>
      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary">View Projects</a>
        <a href="/cv.pdf" download class="btn btn-outline">Download CV</a>
      </div>
    </div>

    <div class="hero-visual">
      <div class="code-card">
        <div class="code-card-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="filename">developer.js</span>
        </div>
        <pre class="code-body">{codeSnippet}</pre>
      </div>

      <span class="badge badge-1">⚛ React</span>
      <span class="badge badge-2">🐍 Python</span>
      <span class="badge badge-3">🟢 Node.js</span>
      <span class="badge badge-4">🔧 Git</span>
    </div>

  </div>
</section>

<style>
  .hero {
    text-align: center;
    padding: 6rem 2rem 4rem;
    position: relative;
    background: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%);
  }
  h1 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--text-primary);
  }
  p {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    color: var(--accent-bright);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 1;
  }

  .hero-grid {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 3rem;
    align-items: center;
    text-align: left;
  }
  .hero-text {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  .hero-visual {
    display: flex;
    justify-content: center;
    position: relative;
    padding: 2rem 3rem;
  }

  .code-card {
    width: 100%;
    max-width: 380px;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 10px;
    box-shadow: var(--shadow-elevated), var(--shadow-glow);
    overflow: hidden;
  }
  .code-card-header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.6rem 0.9rem;
    background: var(--bg-elevated);
    border-bottom: 1px solid var(--border);
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .dot.red { background: #ff5f56; }
  .dot.yellow { background: #ffbd2e; }
  .dot.green { background: #27c93f; }

  .filename {
    margin-left: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-secondary);
  }
  .code-body {
    margin: 0;
    padding: 1.2rem;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    line-height: 1.7;
    color: var(--text-primary);
    white-space: pre-wrap;
  }
  .badge {
    position: absolute;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    padding: 0.4rem 0.9rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-primary);
    box-shadow: var(--shadow-elevated);
    animation: float 4s ease-in-out infinite;
  }

  .badge-1 { top: -5px; left: -10px; animation-delay: 0s; }
  .badge-2 { top: 42%; right: -15px; animation-delay: 0.8s; }
  .badge-3 { bottom: 15%; left: -20px; animation-delay: 1.6s; }
  .badge-4 { bottom: -5px; right: 40px; animation-delay:2.4s; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px);}
}
</style>