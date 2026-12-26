// GSAP Animation utilities for calm, professional animations
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Faster animation settings - reduced delay and duration
const defaultEase = 'power2.out';
const defaultDuration = 0.5; // Reduced from 0.8

/**
 * Initialize scroll-triggered fade-in animations for elements
 */
export function initScrollAnimations() {
  if (typeof window === 'undefined') return;

  // Fade in and slide up for section headers - faster trigger
  gsap.utils.toArray('.section-header').forEach((element) => {
    gsap.fromTo(
      element as Element,
      { opacity: 0, y: 25 }, // Reduced movement
      {
        opacity: 1,
        y: 0,
        duration: defaultDuration,
        ease: defaultEase,
        scrollTrigger: {
          trigger: element as Element,
          start: 'top 92%', // Trigger earlier
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Staggered card animations - reduced delay
  gsap.utils.toArray('.card, .timeline-item, .highlight-card, .skill-category, .edu-card, .info-card').forEach((element, i) => {
    gsap.fromTo(
      element as Element,
      { opacity: 0, y: 20 }, // Reduced movement
      {
        opacity: 1,
        y: 0,
        duration: 0.4, // Faster
        delay: (i % 4) * 0.05, // Reduced stagger delay from 0.1 to 0.05
        ease: defaultEase,
        scrollTrigger: {
          trigger: element as Element,
          start: 'top 95%', // Trigger earlier
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Pill tags fade in with stagger - faster
  gsap.utils.toArray('.skill-tags').forEach((container) => {
    const tags = (container as Element).querySelectorAll('.tag');
    gsap.fromTo(
      tags,
      { opacity: 0, scale: 0.9 }, // Less dramatic scale
      {
        opacity: 1,
        scale: 1,
        duration: 0.3, // Faster
        stagger: 0.03, // Reduced from 0.05
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: container as Element,
          start: 'top 92%',
          toggleActions: 'play none none none'
        }
      }
    );
  });
}

/**
 * Hero section entrance animation - faster
 */
export function animateHero() {
  if (typeof window === 'undefined') return;

  const tl = gsap.timeline({ delay: 0.1 }); // Reduced from 0.3

  // Decorative elements
  tl.fromTo(
    '.orb',
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 0.5, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
    0
  );

  // Profile section
  tl.fromTo(
    '.profile-section',
    { opacity: 0, scale: 0.95 },
    { opacity: 1, scale: 1, duration: 0.5, ease: defaultEase },
    0.1
  );

  // Text content - all start almost simultaneously
  tl.fromTo(
    '.greeting',
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.4, ease: defaultEase },
    0.15
  );

  tl.fromTo(
    '.name',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
    0.2
  );

  tl.fromTo(
    '.title, .tagline',
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.4, ease: defaultEase, stagger: 0.05 },
    0.3
  );

  tl.fromTo(
    '.location',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.3, ease: defaultEase },
    0.35
  );

  tl.fromTo(
    '.cta-group',
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.4, ease: defaultEase },
    0.4
  );

  tl.fromTo(
    '.current-card',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, ease: defaultEase },
    0.45
  );

  tl.fromTo(
    '.scroll-indicator',
    { opacity: 0, y: -5 },
    { opacity: 1, y: 0, duration: 0.3, ease: defaultEase },
    0.5
  );

  return tl;
}

/**
 * Navbar scroll effect
 */
export function initNavbarScroll(setScrolled: (value: boolean) => void) {
  if (typeof window === 'undefined') return;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      setScrolled(self.progress > 0);
    }
  });
}

/**
 * Cleanup all ScrollTrigger instances
 */
export function cleanupAnimations() {
  if (typeof window === 'undefined') return;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}
