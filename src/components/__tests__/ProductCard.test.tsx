import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from '../ProductCard';
import type { Product } from '../../types';

const baseProduct: Product = {
  id: 1,
  name: 'Wireless Mouse',
  price: 29.99,
  category: 'electronics',
  imageUrl: 'https://example.com/mouse.jpg',
};

describe('ProductCard', () => {
  it('mostra nome, prezzo in EUR e categoria', () => {
    render(<ProductCard product={baseProduct} onAddToCart={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Wireless Mouse' })).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    // Il prezzo è formattato in it-IT, "29,99 €" — uso una regex tollerante allo spazio (NBSP).
    expect(screen.getByText(/29,99\s*€/)).toBeInTheDocument();
  });

  it('chiama onAddToCart con il prodotto al click su "Aggiungi al carrello"', async () => {
    const onAddToCart = vi.fn();
    const user = userEvent.setup();
    render(<ProductCard product={baseProduct} onAddToCart={onAddToCart} />);

    await user.click(screen.getByRole('button', { name: /aggiungi al carrello/i }));

    expect(onAddToCart).toHaveBeenCalledTimes(1);
    expect(onAddToCart).toHaveBeenCalledWith(baseProduct);
  });

  it('mostra lo spinner finché l\'immagine non è caricata, poi lo nasconde', () => {
    render(<ProductCard product={baseProduct} onAddToCart={() => {}} />);

    expect(screen.getByRole('status', { name: /caricamento immagine/i })).toBeInTheDocument();

    const img = screen.getByRole('img', { name: 'Wireless Mouse' });
    fireEvent.load(img);

    expect(screen.queryByRole('status', { name: /caricamento immagine/i })).not.toBeInTheDocument();
  });

  it('mostra il placeholder quando imageUrl manca', () => {
    const { imageUrl: _omit, ...withoutImage } = baseProduct;
    render(<ProductCard product={withoutImage} onAddToCart={() => {}} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('status', { name: /caricamento immagine/i })).not.toBeInTheDocument();
  });
});
