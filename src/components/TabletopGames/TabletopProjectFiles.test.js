import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import TabletopProjectFiles from './TabletopProjectFiles';
import { shellMaterials } from './shellOrHighWaters';
import socialDeduction from './socialDeduction';

test('Social Deduction shows every print sheet and links each deck to its own PDF', () => {
  const { materials } = socialDeduction;
  render(<TabletopProjectFiles materials={materials} />);
  expect(within(screen.getByRole('region', { name: 'Rulebook preview' })).getAllByRole('img')).toHaveLength(4);
  for (const [index, sheetCount] of [5, 4].entries()) {
    const deck = materials.components[index];
    fireEvent.click(screen.getByRole('button', { name: new RegExp(deck.title) }));
    const preview = screen.getByRole('region', { name: deck.title + ' preview' });
    expect(within(preview).getAllByRole('img')).toHaveLength(sheetCount);
    expect(screen.getByRole('link', { name: 'View File' })).toHaveAttribute('href', deck.original);
  }
  expect(screen.queryByRole('heading', { name: 'Gameplay Photos' })).not.toBeInTheDocument();
});

test('material cards switch one inline preview and its original-file links', () => {
  render(<TabletopProjectFiles materials={shellMaterials} />);
  const rulebook = screen.getByRole('region', { name: 'Rulebook preview' });
  expect(within(rulebook).getAllByRole('img')).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'View Rules' })).toHaveAttribute('href', shellMaterials.rulebook.original);
  for (const file of shellMaterials.components) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp('^' + file.title) }));
    const preview = screen.getByRole('region', { name: file.title + ' preview' });
    expect(within(preview).getByRole('img')).toHaveAttribute('src', file.src);
    expect(screen.getByRole('link', { name: 'View File' })).toHaveAttribute('href', file.original);
    expect(screen.getAllByRole('heading', { name: 'Preview' })).toHaveLength(1);
  }
});

test('gameplay thumbnails switch the inline photo without opening a separate viewer', () => {
  render(<TabletopProjectFiles materials={shellMaterials} />);
  fireEvent.click(screen.getByRole('button', { name: 'View gameplay photo 3' }));
  expect(screen.getByRole('img', { name: shellMaterials.photos[2].caption })).toHaveAttribute('src', shellMaterials.photos[2].src);
  expect(screen.getByRole('button', { name: 'View gameplay photo 1' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('button', { name: 'View gameplay photo 3' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
