import { writable, derived } from 'svelte/store';
import { en, type Translations } from './en';
import { id } from './id';
import { browser } from '$app/environment';

export type Locale = 'en' | 'id';

const translations: Record<Locale, Translations> = { en, id };

// Initialize locale from localStorage or default to 'en'
const getInitialLocale = (): Locale => {
  if (browser) {
    const stored = localStorage.getItem('locale');
    if (stored === 'en' || stored === 'id') {
      return stored;
    }
  }
  return 'en';
};

export const locale = writable<Locale>(getInitialLocale());

// Persist locale changes to localStorage
if (browser) {
  locale.subscribe((value) => {
    localStorage.setItem('locale', value);
  });
}

// Derived store for current translations
export const t = derived(locale, ($locale) => translations[$locale]);

// Toggle between locales
export const toggleLocale = () => {
  locale.update((current) => (current === 'en' ? 'id' : 'en'));
};

export { en, id };
