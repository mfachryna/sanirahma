<script lang="ts">
  import { onMount } from 'svelte';
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Experience from '$lib/components/Experience.svelte';
  import Skills from '$lib/components/Skills.svelte';
  import Education from '$lib/components/Education.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import { animateHero, initScrollAnimations } from '$lib/animations/gsap';

  onMount(() => {
    // Initialize animations after DOM is ready
    animateHero();
    initScrollAnimations();
  });
</script>

<main>
  <Hero />
  <About />
  <Experience />
  <Skills />
  <Education />
  <Contact />
</main>

<style>
  main {
    overflow-x: hidden;
  }
</style>
