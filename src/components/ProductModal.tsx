import { useEffect, useState } from 'react';
import type { Product } from '../data/catalog';
import { UI_COPY, type Lang } from '../data/i18n';

interface ProductModalProps {
  product: Product | null;
  initialIndex?: number;
  lang: Lang;
  onClose: () => void;
}

export function ProductModal({
  product,
  initialIndex = 0,
  lang,
  onClose,
}: ProductModalProps) {
  const [photoIdx, setPhotoIdx] = useState(initialIndex);

  useEffect(() => {
    setPhotoIdx(initialIndex);
  }, [product, initialIndex]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeSrc = product.images[photoIdx] ?? product.images[0];
  const name = product.name[lang];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-media">
          <img className="modal-main-img" src={activeSrc} alt={name} />
          {product.images.length > 1 && (
            <div className="modal-thumbs">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  className={`modal-thumb-btn ${idx === photoIdx ? 'active' : ''}`}
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`${name} ${idx + 1}`}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal-content">
          <div className="modal-close-row">
            <p className="product-eyebrow" style={{ margin: 0 }}>
              {product.categoryLabel[lang]}
              {product.subcategory ? ` · ${product.subcategory[lang]}` : ''}
            </p>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label={UI_COPY.modal.closeAria[lang]}
            >
              ×
            </button>
          </div>

          <h3 id="modal-product-title" className="product-title" style={{ fontSize: '1.75rem' }}>
            {name}
          </h3>

          <p style={{ margin: 0, color: 'var(--cocoa-soft)' }}>{product.description[lang]}</p>

          <div
            style={{
              marginTop: 'auto',
              padding: '12px 16px',
              background: 'var(--blush)',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              display: 'grid',
              gap: '4px',
              fontSize: '0.875rem',
            }}
          >
            <div>
              <strong>{UI_COPY.modal.presentation[lang]}:</strong> {product.batchInfo[lang]}
            </div>
            <div>
              <strong>{UI_COPY.modal.category[lang]}:</strong> {product.categoryLabel[lang]}
              {product.subcategory ? ` · ${product.subcategory[lang]}` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
