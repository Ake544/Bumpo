'use client';

import { useEffect, useRef, useState } from 'react';

import { Icon } from '@/components/ui';

import {
  SEARCH_CATEGORY_OPTIONS,
  SEARCH_COMPENSATION_OPTIONS,
  SEARCH_COPY,
  SEARCH_LANGUAGE_OPTIONS,
  SEARCH_TIME_OPTIONS,
  type SearchCategoryFilter,
  type SearchCompensationFilter,
  type SearchFilterGroupKey,
  type SearchFilters,
  type SearchLanguageFilter,
  type SearchSort,
  type SearchTimeFilter,
} from '../search-data';
import {
  getFilterChipActiveLabel,
  getLocationChipVisual,
  getMultiChipVisual,
} from '../search-logic';
import {
  desktopFilterChipBase,
  desktopFilterChipClasses,
  optionChipClasses,
} from './SearchChip';
import { SearchSortSegmented } from './SearchSortSegmented';

type OpenMenu = SearchFilterGroupKey | 'category' | null;
type OptionVisual = 'neutral' | 'selected' | 'recommended';

function FilterMenu({
  label,
  menuId,
  active,
  open,
  onToggle,
  children,
}: {
  label: string;
  menuId: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={open ? menuId : undefined}
        onClick={onToggle}
        className={desktopFilterChipClasses(active ? 'recommended' : 'neutral')}
      >
        {label}
        <Icon
          name="chevron-down"
          size={16}
          className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="group"
          aria-label={`${label} options`}
          className="absolute left-0 top-full z-30 mt-2 flex w-max max-w-[340px] flex-col rounded-[16px] border border-line bg-white p-3 shadow-card"
        >
          <div className="flex flex-wrap gap-2">{children}</div>
        </div>
      ) : null}
    </div>
  );
}

export function SearchFilterBar({
  filters,
  sort,
  resultCount,
  onCategoryChange,
  onToggleChip,
  onToggleLocation,
  onSortChange,
}: {
  filters: SearchFilters;
  sort: SearchSort;
  resultCount: number;
  onCategoryChange: (category: SearchCategoryFilter) => void;
  onToggleChip: (group: SearchFilterGroupKey, chip: string) => void;
  onToggleLocation: () => void;
  onSortChange: (sort: SearchSort) => void;
}) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const menuAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenu) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        menuAreaRef.current &&
        !menuAreaRef.current.contains(target)
      ) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenMenu(null);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  function toggleMenu(menu: Exclude<OpenMenu, null>) {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

  function renderOptionButton(
    key: string,
    label: string,
    visual: OptionVisual,
    pressed: boolean,
    onClick: () => void
  ) {
    return (
      <button
        key={key}
        type="button"
        aria-pressed={pressed}
        onClick={onClick}
        className={optionChipClasses(visual)}
      >
        {label}
      </button>
    );
  }

  const locationVisual = getLocationChipVisual(filters);

  return (
    <div className="relative z-20 mt-6 flex items-center justify-between gap-4">
      <div ref={menuAreaRef} className="flex flex-wrap items-center gap-2">
        <span
          aria-current="true"
          className="inline-flex h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[999px] border border-ink bg-ink px-[14px] text-[13px] font-semibold leading-[1.5] text-white"
        >
          {SEARCH_COPY.podsTab}
        </span>

        <FilterMenu
          label={SEARCH_COPY.filterLabels.category}
          menuId="search-filter-menu-category"
          active={getFilterChipActiveLabel(filters, 'category')}
          open={openMenu === 'category'}
          onToggle={() => toggleMenu('category')}
        >
          {SEARCH_CATEGORY_OPTIONS.map((option) =>
            renderOptionButton(
              option,
              option,
              filters.category === option ? 'selected' : 'neutral',
              filters.category === option,
              () => {
                onCategoryChange(option);
                setOpenMenu(null);
              }
            )
          )}
        </FilterMenu>

        <button
          type="button"
          aria-pressed={filters.location.includes('Addis Ababa')}
          onClick={onToggleLocation}
          className={desktopFilterChipClasses(locationVisual)}
        >
          {SEARCH_COPY.filterLabels.location}
        </button>

        <FilterMenu
          label={SEARCH_COPY.filterLabels.language}
          menuId="search-filter-menu-language"
          active={getFilterChipActiveLabel(filters, 'language')}
          open={openMenu === 'language'}
          onToggle={() => toggleMenu('language')}
        >
          {SEARCH_LANGUAGE_OPTIONS.map((option) => {
            const visual = getMultiChipVisual(filters, 'language', option);
            return renderOptionButton(
              option,
              option,
              visual,
              filters.language.includes(option as SearchLanguageFilter),
              () => onToggleChip('language', option)
            );
          })}
        </FilterMenu>

        <FilterMenu
          label={SEARCH_COPY.filterLabels.compensation}
          menuId="search-filter-menu-compensation"
          active={getFilterChipActiveLabel(filters, 'compensation')}
          open={openMenu === 'compensation'}
          onToggle={() => toggleMenu('compensation')}
        >
          {SEARCH_COMPENSATION_OPTIONS.map((option) => {
            const visual = getMultiChipVisual(filters, 'compensation', option);
            return renderOptionButton(
              option,
              option,
              visual,
              filters.compensation.includes(
                option as SearchCompensationFilter
              ),
              () => onToggleChip('compensation', option)
            );
          })}
        </FilterMenu>

        <FilterMenu
          label={SEARCH_COPY.filterLabels.time}
          menuId="search-filter-menu-time"
          active={getFilterChipActiveLabel(filters, 'time')}
          open={openMenu === 'time'}
          onToggle={() => toggleMenu('time')}
        >
          {SEARCH_TIME_OPTIONS.map((option) => {
            const visual = getMultiChipVisual(filters, 'time', option);
            return renderOptionButton(
              option,
              option,
              visual,
              filters.time.includes(option as SearchTimeFilter),
              () => onToggleChip('time', option)
            );
          })}
        </FilterMenu>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          aria-live="polite"
          className="whitespace-nowrap text-[13.5px] leading-[1.5] text-muted"
        >
          {SEARCH_COPY.resultCount(resultCount)}
        </span>
        <SearchSortSegmented value={sort} onChange={onSortChange} />
      </div>
    </div>
  );
}
