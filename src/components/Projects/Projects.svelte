<script>
  import { myProjects } from '../../data/projects.js';
  import ProjectCard from './ProjectCard.svelte';
</script>

<section id="projects">
  <h2>My Projects</h2>
  {#each myProjects as project}
    <ProjectCard {project} />
  {/each}
</section>