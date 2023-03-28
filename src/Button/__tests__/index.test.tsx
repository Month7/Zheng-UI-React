import '@testing-library/jest-dom';
import { cleanup, render } from '@testing-library/react';
import React from 'react';
import Button from '../index';

afterEach(cleanup);

describe('Button', () => {
  it('renders correctly', () => {
    const { getByTestId } = render(<Button>Text</Button>);
    expect(getByTestId('button')).toHaveTextContent('Text');
  });
});
