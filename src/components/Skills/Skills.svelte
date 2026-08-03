<script>
  import { skillCategories } from '../../data/skills.js';
  import { scrollReveal } from '../../lib/scrollReveal.js';
</script>

<section id="skills" class="skills-section">
  <div class="skills-inner">
    <p class="section-label">SKILLS</p>
    <h2>My Skills</h2>

    <div class="skill-path">
      {#each skillCategories as category, ci}
        <div
          class="path-row"
          class:is-left={ci % 2 === 0}
          class:is-right={ci % 2 !== 0}
          use:scrollReveal={{ delay: ci * 120 }}
        >
          <div class="path-content side-left">
            {#if ci % 2 ===0}
              <div class="category-header">
                <h3>{category.category}</h3>
                <span class="category-count">{category.items.length}</span>
              </div>
              <div class="skill-grid">
                {#each category.items as item}
                  <div class="skill-card">
                    <div class="icon-wrap">
                      <i class={item.icon}></i>
                    </div>
                      <span class="skill-name">{item.name}</span>
                      <div class="progress-row">
                        <div class="progress-bar">
                          <div class="progress-fill" style="width: {item.level}%"></div>
                        </div>
                        <span class="progress-num">{item.level}%</span>
                      </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>

          <div class="path-marker">
            <span class="path-dot"></span>
          </div>

          <div class="path-content side-right">
            {#if ci % 2 !== 0}
              <div class="category-header">
                <h3>{category.category}</h3>
                <span class="category-count">{category.items.length}</span>
              </div>
              <div class="skill-grid"> 
                {#each category.items as item}
                  <div class="skill-card">
                    <div class="icon-wrap">
                      <i class={item.icon}></i>
                    </div> 
                    <span class="skill-name">{item.name}</span>
                    <div class="progress-row">
                      <div class="progress-bar">
                        <div class="progress-fill" style="width: {item.level}%"></div>
                      </div>
                      <span class="progress-num">{item.level}%</span>
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .skills-section {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
  .section-label {
    color: var(--accent-bright);
    font-family: var(--font-mono);
    letter-spacing: 2px;
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
  }
  .skills-inner > h2 {
    font-size: 2.2rem;
    margin-bottom: 3rem;
  }
  .skills-inner {
    max-width: 1000px;
    margin: 0 auto;
  }

  .skill-path {
    position: relative;
  }
  .skill-path::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    background: linear-gradient(180deg, var(--accent-bright), var(--border));
    transform: translateX(-50%);
  }

  .path-row {
    display: grid;
    grid-template-columns: 1fr 40px 1fr;
    align-items: start;
    margin-bottom: 3rem;
  }

  .path-marker {
    display: flex;
    justify-content: center;
    padding-top: 0.4rem;
  }
  .path-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--accent-bright);
    box-shadow: 0 0 14px var(--accent-bright);
    z-index: 1;
  }
  .path-content {
    min-height: 1px;
  }
  .side-left {
    text-align: right;
    padding-right: 2rem;
  }
  .side-right {
    text-align: left;
    padding-left: 2rem;
  }

  .category-header {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 1.25rem;
  }
  .side-left .category-header {
    justify-content: flex-end;
  }
  .category-header h3 {
    font-family: var(--font-display);
    font-size: 1.3rem;
    color: var(--text-primary);
  }
  .category-count {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.1rem 0.5rem;
    border-radius: 10px;
  }

  .skill-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .side-left .skill-grid {
    justify-content: flex-end;
  }
  .side-right .skill-grid {
    justify-content: flex-start;
  }
  .skill-card {
    width: 160px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1.25rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    text-align: center;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .skill-card:hover {
    transform: translateY(-6px);
    border-color: var(--accent-bright);
    box-shadow: var(--shadow-elevated), var(--shadow-glow);
  }
  .icon-wrap {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 50%;
  }
  .icon-wrap i {
    font-size: 1.6rem;
  }
  .skill-name {
    font-size: 0.9rem;
    color: var(--text-primary);
    font-weight: 500;
  }
  .progress-row {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .progress-bar {
    flex: 1;
    height: 5px;
    background: var(--bg);
    border-radius: 3px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--accent-bright));
    border-radius: 3px;
  }

  .progress-num {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-secondary);
    min-width: 30px;
  }

  
  @media (max-width: 768px) {
    .skill-path::before {
      left: 20px;
    }
    .path-row {
      grid-template-columns: 40px 1fr;
    }
    .path-marker {
      justify-content: flex-start;
      padding-left: 12px;
    }
    .side-left {
      display: none;
    }
    .side-right {
      display: block;
      text-align: left;
      padding-left: 1rem;
      grid-column: 2;
    }
    .side-left .category-header,
    .side-left .skill-grid {
      justify-content: flex-start;
    }
    /* ໃນ mobile ໃຫ້ທຸກໝວດສະແດງຢູ່ຝັ່ງຂວາທັງໝົດ ຄືຖັນດຽວ */
    .path-content.side-left:not(:empty) {
      display: none;
    }
  }
</style>
