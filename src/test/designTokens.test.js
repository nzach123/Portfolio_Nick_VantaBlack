import { describe, it, expect } from 'vitest';
import '../index.css';

describe('Design Tokens', () => {
  it('defines core color variables', () => {
    const style = getComputedStyle(document.documentElement);
    expect(style.getPropertyValue('--color-bg-primary').trim()).toBe('#0A0A0F');
    expect(style.getPropertyValue('--color-bg-secondary').trim()).toBe('#14141A');
    expect(style.getPropertyValue('--color-text-primary').trim()).toBe('#FAFAFA');
    expect(style.getPropertyValue('--color-accent').trim()).toBe('#3B82F6');
  });

  it('defines typography variables', () => {
    const style = getComputedStyle(document.documentElement);
    expect(style.getPropertyValue('--font-heading').trim()).toContain('Space Grotesk');
    expect(style.getPropertyValue('--font-body').trim()).toContain('Inter');
  });

  it('defines spacing variables', () => {
    const style = getComputedStyle(document.documentElement);
    expect(style.getPropertyValue('--spacing-base').trim()).toBe('8px');
  });
});
