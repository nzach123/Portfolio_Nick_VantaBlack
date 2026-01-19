import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Global Accessibility Styles', () => {
  it('includes a reduced motion reset', () => {
    const cssContent = fs.readFileSync(path.resolve(__dirname, '../index.css'), 'utf-8');
    expect(cssContent).toContain('@media (prefers-reduced-motion: reduce)');
    expect(cssContent).toContain('animation-duration: 0.01ms');
  });
});
