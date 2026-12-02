import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Logo from './assets/logo.svg?react';

describe('svgr', () => {
  it('renders an SVG component imported with ?react', () => {
    const { container } = render(<Logo />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
