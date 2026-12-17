import { useState } from 'react';
import { AccessibilityBar } from './components/AccessibilityBar';
import { CityStrip } from './components/CityStrip';
import { EditCityDialog } from './components/EditCityDialog';
import { SelectedCityDetail } from './components/SelectedCityDetail';
import { useAccessibility } from './hooks/useAccessibility';
import { useNowSeconds } from './hooks/useNowSeconds';
import { useSavedCities } from './hooks/useSavedCities';
import { useSelectedCity } from './hooks/useSelectedCity';
import type { SavedCityWithNotes } from './types';

//top-level page layout wiring saved cities, selected city details, and the edit dialog

export function App() {
  const { t } = useAccessibility();
  const nowSeconds = useNowSeconds();
  const { saved, savedList, refreshSaved } = useSavedCities();
  const {
    selectedHeadingRef,
    stripOpen,
    setStripOpen,
    selected,
    selectedSaved,
    activeTimezone,
    selectCity,
    handleSelectedTimezone,
  } = useSelectedCity(savedList);

  const [editingCity, setEditingCity] = useState<SavedCityWithNotes | null>(null);

  return (
    <div className="app-shell">
      <AccessibilityBar />

      <main className="app-main">
        <h1 className="visually-hidden">{t.appTitle}</h1>

        <CityStrip
          saved={saved}
          savedList={savedList}
          selected={selected}
          nowSeconds={nowSeconds}
          stripOpen={stripOpen}
          onStripOpenChange={setStripOpen}
          onSelectCity={selectCity}
          onEditCity={setEditingCity}
        />

        <SelectedCityDetail
          selected={selected}
          selectedSaved={selectedSaved}
          activeTimezone={activeTimezone}
          nowSeconds={nowSeconds}
          headingRef={selectedHeadingRef}
          onTimezone={handleSelectedTimezone}
          onEditCity={setEditingCity}
          onSaved={refreshSaved}
        />

        {editingCity && (
          <EditCityDialog
            key={editingCity.id}
            city={editingCity}
            onClose={() => setEditingCity(null)}
            onChanged={refreshSaved}
          />
        )}
      </main>
    </div>
  );
}
