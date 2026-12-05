'use client';

import React from 'react';
import { X, Flame, Snowflake, Sparkles, Coffee, MapPin } from 'lucide-react';
import { formatFullRupiah, translateBadge } from '../data/coffeeMenu';
import { MenuPhoto } from './MenuPhoto';
import type { MenuItem } from '../types/menu';

interface ItemDetailModalProps {
  item: MenuItem | null;
  categoryTitle: string;
  onClose: () => void;
}

function translateCaffeine(level: NonNullable<MenuItem['caffeineLevel']>): string {
  switch (level) {
    case 'None':
      return 'Tanpa Kafein';
    case 'Mild':
      return 'Ringan';
    case 'Medium':
      return 'Sedang';
    case 'Strong':
      return 'Tinggi';
  }
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  categoryTitle,
  onClose,
}) => {
  if (!item) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card vintage-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Tutup detail menu"
        >
          <X size={18} />
        </button>

        <div className="modal-ornament-frame">
          <div className="modal-hero-photo">
            <MenuPhoto
              src={item.image}
              alt={item.imageAlt ?? item.name}
              className="modal-photo-box"
            />
          </div>

          <div className="modal-header">
            <span className="modal-category">{categoryTitle}</span>
            <h3 className="modal-title">{item.name}</h3>
            {(item.origin || item.process) && (
              <p className="modal-origin">
                <MapPin size={12} />
                <span>
                  {item.origin}
                  {item.process ? ` · ${item.process}` : ''}
                </span>
              </p>
            )}
          </div>

          <p className="modal-description">{item.description}</p>

          <div className="modal-price-box">
            {item.temperature === 'Both' ? (
              <>
                <div className="price-entry">
                  <span className="price-label">
                    <Flame size={14} className="icon-hot" /> Disajikan Panas
                  </span>
                  <strong className="price-value">{formatFullRupiah(item.price)}</strong>
                </div>
                <div className="price-divider" />
                <div className="price-entry">
                  <span className="price-label">
                    <Snowflake size={14} className="icon-iced" /> Disajikan Dingin
                  </span>
                  <strong className="price-value">
                    {formatFullRupiah(item.icedPrice ?? item.price)}
                  </strong>
                </div>
              </>
            ) : (
              <div className="price-entry single">
                <span className="price-label">
                  {item.temperature === 'Hot' ? (
                    <Flame size={14} className="icon-hot" />
                  ) : (
                    <Snowflake size={14} className="icon-iced" />
                  )}
                  Disajikan {item.temperature === 'Hot' ? 'Panas' : 'Dingin'}
                </span>
                <strong className="price-value">{formatFullRupiah(item.price)}</strong>
              </div>
            )}
          </div>

          {item.tastingNotes && item.tastingNotes.length > 0 && (
            <div className="modal-notes-wrap">
              <span className="modal-section-label">
                <Sparkles size={13} /> Profil &amp; Catatan Rasa
              </span>
              <div className="modal-chips">
                {item.tastingNotes.map((noteLabel) => (
                  <span key={noteLabel} className="note-chip">
                    {noteLabel}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-meta-row">
            {item.caffeineLevel && (
              <span className="modal-caffeine">
                <Coffee size={13} /> Kadar Kafein:{' '}
                <strong>{translateCaffeine(item.caffeineLevel)}</strong>
              </span>
            )}
            {item.badges && item.badges.length > 0 && (
              <div className="modal-badges">
                {item.badges.map((b) => (
                  <span key={b} className="vintage-stamp">
                    {translateBadge(b)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
