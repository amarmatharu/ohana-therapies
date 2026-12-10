import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the homepage hero heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /in-home aba therapy for children with/i });
  expect(heading).toBeInTheDocument();
});
