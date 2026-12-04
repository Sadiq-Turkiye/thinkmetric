import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import ProductCatalog from './ProductCatalog';
import { getProductsByCategory, products } from '../../data/products';

describe('ProductCatalog', () => {
  it('filters the catalogue by category', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProductCatalog />
      </MemoryRouter>
    );

    // Counts come from the catalogue so adding a product doesn't break the test.
    const powerCount = getProductsByCategory('remote-power-supply-systems').length;

    expect(screen.getByRole('status')).toHaveTextContent(`${products.length} products found`);
    await user.click(screen.getByRole('button', { name: 'Power Solutions' }));
    expect(screen.getByRole('status')).toHaveTextContent(`${powerCount} products found`);
    expect(screen.getAllByRole('article')).toHaveLength(powerCount);
  });
});
