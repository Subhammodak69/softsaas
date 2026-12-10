import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the SoftSaas portfolio', () => {
  render(<App />);
  expect(screen.getByText(/We build/i)).toBeInTheDocument();
  expect(document.title).toBe('SoftSaas — Web & Mobile App Development');
});
