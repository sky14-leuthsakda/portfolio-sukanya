<script>
  import { myProjects } from '../../data/projects.js';
  import ProjectCard from './ProjectCard.svelte';
  import { reveal } from '../../lib/reveal.js';
</script>

<section id="projects">
  <div class="container">
    <span class="eyebrow">projects</span>
    <h2>My Projects</h2>
    <div class="projects-grid">
      {#each myProjects as project, i}
        <div use:reveal={i * 100}>
          <ProjectCard {project} index={i} />
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  #projects {
    max-width: 1200px;
    margin: 0 auto;
  }

  h2 {
    font-size: 2rem;
    margin-bottom: 2rem;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

</style>