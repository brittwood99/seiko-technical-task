import { useCallback, useRef, useState } from 'react';
import { sameCity } from '../functions/sameCity';
import type { CityMatch, SavedCityWithNotes } from '../types';

//manages the currently selected city, its timezone offset, top strip visibility, and focus target

export function useSelectedCity(savedList: SavedCityWithNotes[]) {
  const selectedHeadingRef = useRef<HTMLHeadingElement>(null);

  const [stripOpen, setStripOpen] = useState(true);
  const [selected, setSelected] = useState<CityMatch | null>(null);
  const [selectedTz, setSelectedTz] = useState<{ key: string; offset: number } | null>(null);

  const selectedSaved =
    selected !== null ? savedList.find((c) => sameCity(c, selected)) ?? null : null;

  const selectedKey = selected ? `${selected.lat},${selected.lon}` : null;
  const activeTimezone =
    selectedKey !== null && selectedTz?.key === selectedKey ? selectedTz.offset : null;

  const handleSelectedTimezone = useCallback(
    (offset: number) => {
      if (selectedKey !== null) {
        setSelectedTz({ key: selectedKey, offset });
      }
    },
    [selectedKey],
  );

  function selectCity(city: CityMatch) {
    setSelected(city);
    setStripOpen(false);
    window.requestAnimationFrame(() => {
      selectedHeadingRef.current?.focus();
    });
  }

  return {
    selectedHeadingRef,
    stripOpen,
    setStripOpen,
    selected,
    selectedSaved,
    activeTimezone,
    selectCity,
    handleSelectedTimezone,
  };
}
