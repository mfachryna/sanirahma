<script lang="ts">
  import { locale, toggleLocale, t } from '$lib/i18n';
  import { profile } from '$lib/data/profile';

  let { scrolled = false }: { scrolled?: boolean } = $props();
  let mobileMenuOpen = $state(false);

  const navLinks = [
    { href: '#about', key: 'about' as const },
    { href: '#experience', key: 'experience' as const },
    { href: '#skills', key: 'skills' as const },
    { href: '#education', key: 'education' as const },
    { href: '#contact', key: 'contact' as const }
  ];

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }
</script>

<nav class="navbar {scrolled ? 'scrolled' : ''}">
  <div class="navbar-container">
    <a href="/" class="logo">
      <span class="logo-text">{profile.personal.name.split(' ')[0]}</span>
      <span class="logo-dot">.</span>
    </a>

    <div class="nav-links {mobileMenuOpen ? 'open' : ''}">
      {#each navLinks as link}
        <a href={link.href} class="nav-link" onclick={closeMobileMenu}>
          {$t.nav[link.key]}
        </a>
      {/each}
      
      <button class="lang-toggle" onclick={toggleLocale} aria-label="Toggle language">
        <span class={$locale === 'en' ? 'active' : ''}>EN</span>
        <span class="divider">|</span>
        <span class={$locale === 'id' ? 'active' : ''}>ID</span>
      </button>
    </div>

    <button class="mobile-toggle" onclick={toggleMobileMenu} aria-label="Toggle menu">
      <span class="hamburger {mobileMenuOpen ? 'open' : ''}"></span>
    </button>
  </div>
</nav>

<style>
  @reference "tailwindcss";
  .navbar {
    @apply fixed top-0 left-0 right-0 z-[1000] py-4 transition-all duration-300;
  }

  .navbar.scrolled {
    @apply py-3;
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .navbar-container {
    @apply max-w-6xl mx-auto px-6 flex items-center justify-between;
  }

  .logo {
    @apply text-xl font-semibold no-underline;
    font-family: var(--font-heading);
    color: var(--color-text);
  }

  .logo-dot {
    color: var(--color-primary-500);
  }

  .nav-links {
    @apply flex items-center gap-8;
  }

  .nav-link {
    @apply relative text-sm font-medium no-underline transition-colors duration-200;
    color: var(--color-secondary-500);
  }

  .nav-link::after {
    content: '';
    @apply absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-200;
    background: var(--color-primary-500);
  }

  .nav-link:hover {
    color: var(--color-primary-500);
  }

  .nav-link:hover::after {
    @apply w-full;
  }

  .lang-toggle {
    @apply flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold cursor-pointer border-none transition-all duration-200;
    background: rgba(91, 138, 114, 0.1);
  }

  .lang-toggle:hover {
    background: var(--color-primary-100);
  }

  .lang-toggle span {
    color: var(--color-text-muted);
    @apply transition-colors duration-200;
  }

  .lang-toggle span.active {
    color: var(--color-primary-500);
  }

  .lang-toggle .divider {
    color: var(--color-border);
  }

  .mobile-toggle {
    @apply hidden p-2 bg-transparent border-none cursor-pointer;
  }

  .hamburger {
    @apply block w-6 h-0.5 relative transition-all duration-200;
    background: var(--color-text);
  }

  .hamburger::before,
  .hamburger::after {
    content: '';
    @apply absolute left-0 w-6 h-0.5 transition-all duration-200;
    background: var(--color-text);
  }

  .hamburger::before { @apply -top-2; }
  .hamburger::after { @apply -bottom-2; }

  .hamburger.open {
    @apply bg-transparent;
  }

  .hamburger.open::before {
    @apply top-0 rotate-45;
  }

  .hamburger.open::after {
    @apply bottom-0 -rotate-45;
  }

  @media (max-width: 768px) {
    .mobile-toggle {
      @apply block;
    }

    .nav-links {
      @apply fixed top-[60px] left-0 right-0 bottom-0 flex-col p-8 gap-6 translate-x-full transition-transform duration-300;
      background: var(--color-surface);
    }

    .nav-links.open {
      @apply translate-x-0;
    }

    .nav-link {
      @apply text-lg;
    }
  }
</style>
