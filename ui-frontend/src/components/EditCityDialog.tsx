import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { cityLabel } from '../functions/cityLabel';
import { deleteSavedCity } from '../functions/deleteSavedCity';
import { updateSavedCityNotes } from '../functions/updateSavedCityNotes';
import { useAccessibility } from '../hooks/useAccessibility';
import type { EditCityDialogProps } from '../types';

export function EditCityDialog({ city, onClose, onChanged }: EditCityDialogProps) {
  const { t } = useAccessibility();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const noteInputId = useId();

  const [draftNote, setDraftNote] = useState(city.notes ?? '');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const busy = saving || deleting;

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const trimmed = draftNote.trim();
      await updateSavedCityNotes(city.id, trimmed ? trimmed : null);
      onChanged();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await deleteSavedCity(city.id);
      onChanged();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && !busy) {
          onClose();
        }
      }}
    >
      <div className="edit-dialog__content">
        <div className="edit-dialog__header">
          <div>
            <h2 id={titleId} className="edit-dialog__title">
              {t.editCityTitle(city.name)}
            </h2>
            <p className="edit-dialog__subtitle">{cityLabel(city)}</p>
          </div>
          <button
            type="button"
            className="edit-dialog__close"
            aria-label={t.closeEditDialog}
            onClick={onClose}
            disabled={busy}
          >
            {t.closeBtn}
          </button>
        </div>

        <form className="edit-dialog__form" onSubmit={handleSave}>
          <label htmlFor={noteInputId} className="edit-dialog__label">
            {t.eventNoteLabel(city.name)}
          </label>
          <textarea
            id={noteInputId}
            className="edit-dialog__textarea"
            rows={3}
            value={draftNote}
            onChange={(e) => setDraftNote(e.target.value)}
            placeholder={t.eventNotePlaceholder}
            disabled={busy}
          />

          {error && (
            <p role="alert" className="edit-dialog__error">
              {t.actionFailed}: {error}
            </p>
          )}

          <div className="edit-dialog__actions">
            <button
              type="button"
              className="dialog-btn dialog-btn--danger"
              aria-label={t.deleteAria(city.name)}
              onClick={handleDelete}
              disabled={busy}
            >
              {deleting ? t.deletingBtn : t.deleteCityBtn}
            </button>

            <div className="edit-dialog__actions-right">
              <button
                type="button"
                className="dialog-btn"
                onClick={onClose}
                disabled={busy}
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                className="dialog-btn dialog-btn--primary"
                disabled={busy}
              >
                {saving ? t.savingBtn : t.saveBtn}
              </button>
            </div>
          </div>
        </form>
      </div>
    </dialog>
  );
}
