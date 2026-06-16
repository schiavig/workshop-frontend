import { useEffect, useState } from 'react';
import styles from './ProductCard.module.css';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [product.imageUrl]);

  const formattedPrice = product.price.toLocaleString('it-IT', {
    style: 'currency',
    currency: 'EUR',
  });

  const showPlaceholder = !product.imageUrl || imageError;
  const showSpinner = !showPlaceholder && !imageLoaded;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        {product.imageUrl && !imageError && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className={`${styles.image} ${imageLoaded ? '' : styles.imageHidden}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}
        {showSpinner && (
          <div className={styles.loading} role="status" aria-label="Caricamento immagine">
            <div className={styles.spinner} />
          </div>
        )}
        {showPlaceholder && (
          <div className={styles.placeholder} aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="9.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
        )}
      </div>

      <h2 className={styles.name}>{product.name}</h2>
      {product.category && <span className={styles.category}>{product.category}</span>}
      <span className={styles.price}>{formattedPrice}</span>

      <button
        type="button"
        className={styles.button}
        onClick={() => onAddToCart(product)}
      >
        Aggiungi al carrello
      </button>
    </article>
  );
}
