import { cleanup, render } from '@testing-library/react';
import React from 'react';
import Button from '../index';
afterEach(cleanup);

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Button>123</Button>);
    expect(getByText('123')).toBe(`<div class="z-button">123</div>`);
  });
});
