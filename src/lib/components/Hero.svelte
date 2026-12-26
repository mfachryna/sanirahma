<script lang="ts">
  import { t, locale } from '$lib/i18n';
  import { onMount, onDestroy } from 'svelte';

  const profileImages = [
    '/images/profile-1.webp',
    '/images/profile-2.webp'
  ];
  
  let currentImageIndex = $state(0);
  let intervalId: ReturnType<typeof setInterval>;

  onMount(() => {
    intervalId = setInterval(() => {
      currentImageIndex = (currentImageIndex + 1) % profileImages.length;
    }, 4000);
  });

  onDestroy(() => {
    if (intervalId) clearInterval(intervalId);
  });
</script>

<section id="hero" class="hero">
  <!-- Background -->
  <div class="hero-bg">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
  </div>
  <div class="dots-pattern"></div>

  <!-- Content -->
  <div class="hero-content">
    <!-- Profile Image -->
    <div class="profile-section">
      <div class="profile-container">
        <div class="profile-glow"></div>
        <div class="profile-frame">
          {#each profileImages as img, i}
            <img 
              src={img} 
              alt="Sani Rahma Azzahra" 
              class="profile-img {currentImageIndex === i ? 'active' : ''}"
            />
          {/each}
        </div>
        <div class="profile-dots">
          {#each profileImages as _, i}
            <button 
              class="dot {currentImageIndex === i ? 'active' : ''}"
              onclick={() => currentImageIndex = i}
              aria-label="View image {i + 1}"
            ></button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Text -->
    <div class="text-section">
      <p class="greeting">{$t.hero.greeting}</p>
      
      <h1 class="name">
        <span class="first">Sani Rahma</span>
        <span class="last">Azzahra</span>
      </h1>
      
      <p class="title">
        {$t.hero.subtitle}
      </p>
      
      <div class="tagline">
        <span class="icon">✦</span>
        <span>{$t.hero.tagline}</span>
      </div>

      <div class="location">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
        <span>Yogyakarta, Indonesia</span>
      </div>

      <!-- CTA -->
      <div class="cta-group">
        <a href="#contact" class="btn-primary">
          <span>{$t.hero.cta}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/sanirahmaa" target="_blank" rel="noopener noreferrer" class="btn-secondary">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
          <span>LinkedIn</span>
        </a>
      </div>

      <!-- Current Roles -->
      <a href="#experience" class="current-card">
        <div class="current-header">
          <span class="current-label">
            <span class="live-dot"></span>
            {$t.hero.current.label}
          </span>
          <svg class="current-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
        <div class="current-grid">
          {#each $t.hero.current.items as item}
            <div class="current-item">
              <span class="current-role">{item.role}</span>
              <span class="current-org">{item.org}</span>
            </div>
          {/each}
        </div>
      </a>
    </div>
  </div>

  <!-- Scroll indicator -->
  <div class="scroll-indicator">
    <span>{$locale === 'en' ? 'Scroll to explore' : 'Gulir untuk menjelajah'}</span>
    <div class="scroll-line">
      <div class="scroll-dot"></div>
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .hero {
    @apply relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16;
    background: linear-gradient(180deg, #F8FAF9 0%, #F2F7F4 40%, #EEF4F0 70%, #EAF0EC 100%);
  }

  /* Background */
  .hero-bg {
    @apply absolute inset-0 overflow-hidden pointer-events-none;
  }

  .orb {
    @apply absolute rounded-full opacity-50;
    filter: blur(80px);
    animation: float-slow 20s ease-in-out infinite;
  }

  .orb-1 {
    @apply w-[500px] h-[500px] -top-36 -right-24;
    background: radial-gradient(circle, rgba(91,138,114,0.35) 0%, transparent 70%);
  }

  .orb-2 {
    @apply w-[350px] h-[350px] bottom-[15%] -left-20;
    background: radial-gradient(circle, rgba(201,168,124,0.25) 0%, transparent 70%);
    animation-delay: -7s;
  }

  .orb-3 {
    @apply w-[250px] h-[250px] top-1/2 left-[30%];
    background: radial-gradient(circle, rgba(139,126,116,0.2) 0%, transparent 70%);
    animation-delay: -14s;
  }

  .dots-pattern {
    @apply absolute inset-0 pointer-events-none;
    background-image: radial-gradient(rgba(91,138,114,0.08) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  /* Content */
  .hero-content {
    @apply relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-center;
  }

  /* Profile */
  .profile-section {
    @apply flex justify-center items-center order-first lg:order-none;
  }

  .profile-container {
    @apply relative w-[180px] h-[230px] sm:w-[220px] sm:h-[280px] lg:w-[300px] lg:h-[380px];
  }

  .profile-glow {
    @apply absolute -inset-8 -z-10;
    background: radial-gradient(circle at center, rgba(91,138,114,0.25) 0%, transparent 60%);
    filter: blur(30px);
    animation: pulse-glow 4s ease-in-out infinite;
  }

  .profile-frame {
    @apply relative w-full h-full overflow-hidden;
    border-radius: 30% 70% 70% 30% / 60% 40% 60% 40%;
    background: linear-gradient(135deg, #EDF5F1, #F5F3F0);
    box-shadow: 0 20px 60px rgba(91,138,114,0.2), inset 0 0 0 3px rgba(255,255,255,0.5);
  }

  .profile-img {
    @apply absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-105 transition-all duration-700 ease-out;
  }

  .profile-img.active {
    @apply opacity-100 scale-100;
  }

  .profile-dots {
    @apply absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2;
  }

  .dot {
    @apply w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-all duration-200;
    background: rgba(91,138,114,0.3);
  }

  .dot.active {
    @apply scale-125;
    background: var(--color-primary-500);
  }

  .dot:hover {
    background: var(--color-primary-500);
  }

  /* Text */
  .text-section {
    @apply text-center lg:text-left;
  }

  .greeting {
    @apply inline-flex items-center gap-2 px-4 py-2 text-lg font-medium rounded-full mb-3;
    color: var(--color-primary-500);
    background: rgba(91,138,114,0.1);
  }

  .name {
    @apply text-[clamp(1.8rem,5vw,3.5rem)] font-bold leading-tight mb-4;
  }

  .name .first {
    @apply block;
    color: var(--color-text);
  }

  .name .last {
    @apply relative block;
    color: var(--color-primary-500);
  }

  .name .last::after {
    content: '';
    @apply absolute bottom-1 left-0 w-full h-2 -z-10 rounded;
    background: rgba(201,168,124,0.3);
  }

  .title {
    @apply text-xl mb-4;
    color: var(--color-secondary-500);
  }

  .tagline {
    @apply inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm mb-4;
    background: linear-gradient(135deg, rgba(201,168,124,0.2), rgba(91,138,114,0.1));
    color: var(--color-secondary-500);
  }

  .tagline .icon {
    color: var(--color-accent-500);
  }

  .location {
    @apply flex items-center gap-2 text-sm mb-6 justify-center lg:justify-start;
    color: var(--color-text-muted);
  }

  .location svg {
    @apply w-[18px] h-[18px];
    color: var(--color-primary-500);
  }

  /* CTA */
  .cta-group {
    @apply flex gap-4 flex-wrap mb-6 justify-center lg:justify-start;
  }

  .btn-primary {
    @apply inline-flex items-center gap-2 px-5 py-3 text-white font-medium rounded-full text-sm transition-all;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
    box-shadow: 0 4px 15px rgba(91,138,114,0.3);
  }

  .btn-primary:hover {
    @apply -translate-y-1;
    box-shadow: 0 8px 25px rgba(91,138,114,0.4);
  }

  .btn-primary svg {
    @apply w-4 h-4;
  }

  .btn-secondary {
    @apply inline-flex items-center gap-2 px-5 py-3 font-medium rounded-full text-sm transition-all backdrop-blur-sm;
    background: rgba(255,255,255,0.7);
    border: 1px solid rgba(91,138,114,0.2);
    color: var(--color-text);
  }

  .btn-secondary:hover {
    @apply -translate-y-0.5;
    background: rgba(255,255,255,0.9);
    border-color: var(--color-primary-500);
  }

  .btn-secondary svg {
    @apply w-[18px] h-[18px];
  }

  /* Current Roles */
  .current-card {
    @apply block w-full p-4 rounded-xl text-left transition-all duration-300 no-underline;
    background: rgba(255,255,255,0.78);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.14);
    box-shadow: 0 4px 20px rgba(91,138,114,0.05);
  }

  .current-card:hover {
    @apply -translate-y-0.5;
    background: rgba(255,255,255,0.92);
    border-color: rgba(91,138,114,0.35);
    box-shadow: 0 10px 30px rgba(91,138,114,0.1);
  }

  .current-header {
    @apply flex items-center justify-between mb-3;
  }

  .current-label {
    @apply inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest;
    color: var(--color-primary-500);
  }

  .live-dot {
    @apply relative w-2 h-2 rounded-full;
    background: var(--color-primary-500);
  }

  .live-dot::after {
    content: '';
    @apply absolute inset-0 rounded-full;
    background: var(--color-primary-500);
    animation: live-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  .current-arrow {
    @apply w-4 h-4 transition-transform duration-300;
    color: var(--color-text-muted);
  }

  .current-card:hover .current-arrow {
    @apply translate-x-1;
    color: var(--color-primary-500);
  }

  .current-grid {
    @apply grid grid-cols-1 sm:grid-cols-2 gap-3;
  }

  .current-item {
    @apply flex flex-col gap-0.5 pl-3;
    border-left: 2px solid rgba(201,168,124,0.55);
  }

  .current-role {
    @apply text-sm font-semibold leading-snug;
    color: var(--color-text);
  }

  .current-org {
    @apply text-xs;
    color: var(--color-text-muted);
  }

  /* Scroll indicator */
  .scroll-indicator {
    @apply absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-widest hidden lg:flex;
    color: var(--color-text-muted);
  }

  .scroll-line {
    @apply relative w-px h-10;
    background: linear-gradient(180deg, var(--color-primary-500), transparent);
  }

  .scroll-dot {
    @apply absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full;
    background: var(--color-primary-500);
    animation: scroll-bounce 2s ease-in-out infinite;
  }

  /* Animations */
  @keyframes float-slow {
    0%, 100% { transform: translate(0, 0) scale(1); }
    25% { transform: translate(30px, -30px) scale(1.05); }
    50% { transform: translate(-20px, 20px) scale(0.95); }
    75% { transform: translate(20px, 10px) scale(1.02); }
  }

  @keyframes pulse-glow {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
  }

  @keyframes scroll-bounce {
    0%, 100% { top: 0; opacity: 1; }
    50% { top: 25px; opacity: 0.5; }
  }

  @keyframes live-ping {
    75%, 100% { transform: scale(2.2); opacity: 0; }
  }
</style>
