'use client';

import React from "react"

import { useState, useCallback, useMemo } from 'react';

interface UseVirtualListOptions {
  itemHeight: number;
  containerHeight: number;
  items: unknown[];
  overscan?: number;
}

export function useVirtualList({
  itemHeight,
  containerHeight,
  items,
  overscan = 5,
}: UseVirtualListOptions) {
  const [scrollOffset, setScrollOffset] = useState(0);

  const visibleRange = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollOffset / itemHeight) - overscan);
    const endIndex = Math.min(items.length, Math.ceil((scrollOffset + containerHeight) / itemHeight) + overscan);

    return { startIndex, endIndex };
  }, [scrollOffset, itemHeight, containerHeight, items.length, overscan]);

  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.startIndex, visibleRange.endIndex).map((item, index) => ({
      item,
      index: visibleRange.startIndex + index,
    }));
  }, [items, visibleRange.startIndex, visibleRange.endIndex]);

  const offsetY = visibleRange.startIndex * itemHeight;
  const totalHeight = items.length * itemHeight;

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    setScrollOffset(target.scrollTop);
  }, []);

  return {
    visibleItems,
    offsetY,
    totalHeight,
    handleScroll,
  };
}
