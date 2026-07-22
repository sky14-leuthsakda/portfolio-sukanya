<script>
  import { skillCategories } from '../../data/skills.js';

  let activeIndex = 0;
</script>

<section id="skills" class="skills-section">
  <p class="section-label">SKILLS</p>
  <h2>My Skills</h2>

  <div class="tabs">
    {#each skillCategories as category, i}
      <button
        class="tab-btn"
        class:active={activeIndex === i}
        on:click={() => activeIndex = i}
      >
        {category.category}
        <span class="tab-count">{category.items.length}</span>
      </button>
    {/each}
  </div>

  <div class="skill-grid">
    {#each skillCategories[activeIndex].items as item}
      <div class="skill-card">
        <div class="icon-wrap">
          <i class={item.icon}></i>
        </div>
        <span class="skill-name">{item.name}</span>
        <div class="progress-bar">
          <div class="progress-fill" style="width: {item.level}%"></div>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .skills-section {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
  .section-label {
    color: #e63950;
    font-family: monospace;
    letter-spacing: 2px;
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
  }
  .skills-section > h2 {
    font-size: 2.2rem;
    margin-bottom: 3rem;
  }

  .tabs {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid #251316;
    padding-bottom: 0;
  }
  .tab-btn {
    background: transparent;
    border: none;
    color: #888;
    font-family: monospace;
    font-size: 0.95rem;
    padding: 0.75rem 1.25rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;
  }
  .tab-btn:hover {
    color: #eee;
  }
  .tab-btn.active {
    color: #e63950;
    border-bottom: 2px solid #e63950;
  }
  .tab-count {
    background: #1e1e1e;
    color: #888;
    font-size: 0.7rem;
    padding: 0.1rem 0.45rem;
    border-radius: 10px;
  }
  .tab-btn.active .tab-count {
    background: #e63950;
    color: #fff;
  }
  
  .skill-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.25rem;
  }
  .skill-card {
    background: #0d0d0d;
    border: 1px solid #251316;
    border-radius: 10px;
    padding: 1.5rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  }
  .skill-card:hover {
    transform: translateY(-6px);
    border-color: #e63950;
    background: #150a0c;
  }
  .icon-wrap {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #1a1a1a;
    border-radius: 50%;
  }
  .icon-wrap i {
    font-size: 1.8rem;
  }
  .skill-name {
    font-size: 0.95rem;
    color: #eee;
    font-weight: 500;
  }
  .progress-bar {
    width: 100%;
    height: 5px;
    background: #1e1e1e;
    border-radius: 3px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #e63950, #ff6b7a);
    border-radius: 3px;
  }
</style>