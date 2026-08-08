<script>
  export let project;
  export let index = 0;
</script>

<div class="dossier-card" class:dimmed={project.status === 'coming-soon'}>
  <span class="ghost-number">{String(index + 1).padStart(2, '0')}</span>
  <div class="scan-line"></div>

  <div class="card-inner">
    <div class="card-header">
      <span class="project-id">PROJECT_{String(index + 1).padStart(2, '0')}</span>
      {#if project.status === 'coming-soon'}
        <span class="badge-soon">CLASSIFIED</span>
      {/if}
    </div>

    {#if project.image}
      <div class="thumb">
        <img src={project.image} alt={project.title} />
      </div>
    {:else if project.status === 'coming-soon'}
      <div class="thumb placeholder">
        <span class="placeholder-icon">?</span>
      </div>
    {/if}

    <h3>{project.title}</h3>
    <p class="desc">{project.description}</p>

    {#if project.detail}
      <p class="detail">{project.detail}</p>
    {/if}

    {#if project.tech.length > 0}
      <div class="tech-tags">
        {#each project.tech as t, i}
          <span class="tag" style="transition-delay: {i * 60}ms">{t}</span>
        {/each}
      </div>
    {/if}
  </div>
</div>

<style>
  .dossier-card {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    transition: border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease;
  }

  .dossier-card.dimmed {
    opacity: 0.5;
  }

  .dossier-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent-bright);
  box-shadow: var(--shadow-elevated), var(--shadow-glow);
  }

  .ghost-number {
    position: absolute;
    top: -0.5rem;
    right: 0.5rem;
    font-family: var(--font-display);
    font-size: 5rem;
    font-weight: 700;
    color: rgba(166, 25, 38, 0.12);
    line-height: 1;
    z-index: 0;
    pointer-events: none;
    transition: color 0.35s ease;
  }

  .dossier-card:hover .ghost-number {
    color: rgba(212, 40, 63, 0.25);
  }

  .scan-line {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent-bright), transparent);
    transition: left 0.8s ease;
    z-index: 2;
  }

  .dossier-card:hover .scan-line {
    left: 100%;
  }

  .card-inner {
    position: relative;
    z-index: 1;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .project-id {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-bright);
    letter-spacing: 0.1em;
  }

  .badge-soon {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    color: var(--text-secondary);
    border: 1px solid var(--border-strong);
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    letter-spacing: 0.05em;
  }

  .thumb {
    aspect-ratio: 16 / 9;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 1rem;
    background: rgba(166, 25, 38, 0.08);
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .thumb.placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed var(--border-strong);
  }

  .placeholder-icon {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--text-secondary);
  }

  h3 {
    font-size: 1.3rem;
    margin-bottom: 0.6rem;
  }

  .desc {
    font-size: 0.9rem;
    margin-bottom: 0.6rem;
  }

  .detail {
    font-size: 0.85rem;
    margin-bottom: 1rem;
  }

  .tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: auto;
    padding-top: 1rem;
  }

  .tag {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--accent-bright);
    background: var(--accent-glow);
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
    opacity: 0;
    transform: translateY(6px);
    animation: tagIn 0.4s ease forwards;
  }

  @keyframes tagIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>