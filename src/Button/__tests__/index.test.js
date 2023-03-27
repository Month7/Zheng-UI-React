import { cleanup, render } from '@testing-library/react';
import React from 'react';
import Button from '../index';
afterEach(cleanup);

// Enzyme.configure({adapter: new Adapter()});

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText, getByLabelText } = render(<Button>123</Button>);
    // expect(wrapper.getByText('123')).toBe(`<div class="z-button">123</div>`)
  });
});
