<script lang="ts">
  import { t, locale } from '$lib/i18n';
</script>

<section id="experience" class="experience">
  <!-- Background -->
  <div class="bg-layer">
    <div class="grid-pattern"></div>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="circle circle-1"></div>
    <div class="circle circle-2"></div>
    <div class="watermark">WORK</div>
  </div>

  <div class="container">
    <header class="section-header">
      <span class="label">{$locale === 'en' ? 'My Journey' : 'Perjalanan Saya'}</span>
      <h2 class="title">{$t.experience.title}</h2>
      <div class="decoration">
        <span class="line"></span>
        <span class="diamond">◆</span>
        <span class="line"></span>
      </div>
    </header>

    <div class="timeline">
      {#each $t.experience.items as exp, i}
        <div class="timeline-item {i % 2 === 1 ? 'right' : ''}">
          <div class="marker">
            <div class="dot"></div>
            <div class="pulse"></div>
          </div>
          
          <div class="card">
            <div class="card-header">
              <div class="meta">
                <span class="type">{exp.type}</span>
                <span class="period">{exp.period}</span>
              </div>
              <h3 class="role">{exp.role}</h3>
              <p class="company">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
                </svg>
                {exp.company}
              </p>
            </div>
            
            <p class="description">{exp.description}</p>
            
            <ul class="highlights">
              {#each exp.highlights as highlight}
                <li>
                  <span class="bullet">→</span>
                  {highlight}
                </li>
              {/each}
            </ul>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .experience {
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
  }

  .glow-1 {
    @apply w-[250px] h-[250px] top-[10%] right-[5%];
    background: radial-gradient(circle, rgba(201,168,124,0.12) 0%, transparent 70%);
  }

  .glow-2 {
    @apply w-[200px] h-[200px] bottom-[15%] left-[5%];
    background: radial-gradient(circle, rgba(91,138,114,0.1) 0%, transparent 70%);
  }

  .circle {
    @apply absolute rounded-full hidden md:block;
    border: 1px solid rgba(91,138,114,0.15);
    animation: float 20s ease-in-out infinite;
  }

  .circle-1 { @apply w-20 h-20 top-[20%] left-[15%]; }
  .circle-2 { @apply w-12 h-12 bottom-[30%] right-[20%]; animation-delay: -7s; }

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
    @apply text-center mb-16;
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

  /* Timeline */
  .timeline {
    @apply relative;
  }

  .timeline::before {
    content: '';
    @apply absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2;
    background: linear-gradient(180deg, transparent, rgba(91,138,114,0.3), transparent);
  }

  .timeline-item {
    @apply grid gap-6 mb-8 items-start;
    grid-template-columns: 1fr auto 1fr;
  }

  .timeline-item .card { grid-column: 1; }
  .timeline-item .marker { grid-column: 2; }
  .timeline-item.right .card { grid-column: 3; }

  .marker {
    @apply relative flex items-center justify-center z-10;
  }

  .dot {
    @apply w-4 h-4 rounded-full;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
    border: 3px solid #EAF0EC;
    box-shadow: 0 2px 10px rgba(91,138,114,0.3);
  }

  .pulse {
    @apply absolute w-8 h-8 rounded-full;
    background: rgba(91,138,114,0.2);
    animation: pulse 2s ease-in-out infinite;
  }

  .card {
    @apply p-6 rounded-xl transition-all duration-300;
    background: rgba(255,255,255,0.9);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.1);
    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
  }

  .card:hover {
    @apply -translate-y-1;
    box-shadow: 0 10px 40px rgba(91,138,114,0.12);
    border-color: var(--color-primary-500);
  }

  .card-header { @apply mb-4; }

  .meta {
    @apply flex justify-between items-center flex-wrap gap-2 mb-2;
  }

  .type {
    @apply text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded;
    color: var(--color-primary-500);
    background: rgba(91,138,114,0.1);
  }

  .period {
    @apply text-sm font-medium;
    color: var(--color-text-muted);
  }

  .role {
    @apply text-lg mb-2;
    font-family: var(--font-heading);
    color: var(--color-text);
  }

  .company {
    @apply flex items-center gap-2 text-sm font-medium;
    color: var(--color-primary-500);
  }

  .company svg {
    @apply w-4 h-4 opacity-70;
  }

  .description {
    @apply text-sm italic mb-4 pl-3;
    color: var(--color-text-muted);
    border-left: 2px solid var(--color-accent-500);
  }

  .highlights {
    @apply list-none p-0;
  }

  .highlights li {
    @apply flex gap-2 mb-2 text-sm leading-relaxed;
    color: var(--color-secondary-500);
  }

  .bullet {
    @apply shrink-0 font-semibold;
    color: var(--color-accent-500);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
  }

  @keyframes pulse {
    0%, 100% { transform: scale(0.8); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 0; }
  }

  @media (max-width: 768px) {
    .timeline::before {
      @apply left-5;
    }

    .timeline-item {
      @apply gap-4;
      grid-template-columns: auto 1fr;
    }

    .timeline-item .card,
    .timeline-item.right .card {
      grid-column: 2;
    }

    .timeline-item .marker {
      grid-column: 1;
    }

    .role { @apply text-base; }
  }
</style>
