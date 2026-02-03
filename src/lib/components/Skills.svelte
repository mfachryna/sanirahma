<script lang="ts">
  import { t, locale } from '$lib/i18n';
</script>

<section id="skills" class="skills">
  <!-- Background -->
  <div class="bg-layer">
    <div class="grid-pattern"></div>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="circle circle-1"></div>
    <div class="circle circle-2"></div>
    <div class="watermark">SKILLS</div>
  </div>

  <div class="container">
    <header class="section-header">
      <span class="label">{$locale === 'en' ? 'My Expertise' : 'Keahlian Saya'}</span>
      <h2 class="title">{$t.skills.title}</h2>
      <div class="decoration">
        <span class="line"></span>
        <span class="diamond">◆</span>
        <span class="line"></span>
      </div>
    </header>

    <div class="skills-grid">
      <!-- HR & Digital Tools -->
      <div class="skill-category">
        <h3 class="category-title">
          <span class="icon">💼</span>
          {$t.skills.categories.hr}
        </h3>
        <div class="skill-tags">
          {#each $t.skills.items.hr as skill}
            <span class="tag">{skill}</span>
          {/each}
        </div>
      </div>

      <!-- Psychological Assessment -->
      <div class="skill-category">
        <h3 class="category-title">
          <span class="icon">🧠</span>
          {$t.skills.categories.psychological}
        </h3>
        <div class="skill-tags">
          {#each $t.skills.items.psychological as skill}
            <span class="tag">{skill}</span>
          {/each}
        </div>
      </div>

      <!-- Data Analysis -->
      <div class="skill-category">
        <h3 class="category-title">
          <span class="icon">📊</span>
          {$t.skills.categories.data}
        </h3>
        <div class="skill-tags">
          {#each $t.skills.items.data as skill}
            <span class="tag">{skill}</span>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .skills {
    @apply relative overflow-hidden py-20 px-6;
    background: #EAF0EC;
  }

  /* Background */
  .bg-layer {
    @apply absolute inset-0 pointer-events-none;
  }

  .grid-pattern {
    @apply absolute inset-0;
    background-image: linear-gradient(rgba(91,138,114,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(91,138,114,0.03) 1px, transparent 1px);
    background-size: 50px 50px;
  }

  .glow {
    @apply absolute rounded-full;
    filter: blur(60px);
  }

  .glow-1 {
    @apply w-[300px] h-[300px] top-[10%] left-[20%];
    background: rgba(91,138,114,0.12);
  }

  .glow-2 {
    @apply w-[250px] h-[250px] bottom-[20%] right-[15%];
    background: rgba(201,168,124,0.12);
  }

  .circle {
    @apply absolute rounded-full hidden md:block;
    border: 1px solid rgba(91,138,114,0.15);
    animation: float 20s ease-in-out infinite;
  }

  .circle-1 { @apply w-20 h-20 top-[15%] right-[15%]; }
  .circle-2 { @apply w-14 h-14 bottom-[25%] left-[10%]; animation-delay: -7s; }

  .watermark {
    @apply absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold whitespace-nowrap select-none;
    font-family: var(--font-heading);
    font-size: clamp(80px, 15vw, 200px);
    color: var(--color-primary-500);
    opacity: 0.02;
  }

  /* Header */
  .container {
    @apply max-w-5xl mx-auto relative z-10;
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

  /* Skills Grid */
  .skills-grid {
    @apply grid md:grid-cols-3 gap-6;
  }

  .skill-category {
    @apply p-6 rounded-2xl transition-all duration-300;
    background: rgba(255,255,255,0.8);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.1);
  }

  .skill-category:hover {
    @apply -translate-y-1;
    box-shadow: 0 15px 40px rgba(91,138,114,0.1);
    border-color: var(--color-primary-500);
  }

  .category-title {
    @apply flex items-center gap-3 text-lg font-semibold mb-4 pb-4;
    font-family: var(--font-heading);
    color: var(--color-text);
    border-bottom: 1px solid rgba(91,138,114,0.1);
  }

  .icon {
    @apply text-xl;
  }

  .skill-tags {
    @apply flex flex-wrap gap-2;
  }

  .tag {
    @apply px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200;
    background: rgba(91,138,114,0.08);
    color: var(--color-text);
  }

  .tag:hover {
    background: var(--color-primary-500);
    @apply text-white -translate-y-0.5;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
  }

  @media (max-width: 768px) {
    .skills-grid { @apply grid-cols-1; }
  }
</style>
