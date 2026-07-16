<script>
  import { skillCategories } from '../../data/skills.js';
</script>

<section id="skills">
  <h2>Skills</h2>
  {#each skillCategories as group}
    <div class="skill-group">
      <h3>{group.category}</h3>
      <ul>
        {#each group.items as skill}
          <li>{skill}</li>
        {/each}
      </ul>
    </div>
  {/each}
</section>

<style>
  .skill-group {
    margin-bottom: 1.5rem;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
  }
  li {
    background: #333;
    padding: 0.3rem 0.8rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    section {
      padding: 1.5rem 1rem;
    }

    li {
      font-size: 0.8rem;
      padding: 0.25rem 0.6rem;
    }
  }
</style>