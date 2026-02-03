<script lang="ts">
  import { t, locale } from '$lib/i18n';
  
  let formData = $state({
    name: '',
    email: '',
    message: ''
  });
  
  let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  async function handleSubmit(e: Event) {
    e.preventDefault();
    status = 'sending';
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        status = 'success';
        formData = { name: '', email: '', message: '' };
        setTimeout(() => status = 'idle', 3000);
      } else {
        throw new Error('Failed');
      }
    } catch {
      status = 'error';
      setTimeout(() => status = 'idle', 3000);
    }
  }
</script>

<section id="contact" class="contact">
  <!-- Background -->
  <div class="bg-layer">
    <div class="grid-pattern"></div>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div class="circle circle-1"></div>
    <div class="circle circle-2"></div>
    <div class="watermark">CONTACT</div>
  </div>

  <div class="container">
    <header class="section-header">
      <span class="label">{$locale === 'en' ? 'Get in Touch' : 'Hubungi Saya'}</span>
      <h2 class="title">{$t.contact.title}</h2>
      <div class="decoration">
        <span class="line"></span>
        <span class="diamond">◆</span>
        <span class="line"></span>
      </div>
      <p class="subtitle">{$t.contact.subtitle}</p>
    </header>

    <div class="contact-grid">
      <!-- Info -->
      <div class="contact-info">
        <div class="info-card">
          <a href="mailto:{$t.contact.email}" class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <span class="info-label">Email</span>
              <span class="info-value">{$t.contact.email}</span>
            </div>
          </a>
          
          <a href="tel:{$t.contact.phone}" class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <span class="info-label">Phone</span>
              <span class="info-value">{$t.contact.phone}</span>
            </div>
          </a>
          
          <a href={$t.contact.linkedin} target="_blank" rel="noopener noreferrer" class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </div>
            <div>
              <span class="info-label">LinkedIn</span>
              <span class="info-value">sanirahmaa</span>
            </div>
          </a>
        </div>
      </div>

      <!-- Form -->
      <form class="contact-form" onsubmit={handleSubmit}>
        <div class="form-group">
          <input 
            type="text" 
            placeholder={$t.contact.form.name}
            bind:value={formData.name}
            required
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <input 
            type="email" 
            placeholder={$t.contact.form.email}
            bind:value={formData.email}
            required
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <textarea 
            placeholder={$t.contact.form.message}
            bind:value={formData.message}
            required
            rows="5"
            class="form-input"
          ></textarea>
        </div>
        
        <button type="submit" class="submit-btn" disabled={status === 'sending'}>
          {#if status === 'sending'}
            {$t.contact.form.sending}
          {:else if status === 'success'}
            {$t.contact.form.success}
          {:else if status === 'error'}
            {$t.contact.form.error}
          {:else}
            {$t.contact.form.send}
          {/if}
        </button>
      </form>
    </div>
  </div>
</section>

<style>
  @reference "tailwindcss";
  .contact {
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
    @apply w-[300px] h-[300px] top-[10%] right-[10%];
    background: rgba(91,138,114,0.12);
  }

  .glow-2 {
    @apply w-[250px] h-[250px] bottom-[15%] left-[10%];
    background: rgba(201,168,124,0.12);
  }

  .circle {
    @apply absolute rounded-full hidden md:block;
    border: 1px solid rgba(91,138,114,0.15);
    animation: float 20s ease-in-out infinite;
  }

  .circle-1 { @apply w-24 h-24 top-[20%] left-[10%]; }
  .circle-2 { @apply w-16 h-16 bottom-[30%] right-[15%]; animation-delay: -7s; }

  .watermark {
    @apply absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold whitespace-nowrap select-none;
    font-family: var(--font-heading);
    font-size: clamp(60px, 12vw, 150px);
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
    @apply flex items-center justify-center gap-3 mb-4;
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

  .subtitle {
    @apply text-lg max-w-lg mx-auto;
    color: var(--color-secondary-500);
  }

  /* Grid */
  .contact-grid {
    @apply grid md:grid-cols-2 gap-8;
  }

  /* Info */
  .info-card {
    @apply p-6 rounded-2xl space-y-4;
    background: rgba(255,255,255,0.8);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.1);
  }

  .info-item {
    @apply flex items-center gap-4 p-4 rounded-xl transition-all duration-300 no-underline;
  }

  .info-item:hover {
    background: rgba(91,138,114,0.08);
  }

  .info-icon {
    @apply shrink-0 w-12 h-12 flex items-center justify-center rounded-xl text-white;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
  }

  .info-icon svg {
    @apply w-5 h-5;
  }

  .info-label {
    @apply block text-xs font-medium uppercase tracking-wider mb-0.5;
    color: var(--color-text-muted);
  }

  .info-value {
    @apply block font-medium;
    color: var(--color-text);
  }

  /* Form */
  .contact-form {
    @apply p-6 rounded-2xl space-y-4;
    background: rgba(255,255,255,0.8);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(91,138,114,0.1);
  }

  .form-input {
    @apply w-full px-4 py-3 rounded-xl text-base transition-all duration-200 outline-none resize-none;
    background: rgba(255,255,255,0.9);
    border: 1px solid rgba(91,138,114,0.2);
    color: var(--color-text);
  }

  .form-input::placeholder {
    color: var(--color-text-muted);
  }

  .form-input:focus {
    border-color: var(--color-primary-500);
    box-shadow: 0 0 0 3px rgba(91,138,114,0.1);
  }

  .submit-btn {
    @apply w-full py-4 rounded-xl text-base font-semibold text-white cursor-pointer transition-all duration-300 border-none;
    background: linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700));
    box-shadow: 0 4px 15px rgba(91,138,114,0.3);
  }

  .submit-btn:hover:not(:disabled) {
    @apply -translate-y-0.5;
    box-shadow: 0 8px 25px rgba(91,138,114,0.35);
  }

  .submit-btn:disabled {
    @apply opacity-70 cursor-not-allowed;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
  }

  @media (max-width: 768px) {
    .contact-grid { @apply grid-cols-1; }
  }
</style>
