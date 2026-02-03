<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { onMount } from 'svelte';
  import { initNavbarScroll, cleanupAnimations } from '$lib/animations/gsap';

  let { children } = $props();
  let scrolled = $state(false);

  onMount(() => {
    initNavbarScroll((value) => {
      scrolled = value;
    });

    return () => {
      cleanupAnimations();
    };
  });
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
  <title>Sani Rahma Azzahra | Master of Psychology Student</title>
  <meta name="description" content="Master of Psychology student at Universitas Gadjah Mada with experience in HR and psychological services. Specializing in clinical psychology, psychological assessment, and mental health advocacy.">
  <meta name="keywords" content="psychology, psychologist, mental health, HR, Yogyakarta, Indonesia, assessment">
  <meta property="og:title" content="Sani Rahma Azzahra | Master of Psychology Student">
  <meta property="og:description" content="Master of Psychology student with expertise in clinical psychology and psychological assessment.">
  <meta property="og:type" content="website">
</svelte:head>

<Navbar {scrolled} />
{@render children()}
<Footer />
