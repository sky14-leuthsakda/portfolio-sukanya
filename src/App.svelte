<script>
  import Navbar from "./components/Navbar/Navbar.svelte";
  import Hero from "./components/Hero/Hero.svelte";
  import About from "./components/About/About.svelte";
  import Projects from "./components/Projects/Projects.svelte";
  import Skills from "./components/Skills/Skills.svelte";
  import Contact from "./components/Contact/Contact.svelte";

  let isDarkMode = true;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('light');
  }
</script>

<Navbar {isDarkMode} {toggleTheme} />

<main>
  <Hero />
  <About />
  <Projects />
  <Skills />
  <Contact />
</main>