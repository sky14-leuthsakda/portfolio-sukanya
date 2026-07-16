<script>
  export let project;
</script>

<div class="card">
  <h3>{project.title}</h3>
  <p>{project.description}</p>
  <p class="tech"><strong>Tech:</strong> {project.tech}</p>
</div>

<style>
  .card {
    border: 1px solid #444;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1rem;
  }
  .tech {
    font-size: 0.9rem;
    opacity: 0.8;
  }
</style>