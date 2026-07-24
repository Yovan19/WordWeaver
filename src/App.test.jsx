import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('transforms text and updates its summary', () => {
  render(<App />);
  const input = screen.getByLabelText(/your text/i);
  fireEvent.change(input, { target: { value: 'Hello   world' } });
  fireEvent.click(screen.getByRole('button', { name: 'UPPERCASE' }));
  expect(input).toHaveValue('HELLO   WORLD');
  expect(screen.getByText('Words').nextSibling).toHaveTextContent('2');
  expect(screen.getByText('Characters').nextSibling).toHaveTextContent('13');
});

test('toggles dark mode accessibly', () => {
  render(<App />);
  const toggle = screen.getByRole('checkbox', { name: /dark mode/i });
  fireEvent.click(toggle);
  expect(toggle).toBeChecked();
});
