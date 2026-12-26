import { useEffect } from 'react';

/** Below this width there is only room for the list or the character, not for both */
const TWO_COLUMNS = 620;
const THREE_COLUMNS = 1000;

const getScroller = (element: HTMLElement) => {
  let parent = element.parentElement;
  while (parent && !['auto', 'scroll'].includes(getComputedStyle(parent).overflowY)) {
    parent = parent.parentElement;
  }
  return parent;
};

/**
 * SD Character Finder in Extra Networks: the extension lays itself out by the width of the window,
 * which says nothing about the sidebar. Measure the sidebar instead (data-violet-size, styled in
 * characterFinder.ts) and, where it is narrow, use the extension's own phone view: the list, and on
 * a click the character with "← Results" and ‹ ›.
 */
export const useCharacterFinder = () => {
  useEffect(() => {
    const root = gradioApp().querySelector('#sdcf_root') as HTMLElement | null;
    if (!root?.querySelector('#sdcf_layout[data-layout="extra_networks"]')) return;

    let isOpen = false;
    let listScroll = 0;

    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (!width) return; // hidden
      const size = width < TWO_COLUMNS ? 'narrow' : width < THREE_COLUMNS ? 'medium' : 'wide';
      if (root.dataset.violetSize === size) return;
      root.dataset.violetSize = size;
      if (size === 'narrow') return;
      isOpen = false;
      for (const layout of root.querySelectorAll('.sdcf-layout')) {
        layout.classList.remove('sdcf-show-card');
      }
    });
    observer.observe(root);

    const onClick = (event: Event) => {
      if (['medium', 'wide'].includes(root.dataset.violetSize || '')) return;
      const target = event.target as HTMLElement;
      const layout = target.closest('.sdcf-layout');
      if (!layout) return;

      const isBack = Boolean(target.closest('.sdcf-back'));
      if (isBack || target.closest('.sdcf-prev, .sdcf-next')) {
        // the extension scrolls the window for phones; here only the sidebar has moved
        const { scrollX, scrollY } = window;
        if (isBack) isOpen = false;
        setTimeout(() => {
          window.scrollTo(scrollX, scrollY);
          if (isBack) getScroller(root)?.scrollTo({ top: listScroll });
        }, 0);
        return;
      }

      const item = target.closest('.sdcf-col-list tbody tr, .sdcf-col-list .civmodelcard');
      if (!item?.textContent?.trim()) return;
      const scroller = getScroller(root);
      if (!isOpen) listScroll = scroller?.scrollTop || 0;
      const isFirst = !isOpen;
      isOpen = true;
      // after Gradio has handled the click: its table takes none while hidden
      setTimeout(() => {
        layout.classList.add('sdcf-show-card');
        if (isFirst) scroller?.scrollTo({ top: 0 });
      }, 0);
    };
    root.addEventListener('click', onClick);

    return () => {
      observer.disconnect();
      root.removeEventListener('click', onClick);
    };
  }, []);
};
