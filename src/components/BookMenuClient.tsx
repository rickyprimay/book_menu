'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Coffee,
  LayoutList,
} from 'lucide-react';
import type { FlipBookHandle } from './FlipBookStage';
import { ItemDetailModal } from './ItemDetailModal';
import { QuickListView } from './QuickListView';
import { MENU_CATEGORIES, SHOP_INFO } from '../data/coffeeMenu';
import type { MenuItem } from '../types/menu';

const FlipBookStage = dynamic(() => import('./FlipBookStage'), {
  ssr: false,
  loading: () => (
    <div className="book-skeleton">
      <Coffee size={28} />
      <span>Membuka buku menu...</span>
    </div>
  ),
});

interface ChapterTab {
  label: string;
  pageIndex: number;
}

const CHAPTER_TABS: ChapterTab[] = [
  { label: 'Sampul', pageIndex: 0 },
  { label: 'Daftar Isi', pageIndex: 1 },
  ...MENU_CATEGORIES.map((cat) => ({
    label: cat.chapterLabel,
    pageIndex: cat.pageNumber,
  })),
  { label: 'Biji & Tambahan', pageIndex: 8 },
  { label: 'Info Kedai', pageIndex: 9 },
];

const TOTAL_PAGES = 10;
const PAGE_ASPECT = 610 / 440;

export function BookMenuClient() {
  const flipBookRef = useRef<FlipBookHandle | null>(null);

  const [viewMode, setViewMode] = useState<'book' | 'list'>('book');
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');
  const [frameMaxWidth, setFrameMaxWidth] = useState<number>(880);
  const [layoutMode, setLayoutMode] = useState<'desktop' | 'mobile'>('desktop');

  const [selectedItem, setSelectedItem] = useState<{
    item: MenuItem;
    categoryTitle: string;
  } | null>(null);

  useEffect(() => {
    const updateBookBounds = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isCompact = vw < 820;
      const reservedHeight = isCompact ? 132 : 148;
      const availH = Math.max(360, vh - reservedHeight);
      const availW = Math.max(260, vw - (isCompact ? 16 : 132));
      const maxPageWFromHeight = Math.floor(availH / PAGE_ASPECT);

      setLayoutMode(isCompact ? 'mobile' : 'desktop');
      if (isCompact) {
        setFrameMaxWidth(Math.min(430, maxPageWFromHeight, availW));
      } else {
        setFrameMaxWidth(Math.min(920, maxPageWFromHeight * 2, availW));
      }
    };

    updateBookBounds();
    window.addEventListener('resize', updateBookBounds);
    return () => window.removeEventListener('resize', updateBookBounds);
  }, []);

  const jumpToPage = useCallback((pageIndex: number) => {
    setViewMode('book');
    setTimeout(() => {
      const api = flipBookRef.current?.pageFlip();
      if (api) {
        api.flip(pageIndex);
      }
    }, 30);
  }, []);

  const handlePrev = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  }, []);

  const handleNext = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipNext();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedItem || viewMode !== 'book') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, selectedItem, viewMode]);

  const isTabActive = (tabIndex: number): boolean => {
    if (orientation === 'portrait' || currentPage === 0 || currentPage === TOTAL_PAGES - 1) {
      return currentPage === tabIndex;
    }
    const leftSpread = currentPage % 2 === 1 ? currentPage : currentPage - 1;
    return tabIndex === leftSpread || tabIndex === leftSpread + 1;
  };

  const getPageLabel = (): string => {
    if (currentPage === 0) return 'Sampul Depan';
    if (currentPage === TOTAL_PAGES - 1) return 'Sampul Belakang';
    if (orientation === 'portrait') return `Halaman 0${currentPage} / 0${TOTAL_PAGES - 2}`;
    const leftPage = currentPage % 2 === 1 ? currentPage : currentPage - 1;
    const rightPage = Math.min(leftPage + 1, TOTAL_PAGES - 2);
    return `Halaman 0${leftPage} – 0${rightPage}`;
  };

  return (
    <div className={`app-shell ${viewMode === 'book' ? 'mode-book' : 'mode-list'}`}>
      <header className="top-bar">
        <div className="brand-block">
          <div className="brand-icon">
            <Coffee size={17} />
          </div>
          <div>
            <h1 className="brand-name">{SHOP_INFO.name}</h1>
            <p className="brand-meta">
              {SHOP_INFO.established} · {SHOP_INFO.hours}
            </p>
          </div>
        </div>

        <div className="top-actions">
          <div className="view-switcher" role="group" aria-label="Mode Tampilan Menu">
            <button
              type="button"
              className={`switch-btn ${viewMode === 'book' ? 'active' : ''}`}
              onClick={() => setViewMode('book')}
            >
              <BookOpen size={14} />
              <span>Buku Menu</span>
            </button>
            <button
              type="button"
              className={`switch-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <LayoutList size={14} />
              <span>Daftar Cepat</span>
            </button>
          </div>
        </div>
      </header>

      {viewMode === 'book' && (
        <nav className="chapter-ribbon" aria-label="Bab Menu">
          {CHAPTER_TABS.map((tab) => (
            <button
              key={tab.pageIndex}
              type="button"
              className={`chapter-tab ${isTabActive(tab.pageIndex) ? 'active' : ''}`}
              onClick={() => jumpToPage(tab.pageIndex)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      <main className="stage-area">
        {viewMode === 'book' ? (
          <div className="book-wrapper">
            <button
              type="button"
              className="side-nav-btn side-nav-prev"
              onClick={handlePrev}
              disabled={currentPage === 0}
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flipbook-frame" style={{ maxWidth: `${frameMaxWidth}px` }}>
              <FlipBookStage
                key={layoutMode}
                bookRef={flipBookRef}
                startPage={currentPage}
                onFlip={setCurrentPage}
                onOrientationChange={setOrientation}
                onJumpToPage={jumpToPage}
                onSelectItem={(item, categoryTitle) =>
                  setSelectedItem({ item, categoryTitle })
                }
              />
            </div>

            <button
              type="button"
              className="side-nav-btn side-nav-next"
              onClick={handleNext}
              disabled={currentPage >= TOTAL_PAGES - 1}
              aria-label="Halaman berikutnya"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        ) : (
          <QuickListView
            onSelectItem={(item, categoryTitle) =>
              setSelectedItem({ item, categoryTitle })
            }
          />
        )}
      </main>

      {viewMode === 'book' && (
        <footer className="bottom-controls">
          <button
            type="button"
            className="bottom-nav-btn"
            onClick={handlePrev}
            disabled={currentPage === 0}
          >
            <ChevronLeft size={15} />
            <span>Sebelumnya</span>
          </button>

          <div className="page-indicator">
            <span className="page-indicator-text">{getPageLabel()}</span>
            <span className="page-indicator-hint">
              Ketuk item untuk foto &amp; catatan rasa · Geser sudut untuk membalik
            </span>
          </div>

          <button
            type="button"
            className="bottom-nav-btn"
            onClick={handleNext}
            disabled={currentPage >= TOTAL_PAGES - 1}
          >
            <span>Berikutnya</span>
            <ChevronRight size={15} />
          </button>
        </footer>
      )}

      <ItemDetailModal
        key={selectedItem?.item.id ?? 'empty'}
        item={selectedItem?.item ?? null}
        categoryTitle={selectedItem?.categoryTitle ?? ''}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
