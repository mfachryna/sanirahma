<script lang="ts">
  import { t, locale } from '$lib/i18n';
</script>

<section id="education" class="education">
  <!-- Background -->
  <div class="bg-layer">
    <div class="grid-pattern"></div>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="circle circle-1"></div>
    <div class="circle circle-2"></div>
    <div class="watermark">STUDY</div>
  </div>

  <div class="container">
    <header class="section-header">
      <span class="label">{$locale === 'en' ? 'My Learning' : 'Pembelajaran Saya'}</span>
      <h2 class="title">{$t.education.title}</h2>
      <div class="decoration">
        <span class="line"></span>
        <span class="diamond">◆</span>
        <span class="line"></span>
      </div>
    </header>

    <div class="edu-grid">
      {#each $t.education.items as edu}
        <div class="edu-card">
          <div class="accent-bar"></div>
          
          <div class="card-header">
            <div class="icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
              </svg>
            </div>
            <div>
              <h3 class="institution">{edu.institution}</h3>
              <p class="location">{edu.location}</p>
            </div>
          </div>
          
          <div class="card-body">
            <p class="degree">{edu.degree}</p>
            <div class="meta">
              <span class="period">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" fill="none" stroke="currentColor" stroke-width="2"/>
                  <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/>
                  <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/>
                  <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
                </svg>
                {edu.period}
              </span>
              {#if edu.gpa}
                <span class="gpa">GPA: {edu.gpa}</span>
              {/if}
            </div>
          </div>

          <ul class="highlights">
            {#each edu.highlights as highlight}
              <li>
                <span class="check">✓</span>
                {highlight}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .education {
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
    @apply w-[300px] h-[300px] top-[10%] left-[10%];
    background: rgba(91,138,114,0.12);
  }

  .glow-2 {
    @apply w-[250px] h-[250px] bottom-[15%] right-[10%];
    background: rgba(201,168,124,0.12);
  }

  .circle {
    @apply absolute rounded-full hidden md:block;
    border: 1px solid rgba(91,138,114,0.15);
    animation: float 20s ease-in-out infinite;
  }

  .circle-1 { @apply w-24 h-24 top-[15%] right-[15%]; }
  .circle-2 { @apply w-14 h-14 bottom-[25%] left-[12%]; animation-delay: -7s; }

  .watermark {
    @apply absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold whitespace-nowrap select-none;
    font-family: var(--font-heading);
    font-size: clamp(80px, 15vw, 200px);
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

  /* Grid */
  .edu-grid {
    @apply grid md:grid-cols-2 gap-6;
  }

  .edu-card {
    @apply relative p-6 rounded-2xl overflow-hidden transition-all duration-300;
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.1);
    box-shadow: 0 10px 40px rgba(0,0,0,0.04);
  }

  .edu-card:hover {
    @apply -translate-y-1.5;
    box-shadow: 0 20px 50px rgba(91,138,114,0.12);
    border-color: var(--color-primary-500);
  }

  .accent-bar {
    @apply absolute top-0 left-0 right-0 h-1;
    background: linear-gradient(90deg, var(--color-primary-500), var(--color-accent-500));
  }

  .card-header {
    @apply flex items-start gap-4 mb-4;
  }

  .icon-box {
    @apply shrink-0 w-14 h-14 flex items-center justify-center text-white rounded-xl;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
  }

  .icon-box svg {
    @apply w-7 h-7;
  }

  .institution {
    @apply text-lg mb-1;
    font-family: var(--font-heading);
    color: var(--color-text);
  }

  .location {
    @apply text-sm;
    color: var(--color-text-muted);
  }

  .card-body {
    @apply mb-4 pb-4;
    border-bottom: 1px solid var(--color-border);
  }

  .degree {
    @apply text-base font-semibold mb-3;
    color: var(--color-primary-500);
  }

  .meta {
    @apply flex flex-wrap gap-4 text-sm;
  }

  .period {
    @apply flex items-center gap-2;
    color: var(--color-secondary-500);
  }

  .period svg {
    @apply w-3.5 h-3.5 opacity-60;
  }

  .gpa {
    @apply font-semibold px-2 py-0.5 rounded;
    color: var(--color-accent-500);
    background: rgba(201,168,124,0.15);
  }

  .highlights {
    @apply list-none p-0;
  }

  .highlights li {
    @apply flex gap-2 mb-2 text-sm leading-relaxed;
    color: var(--color-secondary-500);
  }

  .check {
    @apply shrink-0 font-semibold;
    color: var(--color-primary-500);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
  }

  @media (max-width: 768px) {
    .edu-grid { @apply grid-cols-1; }
    .card-header { @apply flex-col gap-3; }
    .icon-box { @apply w-12 h-12; }
    .icon-box svg { @apply w-6 h-6; }
    .institution { @apply text-base; }
  }
</style>
