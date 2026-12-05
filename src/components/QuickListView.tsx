'use client';

import React, { useMemo, useState } from 'react';
import { Search, Flame, Snowflake } from 'lucide-react';
import { MENU_CATEGORIES, formatRupiah, translateBadge } from '../data/coffeeMenu';
import { MenuPhoto } from './MenuPhoto';
import type { MenuItem } from '../types/menu';

interface QuickListViewProps {
  onSelectItem: (item: MenuItem, categoryTitle: string) => void;
}

export const QuickListView: React.FC<QuickListViewProps> = ({ onSelectItem }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_CATEGORIES.filter(
      (cat) => activeCategory === 'all' || cat.id === activeCategory,
    )
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          if (!query) return true;
          const haystack = [
            item.name,
            item.description,
            item.origin ?? '',
            ...(item.tastingNotes ?? []),
            ...(item.badges ?? []),
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(query);
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [searchQuery, activeCategory]);

  return (
    <section className="quick-list-container">
      <div className="quick-toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            placeholder="Cari kopi, matcha, croissant, oat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            Semua Bab
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.chapterLabel}
            </button>
          ))}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="empty-search">
          <p>Tidak ada menu yang cocok dengan &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            className="reset-search-btn"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
          >
            Atur Ulang Pencarian
          </button>
        </div>
      ) : (
        <div className="quick-sections">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="quick-section">
              <div className="quick-section-header">
                <span className="quick-chapter-kicker">Bab 0{cat.pageNumber - 1}</span>
                <h3>{cat.title}</h3>
                <p>{cat.subtitle}</p>
              </div>
              <div className="quick-grid">
                {cat.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="quick-card"
                    onClick={() => onSelectItem(item, cat.title)}
                  >
                    <div className="quick-card-media-row">
                      <MenuPhoto
                        src={item.image}
                        alt={item.imageAlt ?? item.name}
                        className="quick-thumb-box"
                      />
                      <div className="quick-card-body">
                        <div className="quick-card-top">
                          <span className="quick-card-title">{item.name}</span>
                          <span className="quick-card-dots" />
                          <span className="quick-card-price">
                            {formatRupiah(item.price)}
                            {item.icedPrice ? ` / ${formatRupiah(item.icedPrice)}` : ''}
                          </span>
                        </div>
                        {item.origin && <p className="quick-card-origin">{item.origin}</p>}
                        <p className="quick-card-desc">{item.description}</p>
                      </div>
                    </div>
                    <div className="quick-card-bottom">
                      <div className="quick-card-badges">
                        {(item.temperature === 'Hot' || item.temperature === 'Both') && (
                          <Flame size={12} className="icon-hot" />
                        )}
                        {(item.temperature === 'Iced' || item.temperature === 'Both') && (
                          <Snowflake size={12} className="icon-iced" />
                        )}
                        {item.badges?.slice(0, 2).map((b) => (
                          <span key={b} className="vintage-stamp">
                            {translateBadge(b)}
                          </span>
                        ))}
                      </div>
                      <span className="quick-notes-cue">Catatan rasa →</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
