import { useState } from 'react';
import type { Product } from '../data/catalog';
import { UI_COPY, type Lang } from '../data/i18n';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  onInspect: (product: Product, initialIndex: number) => void;
}

export function ProductCard({ product, lang, onInspect }: ProductCardProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const currentImg = product.images[activePhoto] ?? product.images[0];
  const name = product.name[lang];

  return (
    <article className="product-card">
      <div className="product-media">
        <button
          type="button"
          className="product-media-btn"
          onClick={() => onInspect(product, activePhoto)}
          aria-label={`${UI_COPY.card.viewNotes[lang]} — ${name}`}
        >
          <img src={currentImg} alt={name} loading="lazy" />
        </button>

        {product.badge && (
          <span className="product-badge">{product.badge[lang]}</span>
        )}

        {product.images.length > 1 && (
          <>
            <span className="photo-count-pill">
              {activePhoto + 1}/{product.images.length}
            </span>
            <div className="thumb-strip" role="group" aria-label={name}>
              {product.images.slice(0, 4).map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className={`thumb-dot ${idx === activePhoto ? 'active' : ''}`}
                  onClick={() => setActivePhoto(idx)}
                  aria-label={`${name} ${idx + 1}`}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="product-body">
        <p className="product-eyebrow">
          {product.categoryLabel[lang]}
          {product.subcategory ? ` · ${product.subcategory[lang]}` : ''}
        </p>

        <h3 className="product-title">{name}</h3>
        <p className="product-tagline">{product.tagline[lang]}</p>

        <div className="product-meta-row">
          <div className="product-specs">
            <span>{product.batchInfo[lang]}</span>
            <span>
              {product.images.length}{' '}
              {product.images.length === 1
                ? UI_COPY.card.photoSingular[lang]
                : UI_COPY.card.photoPlural[lang]}
            </span>
          </div>

          <div className="product-actions">
            <button
              type="button"
              className="btn-card-inspect"
              style={{
                width: '100%',
                display: 'inline-flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
              onClick={() => onInspect(product, activePhoto)}
            >
              <span>{UI_COPY.card.viewNotes[lang]}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
