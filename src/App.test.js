import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';

test('renders header with company name', () => {
  render(
    <Router>
      <App />
    </Router>
  );
  const headingElement = screen.getByText(/Ahadu Travel/i);
  expect(headingElement).toBeInTheDocument();
});
