import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  test('renders Telentir Multilingual Voice Agent Demo', () => {
    render(<App />);
    const linkElement = screen.getByText(/Telentir Multilingual Voice Agent Demo/i);
    expect(linkElement).toBeInTheDocument();
  });
});