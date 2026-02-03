<script lang="ts">
  import { t, locale } from '$lib/i18n';
</script>

<section id="about" class="about">
  <!-- Background -->
  <div class="bg-layer">
    <div class="grid-pattern"></div>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="circle circle-1"></div>
    <div class="circle circle-2"></div>
    <div class="watermark">ABOUT</div>
  </div>

  <div class="container">
    <header class="section-header">
      <span class="label">{$locale === 'en' ? 'Get to know me' : 'Kenali Saya'}</span>
      <h2 class="title">{$t.about.title}</h2>
      <div class="decoration">
        <span class="line"></span>
        <span class="diamond">◆</span>
        <span class="line"></span>
      </div>
    </header>

    <div class="content">
      <div class="summary-card">
        <span class="quote">"</span>
        <p class="summary">{$t.about.summary}</p>
      </div>

      <div class="highlights">
        <h3 class="highlights-title">
          <span class="icon">✦</span>
          {$locale === 'en' ? 'Focus Areas' : 'Bidang Fokus'}
        </h3>
        <div class="highlights-grid">
          {#each $t.about.highlights as highlight, i}
            <div class="highlight-card">
              <span class="number">0{i + 1}</span>
              <span class="text">{highlight}</span>
              <div class="hover-bg"></div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .about {
    @apply relative overflow-hidden py-20 px-6;
    background: #EAF0EC;
  }

  /* Background */
  .bg-layer {
    @apply absolute inset-0 pointer-events-none overflow-hidden;
  }

  .grid-pattern {
    @apply absolute inset-0;
    background-image: linear-gradient(rgba(91,138,114,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(91,138,114,0.03) 1px, transparent 1px);
    background-size: 50px 50px;
  }

  .glow {
    @apply absolute rounded-full opacity-50;
  }

  .glow-1 {
    @apply w-[400px] h-[400px] -top-24 -left-24;
    background: radial-gradient(circle, rgba(91,138,114,0.08) 0%, transparent 70%);
  }

  .glow-2 {
    @apply w-[300px] h-[300px] bottom-0 -right-12;
    background: radial-gradient(circle, rgba(201,168,124,0.1) 0%, transparent 70%);
  }

  .circle {
    @apply absolute rounded-full hidden md:block;
    border: 1px solid rgba(91,138,114,0.15);
    animation: float 20s ease-in-out infinite;
  }

  .circle-1 {
    @apply w-24 h-24 top-[15%] right-[10%];
  }

  .circle-2 {
    @apply w-14 h-14 bottom-[25%] left-[8%];
    animation-delay: -7s;
  }

  .watermark {
    @apply absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold whitespace-nowrap select-none;
    font-family: var(--font-heading);
    font-size: clamp(100px, 20vw, 250px);
    color: var(--color-primary-500);
    opacity: 0.02;
  }

  /* Header */
  .container {
    @apply max-w-4xl mx-auto relative z-10;
  }

  .section-header {
    @apply text-center mb-12;
  }

  .label {
    @apply inline-block px-4 py-2 text-sm font-medium rounded-full mb-4 uppercase tracking-wider;
    color: var(--color-primary-500);
    background: rgba(91,138,114,0.1);
  }

  .title {
    @apply text-4xl mb-4;
    font-family: var(--font-heading);
    background: linear-gradient(135deg, var(--color-text) 0%, var(--color-primary-700) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .decoration {
    @apply flex items-center justify-center gap-3;
  }

  .line {
    @apply w-12 h-px;
    background: linear-gradient(90deg, transparent, var(--color-primary-500));
  }

  .line:last-child {
    background: linear-gradient(90deg, var(--color-primary-500), transparent);
  }

  .diamond {
    @apply text-sm;
    color: var(--color-accent-500);
  }

  /* Content */
  .content {
    @apply max-w-3xl mx-auto;
  }

  .summary-card {
    @apply relative p-10 rounded-2xl mb-10;
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.5);
    box-shadow: 0 4px 6px rgba(0,0,0,0.02), 0 20px 40px rgba(91,138,114,0.08);
  }

  .quote {
    @apply absolute top-4 left-6 leading-none opacity-15;
    font-family: var(--font-heading);
    font-size: 80px;
    color: var(--color-primary-500);
  }

  .summary {
    @apply text-lg leading-relaxed text-center relative z-10;
    color: var(--color-secondary-500);
  }

  .highlights-title {
    @apply flex items-center justify-center gap-2 text-xl mb-6;
    font-family: var(--font-heading);
    color: var(--color-text);
  }

  .highlights-title .icon {
    color: var(--color-accent-500);
  }

  .highlights-grid {
    @apply grid grid-cols-2 md:grid-cols-4 gap-4;
  }

  .highlight-card {
    @apply relative p-5 rounded-xl overflow-hidden transition-all duration-300 cursor-default;
    background: rgba(255,255,255,0.8);
    border: 1px solid rgba(91,138,114,0.1);
  }

  .highlight-card:hover {
    @apply -translate-y-1;
    box-shadow: 0 10px 30px rgba(91,138,114,0.15);
    border-color: var(--color-primary-500);
  }

  .highlight-card:hover .hover-bg {
    @apply translate-x-0;
  }

  .highlight-card:hover .number,
  .highlight-card:hover .text {
    @apply text-white;
  }

  .number {
    @apply block text-3xl font-bold opacity-30 relative z-10 transition-colors duration-300;
    font-family: var(--font-heading);
    color: var(--color-primary-500);
  }

  .text {
    @apply block text-sm font-medium relative z-10 transition-colors duration-300;
    color: var(--color-text);
  }

  .hover-bg {
    @apply absolute inset-0 -translate-x-full transition-transform duration-300;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(10deg); }
  }

  @media (max-width: 768px) {
    .summary-card { @apply p-6; }
    .quote { @apply text-5xl; }
    .summary { @apply text-base; }
    .highlights-grid { @apply grid-cols-2; }
  }

  @media (max-width: 480px) {
    .highlights-grid { @apply grid-cols-1; }
  }
</style>
