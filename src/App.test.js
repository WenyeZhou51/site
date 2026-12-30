import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('Deus ex Vendina opens from the Videogames list', () => {
  window.history.replaceState(null, '', '/site/code-projects');
  window.scrollTo = jest.fn();
  window.matchMedia = jest.fn(() => ({
    matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn()
  }));
  render(<App />);
  const title = screen.getByRole('heading', { name: /deus ex vendina/i, level: 3 });
  const card = within(title.closest('.project-card'));
  expect(title.closest('.project-card')).toBe(document.querySelector('.projects-grid > :last-child'));
  const download = card.getByRole('link', { name: 'Download Zip' });
  expect(download).toHaveAttribute('download');
  expect(download.getAttribute('href')).toMatch(/\/DeusExVendina_2026-12-03\.zip$/);
  fireEvent.click(card.getByRole('link', { name: 'Explore' }));
  expect(window.location.pathname).toBe('/site/games/DEUS-EX-VENDINA');
  expect(screen.getByRole('heading', { name: /deus ex vendina/i, level: 2 })).toBeInTheDocument();
  expect(screen.getByText('About the Game')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Download Zip' })).toHaveAttribute('href', download.getAttribute('href'));
  const pdf = screen.getByRole('region', { name: 'Design documentation preview' });
  expect(within(pdf).getAllByRole('img')).toHaveLength(4);
  expect(screen.queryByText(/Design Macro/i)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View Design Document/ })).toHaveAttribute('target', '_blank');
  expect(screen.getByRole('link', { name: /Download PDF/ })).toHaveAttribute('download');
});
