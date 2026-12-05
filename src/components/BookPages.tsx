'use client';

import React from 'react';
import {
  Coffee,
  Sparkles,
  Flame,
  Snowflake,
  Leaf,
  Award,
  MapPin,
  Clock,
  Wifi,
  AtSign,
  BookOpen,
  ChevronRight,
  Package,
  PlusCircle,
} from 'lucide-react';
import {
  ADDON_ITEMS,
  MENU_CATEGORIES,
  RETAIL_BEANS,
  SHOP_INFO,
  formatRupiah,
  translateBadge,
} from '../data/coffeeMenu';
import { MenuPhoto } from './MenuPhoto';
import {
  CafeCrestSvg,
  CoffeeBranchOrnament,
  PageFooterFlourish,
} from './VintageOrnaments';
import type { DietaryBadge, MenuCategoryPage, MenuItem } from '../types/menu';

interface BasePageProps {
  className?: string;
}

const stopFlipPropagation = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

function renderBadgeClass(badge: DietaryBadge): string {
  switch (badge) {
    case 'Signature':
      return 'vintage-stamp stamp-signature';
    case 'Best Seller':
      return 'vintage-stamp stamp-bestseller';
    case 'Vegan':
      return 'vintage-stamp stamp-vegan';
    case 'Oat Option':
      return 'vintage-stamp stamp-oat';
    case 'New':
      return 'vintage-stamp stamp-new';
    case 'Caffeine Free':
      return 'vintage-stamp stamp-decaf';
    default:
      return 'vintage-stamp';
  }
}

export const FrontCoverPage = React.forwardRef<
  HTMLDivElement,
  BasePageProps & { onOpenBook: () => void }
>(({ onOpenBook }, ref) => {
  return (
    <div ref={ref} className="book-page book-cover book-cover-front" data-density="hard">
      <div className="cover-leather-sheen" />
      <div className="cover-spine-groove" />
      <div className="cover-frame">
        <div className="cover-corner cover-tl" />
        <div className="cover-corner cover-tr" />
        <div className="cover-corner cover-bl" />
        <div className="cover-corner cover-br" />

        <div className="cover-top-meta">
          <span>{SHOP_INFO.established}</span>
          <span className="cover-dot">✦</span>
          <span>KURIPAN · PURWODADI</span>
        </div>

        <div className="cover-emblem">
          <div className="cover-arch-medallion">
            <CafeCrestSvg className="cover-crest-svg" />
          </div>
          <p className="cover-kicker">{SHOP_INFO.edition}</p>
          <h1 className="cover-title">{SHOP_INFO.name}</h1>
          <div className="cover-divider">
            <span />
            <Sparkles size={13} />
            <span />
          </div>
          <p className="cover-tagline">{SHOP_INFO.tagline}</p>
        </div>

        <div className="cover-bottom">
          <button
            type="button"
            className="cover-open-btn"
            onClick={onOpenBook}
            onPointerDown={stopFlipPropagation}
            onMouseDown={stopFlipPropagation}
            onTouchStart={stopFlipPropagation}
          >
            <BookOpen size={15} />
            <span>Buka Buku Menu</span>
            <ChevronRight size={15} />
          </button>
          <p className="cover-hint">Geser atau tarik sudut halaman untuk membuka</p>
        </div>
      </div>
    </div>
  );
});
FrontCoverPage.displayName = 'FrontCoverPage';

export const TableOfContentsPage = React.forwardRef<
  HTMLDivElement,
  BasePageProps & { onJumpToPage: (pageIndex: number) => void }
>(({ onJumpToPage }, ref) => {
  return (
    <div ref={ref} className="book-page paper-page page-left-shadow">
      <div className="page-border-frame">
        <div className="page-inner">
          <header className="page-header">
            <div className="page-eyebrow">
              <span>Prolog &amp; Indeks</span>
              <span>Edisi IV</span>
            </div>
            <h2 className="page-title">Daftar Isi</h2>
            <CoffeeBranchOrnament className="branch-ornament" />
            <p className="page-subtitle">
              Disangrai dalam batch kecil dan diseduh sepenuh hati. Ketuk bab di bawah untuk
              langsung menuju halaman.
            </p>
          </header>

          <div className="toc-list">
            {MENU_CATEGORIES.map((category, idx) => (
              <button
                key={category.id}
                type="button"
                className="toc-row"
                onClick={() => onJumpToPage(category.pageNumber)}
                onPointerDown={stopFlipPropagation}
                onMouseDown={stopFlipPropagation}
                onTouchStart={stopFlipPropagation}
              >
                <span className="toc-num">0{idx + 1}</span>
                <span className="toc-info">
                  <span className="toc-name">{category.title}</span>
                  <span className="toc-count">{category.items.length} pilihan menu</span>
                </span>
                <span className="toc-dots" />
                <span className="toc-page">hal. 0{category.pageNumber}</span>
              </button>
            ))}

            <button
              type="button"
              className="toc-row"
              onClick={() => onJumpToPage(8)}
              onPointerDown={stopFlipPropagation}
              onMouseDown={stopFlipPropagation}
              onTouchStart={stopFlipPropagation}
            >
              <span className="toc-num">07</span>
              <span className="toc-info">
                <span className="toc-name">Tambahan &amp; Biji Kopi</span>
                <span className="toc-count">Pengganti susu, add-on &amp; kemasan biji kopi</span>
              </span>
              <span className="toc-dots" />
              <span className="toc-page">hal. 08</span>
            </button>
          </div>

          <div className="legend-box">
            <p className="legend-title">❧ Panduan &amp; Simbol Menu</p>
            <div className="legend-grid">
              <span>
                <Flame size={12} className="icon-hot" /> Disajikan Panas
              </span>
              <span>
                <Snowflake size={12} className="icon-iced" /> Disajikan Dingin
              </span>
              <span>
                <Award size={12} className="icon-sig" /> Racikan Andalan
              </span>
              <span>
                <Leaf size={12} className="icon-vegan" /> Nabati / Opsi Oat
              </span>
            </div>
            <p className="legend-footnote">
              Harga dalam ribuan Rupiah (34K = Rp 34.000). Belum termasuk pajak PB1 10%.
            </p>
          </div>

          <PageFooterFlourish pageNum="01" />
        </div>
      </div>
    </div>
  );
});
TableOfContentsPage.displayName = 'TableOfContentsPage';

export const CategoryMenuPage = React.forwardRef<
  HTMLDivElement,
  BasePageProps & {
    category: MenuCategoryPage;
    isRightPage: boolean;
    onSelectItem: (item: MenuItem, categoryTitle: string) => void;
  }
>(({ category, isRightPage, onSelectItem }, ref) => {
  const featuredItem =
    category.items.find(
      (entry) =>
        entry.badges?.includes('Signature') || entry.badges?.includes('Best Seller'),
    ) ?? category.items[0];
  const remainingItems = category.items.filter((entry) => entry.id !== featuredItem.id);

  return (
    <div
      ref={ref}
      className={`book-page paper-page ${isRightPage ? 'page-right-shadow' : 'page-left-shadow'}`}
    >
      <div className="page-border-frame">
        <div className="page-inner">
          <header className="page-header">
            <div className="page-eyebrow">
              <span>Bab 0{category.pageNumber - 1}</span>
              <span>{category.chapterLabel}</span>
            </div>
            <h2 className="page-title">{category.title}</h2>
            <CoffeeBranchOrnament className="branch-ornament" />
            <p className="page-subtitle">{category.subtitle}</p>
          </header>

          {/* Kartu Sorotan Foto Melengkung */}
          <button
            type="button"
            className="spotlight-card"
            onClick={() => onSelectItem(featuredItem, category.title)}
            onPointerDown={stopFlipPropagation}
            onMouseDown={stopFlipPropagation}
            onTouchStart={stopFlipPropagation}
          >
            <div className="spotlight-arch-frame">
              <MenuPhoto
                src={featuredItem.image}
                alt={featuredItem.imageAlt ?? featuredItem.name}
                className="spotlight-photo-box"
              />
            </div>
            <div className="spotlight-body">
              <div className="spotlight-kicker">
                <Award size={11} />
                <span>Rekomendasi Barista</span>
              </div>
              <div className="menu-item-top">
                <span className="spotlight-title">{featuredItem.name}</span>
                <span className="menu-leader-dots" />
                <span className="menu-item-price">
                  {formatRupiah(featuredItem.price)}
                  {featuredItem.icedPrice ? ` / ${formatRupiah(featuredItem.icedPrice)}` : ''}
                </span>
              </div>
              <p className="spotlight-desc">{featuredItem.description}</p>
              {featuredItem.tastingNotes && featuredItem.tastingNotes.length > 0 && (
                <p className="spotlight-notes">
                  {featuredItem.tastingNotes.join(' · ')}
                </p>
              )}
            </div>
          </button>

          <div className="menu-items-list">
            {remainingItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="menu-item-card"
                onClick={() => onSelectItem(item, category.title)}
                onPointerDown={stopFlipPropagation}
                onMouseDown={stopFlipPropagation}
                onTouchStart={stopFlipPropagation}
              >
                <div className="menu-item-row">
                  <MenuPhoto
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    className="book-thumb-box"
                  />
                  <div className="menu-item-content">
                    <div className="menu-item-top">
                      <div className="menu-item-heading">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-temp-icons" title={item.temperature}>
                          {(item.temperature === 'Hot' || item.temperature === 'Both') && (
                            <Flame size={10} className="icon-hot" />
                          )}
                          {(item.temperature === 'Iced' || item.temperature === 'Both') && (
                            <Snowflake size={10} className="icon-iced" />
                          )}
                        </span>
                        {item.badges?.[0] && (
                          <span className={renderBadgeClass(item.badges[0])}>
                            {translateBadge(item.badges[0])}
                          </span>
                        )}
                      </div>
                      <span className="menu-leader-dots" />
                      <span className="menu-item-price">
                        {formatRupiah(item.price)}
                        {item.icedPrice ? ` / ${formatRupiah(item.icedPrice)}` : ''}
                      </span>
                    </div>

                    <p className="menu-item-desc">
                      {item.origin ? `${item.origin} · ` : ''}
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {category.sectionNote && <p className="page-footnote">✦ {category.sectionNote}</p>}
          <PageFooterFlourish pageNum={`0${category.pageNumber}`} />
        </div>
      </div>
    </div>
  );
});
CategoryMenuPage.displayName = 'CategoryMenuPage';

export const AddonsAndBeansPage = React.forwardRef<HTMLDivElement, BasePageProps>(
  (_props, ref) => {
    return (
      <div ref={ref} className="book-page paper-page page-left-shadow">
        <div className="page-border-frame">
          <div className="page-inner">
            <header className="page-header">
              <div className="page-eyebrow">
                <span>Bab 07</span>
                <span>Pantry &amp; Roastery</span>
              </div>
              <h2 className="page-title">Tambahan &amp; Biji Kopi</h2>
              <CoffeeBranchOrnament className="branch-ornament" />
              <p className="page-subtitle">
                Sesuaikan racikan minumanmu di bar atau bawa pulang biji kopi sangrai segar Lusia.
              </p>
            </header>

            <section className="pantry-section">
              <h3 className="pantry-heading">
                <PlusCircle size={13} /> Tambahan &amp; Pengganti Susu
              </h3>
              <div className="addon-list">
                {ADDON_ITEMS.map((addon) => (
                  <div key={addon.id} className="addon-row">
                    <span className="addon-name">{addon.name}</span>
                    <span className="menu-leader-dots" />
                    <span className="addon-price">+{formatRupiah(addon.price)}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="pantry-section">
              <h3 className="pantry-heading">
                <Package size={13} /> Biji Kopi Bawa Pulang
              </h3>
              <div className="beans-list">
                {RETAIL_BEANS.map((bean) => (
                  <div key={bean.id} className="bean-card">
                    <div className="bean-row">
                      <MenuPhoto
                        src={bean.image}
                        alt={bean.name}
                        className="bean-thumb-box"
                      />
                      <div className="bean-content">
                        <div className="bean-top">
                          <strong>{bean.name}</strong>
                          <span className="menu-leader-dots" />
                          <span className="menu-item-price">{formatRupiah(bean.price)}</span>
                        </div>
                        <p className="bean-meta">
                          {bean.origin} · Sangrai {bean.roast} · {bean.weight}
                        </p>
                        <p className="bean-notes">Catatan Rasa: {bean.notes}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <p className="page-footnote">
              ✦ Gratis jasa giling sesuai alat seduh Anda (Espresso, V60, French Press, atau Cold Brew).
            </p>
            <PageFooterFlourish pageNum="08" />
          </div>
        </div>
      </div>
    );
  },
);
AddonsAndBeansPage.displayName = 'AddonsAndBeansPage';

export const BackCoverPage = React.forwardRef<
  HTMLDivElement,
  BasePageProps & { onBackToCover: () => void }
>(({ onBackToCover }, ref) => {
  return (
    <div ref={ref} className="book-page book-cover book-cover-back" data-density="hard">
      <div className="cover-leather-sheen" />
      <div className="cover-frame cover-back-frame">
        <div className="cover-corner cover-tl" />
        <div className="cover-corner cover-tr" />
        <div className="cover-corner cover-bl" />
        <div className="cover-corner cover-br" />

        <div className="back-cover-content">
          <Coffee size={26} strokeWidth={1.5} className="back-icon" />
          <h2 className="back-title">Diseduh Perlahan, Disajikan Hangat</h2>
          <p className="back-subtitle">
            Silakan temui barista kami di kasir kapan pun Anda siap memesan.
          </p>

          <div className="back-info-card">
            <div className="back-info-row">
              <MapPin size={15} />
              <span>{SHOP_INFO.address}</span>
            </div>
            <div className="back-info-row">
              <Clock size={15} />
              <span>{SHOP_INFO.hours}</span>
            </div>
            <div className="back-info-row">
              <Wifi size={15} />
              <span>
                Wi-Fi: <strong>{SHOP_INFO.wifiName}</strong> · Sandi:{' '}
                <code>{SHOP_INFO.wifiPass}</code>
              </span>
            </div>
            <div className="back-info-row">
              <AtSign size={15} />
              <span>{SHOP_INFO.instagram}</span>
            </div>
          </div>

          <button
            type="button"
            className="cover-open-btn"
            onClick={onBackToCover}
            onPointerDown={stopFlipPropagation}
            onMouseDown={stopFlipPropagation}
            onTouchStart={stopFlipPropagation}
          >
            <BookOpen size={15} />
            <span>Kembali ke Sampul Depan</span>
          </button>
        </div>
      </div>
    </div>
  );
});
BackCoverPage.displayName = 'BackCoverPage';
