'use client';

import React from 'react';
import HTMLFlipBook from 'react-pageflip';
import {
  AddonsAndBeansPage,
  BackCoverPage,
  CategoryMenuPage,
  FrontCoverPage,
  TableOfContentsPage,
} from './BookPages';
import { MENU_CATEGORIES } from '../data/coffeeMenu';
import type { MenuItem } from '../types/menu';

export interface PageFlipInstance {
  flipNext: (corner?: 'top' | 'bottom') => void;
  flipPrev: (corner?: 'top' | 'bottom') => void;
  flip: (pageNum: number, corner?: 'top' | 'bottom') => void;
  getPageCount: () => number;
  getCurrentPageIndex: () => number;
}

export interface FlipBookHandle {
  pageFlip: () => PageFlipInstance | undefined;
}

interface FlipBookStageProps {
  bookRef: React.RefObject<FlipBookHandle | null>;
  startPage: number;
  onFlip: (page: number) => void;
  onOrientationChange: (orientation: 'portrait' | 'landscape') => void;
  onJumpToPage: (pageIndex: number) => void;
  onSelectItem: (item: MenuItem, categoryTitle: string) => void;
}

export default function FlipBookStage({
  bookRef,
  startPage,
  onFlip,
  onOrientationChange,
  onJumpToPage,
  onSelectItem,
}: FlipBookStageProps) {
  return (
    <HTMLFlipBook
      ref={bookRef}
      className="flipbook-canvas"
      style={{}}
      startPage={startPage}
      size="stretch"
      width={440}
      height={610}
      minWidth={260}
      maxWidth={500}
      minHeight={360}
      maxHeight={690}
      drawShadow={true}
      flippingTime={620}
      usePortrait={true}
      startZIndex={0}
      autoSize={true}
      maxShadowOpacity={0.44}
      showCover={true}
      mobileScrollSupport={true}
      clickEventForward={true}
      useMouseEvents={true}
      swipeDistance={28}
      showPageCorners={true}
      disableFlipByClick={false}
      onFlip={(e: { data: number }) => onFlip(e.data)}
      onChangeOrientation={(e: { data: 'portrait' | 'landscape' }) =>
        onOrientationChange(e.data)
      }
      onInit={(e: { object?: { getOrientation?: () => 'portrait' | 'landscape' } }) => {
        const initialOrientation = e.object?.getOrientation?.();
        if (initialOrientation) onOrientationChange(initialOrientation);
      }}
    >
      <FrontCoverPage onOpenBook={() => onJumpToPage(1)} />
      <TableOfContentsPage onJumpToPage={onJumpToPage} />
      {MENU_CATEGORIES.map((category) => (
        <CategoryMenuPage
          key={category.id}
          category={category}
          isRightPage={category.pageNumber % 2 === 0}
          onSelectItem={onSelectItem}
        />
      ))}
      <AddonsAndBeansPage />
      <BackCoverPage onBackToCover={() => onJumpToPage(0)} />
    </HTMLFlipBook>
  );
}
