<script lang="ts">
  import { t, locale } from '$lib/i18n';
</script>

<footer class="footer">
  <div class="container">
    <div class="footer-content">
      <div class="brand">
        <span class="brand-name">Sani<span class="dot">.</span></span>
        <p class="tagline">{$t.hero.subtitle}</p>
      </div>
      
      <div class="social-links">
        <a href={$t.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
        <a href="mailto:{$t.contact.email}" aria-label="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>© {new Date().getFullYear()} Sani Rahma Azzahra. {$t.footer.rights}</p>
    </div>
  </div>
</footer>

<style>
  @reference "tailwindcss";
  .footer {
    @apply py-16 pb-6;
    background: linear-gradient(180deg, #EAF0EC 0%, var(--color-text) 60%);
    color: white;
  }

  .container {
    @apply max-w-6xl mx-auto px-6;
  }

  .footer-content {
    @apply flex justify-between items-center flex-wrap gap-6 pb-8 mb-6;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }

  .brand-name {
    @apply text-2xl font-semibold;
    font-family: var(--font-heading);
  }

  .dot {
    color: var(--color-primary-300);
  }

  .tagline {
    @apply text-sm mt-1 opacity-60;
  }

  .social-links {
    @apply flex gap-4;
  }

  .social-links a {
    @apply flex items-center justify-center w-10 h-10 rounded-full text-white transition-all duration-200;
    background: rgba(255,255,255,0.1);
  }

  .social-links a:hover {
    @apply -translate-y-0.5;
    background: var(--color-primary-500);
  }

  .social-links svg {
    @apply w-5 h-5;
  }

  .footer-bottom {
    @apply text-center;
  }

  .footer-bottom p {
    @apply text-sm opacity-50;
  }

  @media (max-width: 768px) {
    .footer-content {
      @apply flex-col text-center;
    }
  }
</style>
